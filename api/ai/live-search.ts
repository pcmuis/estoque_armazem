import { consumeModelCall, integerEnvironment } from './buscar.js';
import { requireAlmoxActor } from '../_lib/almox-auth.js';
import { findActiveSiteCandidates } from '../_lib/ai-site.js';
import { buildLiveStockResults } from '../_lib/gemini-live.js';
import { buscarCandidatas } from '../_lib/almox.js';
import { UnauthorizedError } from '../_lib/firebase-auth.js';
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
    const body = request.body && typeof request.body === 'object'
      ? request.body as Record<string, unknown>
      : {};
    const query = typeof body.query === 'string' ? body.query.trim() : '';
    if (!query || query.length > 200) {
      return response.status(400).json({ error: 'A busca deve ter de 1 a 200 caracteres.' });
    }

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

    const candidateData = await buscarCandidatas(query);
    const siteData = await findActiveSiteCandidates(projectId, query, candidateData.termos);
    const resultados = buildLiveStockResults(candidateData.candidatos, siteData.candidates);
    return response.status(200).json({
      resultados,
      totalEncontrados: candidateData.totalEncontrados + siteData.totalFound
    });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('Gemini Live stock search failed:', error);
    return response.status(500).json({
      error: error instanceof Error ? error.message : 'Não foi possível consultar os estoques.'
    });
  }
}
