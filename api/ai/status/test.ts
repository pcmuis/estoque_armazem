import { pacificDateNow, readAiUsage, recordLastAiResult, reserveGeminiTestCooldown } from '../../_lib/ai-status.js';
import { requireAlmoxActor } from '../../_lib/almox-auth.js';
import { incrementGoogleFirestoreInteger } from '../../_lib/google.js';
import { UnauthorizedError } from '../../_lib/firebase-auth.js';
import type { VercelRequestLike, VercelResponseLike } from '../../_lib/vercel-types.js';

function integerEnvironment(name: string) {
  const raw = process.env[name];
  if (!raw || !/^\d+$/.test(raw)) return null;
  const value = Number(raw);
  return Number.isSafeInteger(value) ? value : null;
}

function failureReason(status: number) {
  if (status === 401 || status === 403) return 'chave inválida ou sem acesso';
  if (status === 404) return 'modelo não encontrado';
  if (status === 429) return 'limite do Google atingido';
  return 'não foi possível falar com o Google';
}

async function saveResult(ok: boolean, reason: string | null) {
  try {
    await recordLastAiResult(ok, reason);
  } catch (error) {
    console.error('Could not save last Gemini test result:', error);
  }
}

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    const actor = await requireAlmoxActor(request);
    if (actor.papel !== 'admin') {
      return response.status(403).json({ error: 'Somente administradores podem testar o Gemini.' });
    }

    const dailyLimit = integerEnvironment('AI_DAILY_LIMIT');
    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.AI_MODEL;
    const projectId = process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
    if (dailyLimit === null || dailyLimit === 0 || !apiKey || !model || !projectId) {
      return response.status(400).json({ error: 'A IA está desligada ou a configuração está incompleta.' });
    }

    const currentUsage = await readAiUsage(projectId, pacificDateNow());
    if (currentUsage >= dailyLimit) {
      return response.status(200).json({
        ok: false,
        chamadaReal: false,
        motivo: 'cota diária esgotada',
        usoHoje: currentUsage,
        limiteDia: dailyLimit,
        quando: new Date().toISOString()
      });
    }

    const cooldown = await reserveGeminiTestCooldown(projectId, actor.uid);
    if (!cooldown.allowed) {
      return response.status(429).json({ error: 'Aguarde 1 minuto antes de testar novamente.' });
    }

    const usage = await incrementGoogleFirestoreInteger(projectId, `aiUsage/${pacificDateNow()}`, 'count');
    if (usage > dailyLimit) {
      return response.status(200).json({
        ok: false,
        chamadaReal: false,
        motivo: 'cota diária esgotada',
        usoHoje: usage,
        limiteDia: dailyLimit,
        quando: new Date().toISOString()
      });
    }

    let reason: string | null = null;
    let ok = false;
    try {
      const modelName = model.replace(/^models\//, '');
      const apiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: 'responda: ok' }] }],
            generationConfig: { maxOutputTokens: 8, temperature: 0 }
          }),
          signal: AbortSignal.timeout(8_000)
        }
      );
      if (!apiResponse.ok) {
        reason = failureReason(apiResponse.status);
      } else {
        const body = await apiResponse.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
        ok = Boolean(body.candidates?.[0]?.content?.parts?.some((part) => typeof part.text === 'string'));
        if (!ok) reason = 'resposta vazia do Gemini';
      }
    } catch (error) {
      reason = error instanceof Error && error.name === 'TimeoutError'
        ? 'tempo limite do Gemini excedido'
        : 'não foi possível falar com o Google';
    }

    await saveResult(ok, reason);
    return response.status(200).json({
      ok,
      chamadaReal: true,
      motivo: reason,
      usoHoje: usage,
      limiteDia: dailyLimit,
      quando: new Date().toISOString()
    });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('Gemini manual test failed:', error);
    return response.status(500).json({ error: 'Não foi possível testar o Gemini.' });
  }
}
