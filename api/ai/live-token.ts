import { consumeModelCall, integerEnvironment } from './buscar.js';
import { requireAlmoxActor } from '../_lib/almox-auth.js';
import { UnauthorizedError } from '../_lib/firebase-auth.js';
import { geminiLiveSetup } from '../_lib/gemini-live.js';
import type { VercelRequestLike, VercelResponseLike } from '../_lib/vercel-types.js';

function limitMessage(reason: 'rate_limit' | 'quota') {
  return reason === 'rate_limit'
    ? 'Limite de uso por minuto atingido. Aguarde um pouco e tente novamente.'
    : 'Limite diário da IA atingido ou recurso desativado.';
}

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    const actor = await requireAlmoxActor(request);
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error('GEMINI_API_KEY não está configurada no Vercel.');

    const dailyLimit = integerEnvironment('AI_DAILY_LIMIT', 0);
    const rpmLimit = integerEnvironment('AI_RPM_LIMIT', 7);
    if (dailyLimit === 0) {
      return response.status(503).json({ error: 'Recurso de IA desativado.' });
    }

    const projectId = process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
    if (!projectId) throw new Error('VITE_FIREBASE_PROJECT_ID não está configurado no Vercel.');
    const usageLimit = await consumeModelCall(projectId, dailyLimit, rpmLimit, actor.uid);
    if (usageLimit) {
      return response.status(429).json({ error: limitMessage(usageLimit) });
    }

    const now = Date.now();
    const tokenResponse = await fetch('https://generativelanguage.googleapis.com/v1beta/auth_tokens', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        uses: 1,
        expireTime: new Date(now + 5 * 60_000).toISOString(),
        newSessionExpireTime: new Date(now + 30_000).toISOString(),
        bidiGenerateContentSetup: geminiLiveSetup
      })
    });
    if (!tokenResponse.ok) {
      console.error('Gemini Live token request failed:', { status: tokenResponse.status });
      return response.status(502).json({ error: 'Não foi possível iniciar a conversa por voz agora.' });
    }

    const tokenBody = await tokenResponse.json() as { name?: unknown };
    if (typeof tokenBody.name !== 'string' || !tokenBody.name) {
      throw new Error('O Gemini não devolveu um token temporário válido.');
    }
    return response.status(200).json({ token: tokenBody.name, setup: geminiLiveSetup });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('Gemini Live token creation failed:', error);
    return response.status(500).json({
      error: error instanceof Error ? error.message : 'Não foi possível iniciar a conversa por voz.'
    });
  }
}
