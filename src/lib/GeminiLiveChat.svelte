<script lang="ts">
  import { onMount } from 'svelte';
  import { Mic, MicOff, X } from '@lucide/svelte';
  import {
    createGeminiLiveSession, searchInventoryWithGeminiLive, searchHistoryWithGeminiLive,
    type GeminiLiveSession, type GeminiLiveStockResult, type MaintenanceHistoryRecord
  } from './api';

  let { onclose, scope = 'stock' }: { onclose: () => void; scope?: 'stock' | 'history' } = $props();
  let starting = $state(false);
  let connected = $state(false);
  let status = $state('Inicie a conversa para permitir o acesso ao microfone.');
  let errorMessage = $state('');
  let draftUser = $state('');
  let draftAssistant = $state('');
  let transcript = $state<{ role: 'user' | 'assistant'; text: string }[]>([]);
  let results = $state<GeminiLiveStockResult[]>([]);
  let historyResults = $state<MaintenanceHistoryRecord[]>([]);
  let totalFound = $state(0);

  let socket: WebSocket | null = null;
  let microphone: MediaStream | null = null;
  let audioContext: AudioContext | null = null;
  let inputSource: MediaStreamAudioSourceNode | null = null;
  let inputProcessor: ScriptProcessorNode | null = null;
  let silentOutput: GainNode | null = null;
  let activePlayback = new Set<AudioBufferSourceNode>();
  let startController: AbortController | null = null;
  let playbackEndTime = 0;
  let sessionTimer: ReturnType<typeof setTimeout> | null = null;
  let setupTimer: ReturnType<typeof setTimeout> | null = null;
  let userStopped = false;
  let closing = false;
  let dialogElement: HTMLDialogElement;

  onMount(() => {
    dialogElement.showModal();
    return () => {
      stopLiveSession();
      if (dialogElement.open) dialogElement.close();
    };
  });

  function toBase64(bytes: Uint8Array) {
    let binary = '';
    for (let index = 0; index < bytes.length; index += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
    }
    return btoa(binary);
  }

  function resampleToPcm16(input: Float32Array, sampleRate: number) {
    const ratio = sampleRate / 16_000;
    const output = new Int16Array(Math.floor(input.length / ratio));
    for (let index = 0; index < output.length; index++) {
      const start = Math.floor(index * ratio);
      const end = Math.min(input.length, Math.floor((index + 1) * ratio));
      let sum = 0;
      for (let sample = start; sample < end; sample++) sum += input[sample];
      const average = end > start ? sum / (end - start) : input[start] ?? 0;
      output[index] = Math.max(-1, Math.min(1, average)) * 0x7fff;
    }
    return new Uint8Array(output.buffer);
  }

  function extendTranscript(current: string, addition: string) {
    if (!current || /^\s|^[,.!?]/.test(addition)) return current + addition;
    return `${current} ${addition}`;
  }

  function finishTurn() {
    if (draftUser.trim()) transcript = [...transcript, { role: 'user', text: draftUser.trim() }];
    if (draftAssistant.trim()) transcript = [...transcript, { role: 'assistant', text: draftAssistant.trim() }];
    draftUser = '';
    draftAssistant = '';
  }

  function playPcmAudio(encoded: string) {
    const context = audioContext;
    if (!context || !encoded) return;
    const binary = atob(encoded);
    const samples = new Float32Array(Math.floor(binary.length / 2));
    for (let index = 0; index < samples.length; index++) {
      const value = (binary.charCodeAt(index * 2) | (binary.charCodeAt(index * 2 + 1) << 8));
      const signed = value > 0x7fff ? value - 0x10000 : value;
      samples[index] = signed / 0x8000;
    }

    const buffer = context.createBuffer(1, samples.length, 24_000);
    buffer.copyToChannel(samples, 0);
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.onended = () => {
      activePlayback.delete(source);
      if (!activePlayback.size && connected) status = 'Ouvindo...';
    };
    const startAt = Math.max(context.currentTime + 0.02, playbackEndTime);
    source.start(startAt);
    playbackEndTime = startAt + buffer.duration;
    activePlayback.add(source);
    status = 'Gemini está respondendo...';
  }

  function stopPlayback() {
    for (const source of activePlayback) source.stop();
    activePlayback.clear();
    playbackEndTime = audioContext?.currentTime ?? 0;
  }

  function startAudioInput() {
    const context = audioContext;
    const stream = microphone;
    const connection = socket;
    if (!context || !stream || !connection) throw new Error('O áudio não está pronto.');

    inputSource = context.createMediaStreamSource(stream);
    inputProcessor = context.createScriptProcessor(4096, 1, 1);
    silentOutput = context.createGain();
    silentOutput.gain.value = 0;
    inputProcessor.onaudioprocess = (event) => {
      if (connection.readyState !== WebSocket.OPEN) return;
      const bytes = resampleToPcm16(event.inputBuffer.getChannelData(0), context.sampleRate);
      connection.send(JSON.stringify({
        realtimeInput: {
          audio: { data: toBase64(bytes), mimeType: 'audio/pcm;rate=16000' }
        }
      }));
    };
    inputSource.connect(inputProcessor);
    inputProcessor.connect(silentOutput);
    silentOutput.connect(context.destination);
    connected = true;
    starting = false;
    status = 'Ouvindo...';
    sessionTimer = setTimeout(() => {
      errorMessage = 'A conversa foi encerrada após 5 minutos. Inicie outra sessão para continuar.';
      stopLiveSession();
    }, 5 * 60_000);
  }

  async function searchStock(query: string) {
    const result = await searchInventoryWithGeminiLive(query);
    results = result.resultados;
    totalFound = result.totalEncontrados;
    return result;
  }

  async function searchHistory(query: string) {
    const result = await searchHistoryWithGeminiLive(query);
    historyResults = result.registros;
    totalFound = result.totalEncontrados;
    return result;
  }

  async function respondToToolCalls(value: unknown) {
    const toolCall = value && typeof value === 'object'
      ? (value as { functionCalls?: unknown }).functionCalls
      : null;
    if (!Array.isArray(toolCall) || !socket || socket.readyState !== WebSocket.OPEN) return;

    const functionResponses = [];
    for (const entry of toolCall.slice(0, 3)) {
      if (!entry || typeof entry !== 'object') continue;
      const call = entry as { id?: unknown; name?: unknown; args?: unknown };
      if (typeof call.id !== 'string' || typeof call.name !== 'string') continue;
      const expectedTool = scope === 'history' ? 'buscar_historico' : 'buscar_estoque';
      if (call.name !== expectedTool) {
        functionResponses.push({
          id: call.id,
          name: call.name,
          response: { error: 'Ferramenta não disponível.' }
        });
        continue;
      }

      const args = call.args && typeof call.args === 'object'
        ? call.args as Record<string, unknown>
        : {};
      if (typeof args.query !== 'string' || !args.query.trim() || args.query.length > 200) {
        functionResponses.push({
          id: call.id,
          name: call.name,
          response: { error: 'Informe um termo de busca de até 200 caracteres.' }
        });
        continue;
      }

      try {
        const searchResult = scope === 'history'
          ? await searchHistory(args.query.trim())
          : await searchStock(args.query.trim());
        functionResponses.push({
          id: call.id,
          name: call.name,
          response: searchResult
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Não foi possível consultar os estoques.';
        errorMessage = message;
        functionResponses.push({
          id: call.id,
          name: call.name,
          response: { error: message }
        });
      }
    }

    if (functionResponses.length && socket?.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ toolResponse: { functionResponses } }));
    }
  }

  async function handleIncoming(event: MessageEvent) {
    const raw = typeof event.data === 'string'
      ? event.data
      : event.data instanceof Blob
        ? await event.data.text()
        : '';
    if (!raw) return;
    const message = JSON.parse(raw) as Record<string, unknown>;

    if (message.setupComplete) {
      if (setupTimer) clearTimeout(setupTimer);
      setupTimer = null;
      startAudioInput();
      return;
    }
    if (message.error) {
      if (!connected) throw new Error('O Gemini não conseguiu iniciar a sessão de voz.');
      errorMessage = 'O Gemini não conseguiu iniciar a sessão de voz.';
      stopLiveSession();
      return;
    }
    if (message.goAway) {
      if (!connected) throw new Error('A conexão com o Gemini foi encerrada antes de iniciar.');
      errorMessage = 'A conexão com o Gemini foi encerrada. Inicie outra sessão para continuar.';
      stopLiveSession();
      return;
    }

    if (message.toolCall) await respondToToolCalls(message.toolCall);

    const serverContent = message.serverContent;
    if (!serverContent || typeof serverContent !== 'object') return;
    const content = serverContent as Record<string, unknown>;
    if (content.interrupted) stopPlayback();

    const inputTranscription = content.inputTranscription;
    if (inputTranscription && typeof inputTranscription === 'object') {
      const text = (inputTranscription as { text?: unknown }).text;
      if (typeof text === 'string') draftUser = extendTranscript(draftUser, text);
    }
    const outputTranscription = content.outputTranscription;
    if (outputTranscription && typeof outputTranscription === 'object') {
      const text = (outputTranscription as { text?: unknown }).text;
      if (typeof text === 'string') draftAssistant = extendTranscript(draftAssistant, text);
    }

    const modelTurn = content.modelTurn;
    const parts = modelTurn && typeof modelTurn === 'object'
      ? (modelTurn as { parts?: unknown }).parts
      : null;
    if (Array.isArray(parts)) {
      for (const part of parts) {
        if (!part || typeof part !== 'object') continue;
        const inlineData = (part as { inlineData?: unknown }).inlineData;
        if (!inlineData || typeof inlineData !== 'object') continue;
        const data = (inlineData as { data?: unknown }).data;
        if (typeof data === 'string') playPcmAudio(data);
      }
    }
    if (content.turnComplete) finishTurn();
  }

  function connectLiveSession(session: GeminiLiveSession, signal: AbortSignal) {
    if (signal.aborted) return Promise.reject(new Error('A inicialização da conversa foi cancelada.'));
    const connection = new WebSocket(
      `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(session.token)}`
    );
    socket = connection;

    return new Promise<void>((resolve, reject) => {
      let settled = false;
      const failBeforeSetup = (message: string) => {
        if (settled) return;
        settled = true;
        if (setupTimer) clearTimeout(setupTimer);
        setupTimer = null;
        if (socket === connection) socket = null;
        if (connection.readyState === WebSocket.OPEN || connection.readyState === WebSocket.CONNECTING) {
          userStopped = true;
          connection.close(1000, 'Tentando modelo reserva');
          userStopped = false;
        }
        reject(new Error(message));
      };
      const stopAfterSetupError = (message: string) => {
        errorMessage = message;
        stopLiveSession();
      };

      connection.onopen = () => {
        try {
          connection.send(JSON.stringify({ setup: session.setup }));
        } catch {
          failBeforeSetup('Não foi possível iniciar a conexão com o Gemini Live.');
        }
      };
      connection.onmessage = (event) => {
        void handleIncoming(event).then(() => {
          if (connected && !settled) {
            settled = true;
            startController = null;
            resolve();
          }
        }).catch((error: unknown) => {
          const message = error instanceof Error ? error.message : 'Não foi possível processar a resposta de voz.';
          if (!connected) failBeforeSetup(message);
          else stopAfterSetupError(message);
        });
      };
      connection.onerror = () => {
        const message = 'Não foi possível conectar ao Gemini Live. Verifique a rede e tente novamente.';
        if (!connected) failBeforeSetup(message);
        else stopAfterSetupError(message);
      };
      connection.onclose = (event) => {
        if (!connected) {
          failBeforeSetup(event.reason || 'A conexão de voz foi encerrada antes de iniciar.');
          return;
        }
        if (setupTimer) clearTimeout(setupTimer);
        setupTimer = null;
        if (!userStopped) status = 'Conexão encerrada.';
        stopLiveSession();
      };
      setupTimer = setTimeout(() => {
        failBeforeSetup('O Gemini demorou para iniciar. Tentando novamente com o modelo reserva.');
      }, 20_000);
    });
  }

  function stopLiveSession() {
    if (closing) return;
    closing = true;
    startController?.abort();
    startController = null;
    if (sessionTimer) clearTimeout(sessionTimer);
    if (setupTimer) clearTimeout(setupTimer);
    sessionTimer = null;
    setupTimer = null;
    inputProcessor?.disconnect();
    inputSource?.disconnect();
    silentOutput?.disconnect();
    inputProcessor = null;
    inputSource = null;
    silentOutput = null;
    microphone?.getTracks().forEach((track) => track.stop());
    microphone = null;
    stopPlayback();
    if (audioContext && audioContext.state !== 'closed') void audioContext.close();
    audioContext = null;
    if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
      userStopped = true;
      socket.close(1000, 'Sessão encerrada');
    }
    socket = null;
    connected = false;
    starting = false;
    status = 'Conversa encerrada.';
    closing = false;
  }

  async function startConversation() {
    if (starting || connected) return;
    starting = true;
    const controller = new AbortController();
    startController = controller;
    userStopped = false;
    errorMessage = '';
    status = 'Solicitando acesso ao microfone...';
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Este navegador não permite acesso ao microfone.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      if (controller.signal.aborted) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      microphone = stream;
      audioContext = new AudioContext();
      await audioContext.resume();
      status = 'Conectando ao Gemini Live...';
      let session = await createGeminiLiveSession(controller.signal, false, scope);
      if (controller.signal.aborted) return;
      try {
        await connectLiveSession(session, controller.signal);
      } catch (error) {
        if (controller.signal.aborted || session.fallback) throw error;
        errorMessage = '';
        status = 'Gemini 4 Live indisponível. Tentando Gemini 3.8 Live...';
        session = await createGeminiLiveSession(controller.signal, true, scope);
        await connectLiveSession(session, controller.signal);
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      errorMessage = error instanceof Error ? error.message : 'Não foi possível iniciar a conversa por voz.';
      stopLiveSession();
    }
  }

  function closeChat() {
    stopLiveSession();
    onclose();
  }

  function handleCancel(event: Event) {
    event.preventDefault();
    closeChat();
  }
</script>

<div class="live-chat-backdrop" role="presentation" onclick={(event) => {
  if (event.target === event.currentTarget) closeChat();
}}>
  <dialog bind:this={dialogElement} class="live-chat-dialog" aria-labelledby="live-chat-title" oncancel={handleCancel}>
    <header class="live-chat-header">
      <div>
        <p class="eyebrow">{scope === 'history' ? 'CONSULTA POR VOZ · HISTÓRICO' : 'CONSULTA POR VOZ · ESTOQUE'}</p>
        <h2 id="live-chat-title">Converse com o Gemini</h2>
      </div>
      <button class="icon-action" type="button" aria-label="Fechar conversa" onclick={closeChat}><X size={20} /></button>
    </header>
    <div class="live-chat-content">
      <p class="live-chat-scope">{scope === 'history'
        ? 'O Gemini Live consulta somente o histórico de peças usadas em máquinas. Não altera registros ou estoque.'
        : 'O Gemini Live consulta somente peças do estoque do site e do almoxarifado. Não registra entradas ou retiradas.'}</p>
      <div class="live-chat-transcript" aria-live="polite">
        {#if transcript.length}
          {#each transcript as message}
            <p class:live-chat-user={message.role === 'user'}><strong>{message.role === 'user' ? 'Você' : 'Gemini'}</strong>{message.text}</p>
          {/each}
        {/if}
        {#if draftUser}<p class="live-chat-user"><strong>Você</strong>{draftUser}</p>{/if}
        {#if draftAssistant}<p><strong>Gemini</strong>{draftAssistant}</p>{/if}
        {#if !transcript.length && !draftUser && !draftAssistant}
          <p class="live-chat-empty">{scope === 'history'
            ? 'Exemplo: “Qual foi a última caneca usada no elevador 54?”'
            : 'Exemplo: “Tem parafuso M8 inox? Onde encontro?”'}</p>
        {/if}
      </div>
      <div class="live-chat-status" role="status">
        {#if connected}<span class="live-chat-indicator"></span>{:else}<MicOff size={16} />{/if}
        <span>{status}</span>
      </div>
      {#if errorMessage}<p class="live-chat-error" role="alert">{errorMessage}</p>{/if}
      {#if scope === 'history' && historyResults.length}
        <section class="live-chat-results" aria-label="Registros do histórico encontrados">
          <div class="inventory-section-heading">
            <h3>Histórico encontrado</h3>
            <span>{totalFound} {totalFound === 1 ? 'resultado' : 'resultados'}</span>
          </div>
          {#each historyResults as record (record.id)}
            <article class="live-chat-item">
              <div>
                <span class="eyebrow">LINHA {record.line} · {record.pieceCode || 'SEM CÓDIGO'}</span>
                <h4>{record.pieceName || 'Peça não informada'}</h4>
                <p>
                  {#if record.machineNew}Atual: {record.machineNew}{/if}
                  {#if record.machineOld}{record.machineNew ? ' · ' : ''}Anterior: {record.machineOld}{/if}
                  {#if record.usedAt} · {record.usedAt}{/if}
                  {#if !record.machineNew && !record.machineOld && !record.usedAt}Máquina não informada{/if}
                </p>
              </div>
            </article>
          {/each}
        </section>
      {:else if scope === 'stock' && results.length}
        <section class="live-chat-results" aria-label="Peças encontradas">
          <div class="inventory-section-heading">
            <h3>Peças encontradas</h3>
            <span>{totalFound} {totalFound === 1 ? 'resultado' : 'resultados'}</span>
          </div>
          {#each results as item (`${item.fonte}:${item.id}`)}
            <article class="live-chat-item">
              <div>
                <span class="eyebrow">{item.fonte === 'almox' ? 'ALMOXARIFADO' : 'ESTOQUE DO SITE'} · {item.codigo}</span>
                <h4>{item.nome}</h4>
                {#if item.localizacao}<p>{item.localizacao}</p>{/if}
              </div>
              <strong class:live-chat-empty-stock={item.quantidade === 0}>
                {item.quantidade} {item.unidade}
                <small>{item.situacao}</small>
              </strong>
            </article>
          {/each}
        </section>
      {/if}
      <div class="live-chat-actions">
        {#if connected}
          <button class="live-chat-stop" type="button" onclick={() => stopLiveSession()}><MicOff size={17} /> Encerrar conversa</button>
        {:else}
          <button class="primary-action" type="button" onclick={startConversation} disabled={starting}>
            <Mic size={17} /> {starting ? 'CONECTANDO...' : 'INICIAR CONVERSA'}
          </button>
        {/if}
        <span>Microfone ativo por até 5 minutos</span>
      </div>
    </div>
  </dialog>
</div>
