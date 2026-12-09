import { createHash } from 'node:crypto';
import { checkGeminiModel, pacificDateNow, readAiUsage, readLastAiResult, verifyServiceAccountFirestore } from '../_lib/ai-status.js';
import { requireInventoryActor, UnauthorizedError } from '../_lib/firebase-auth.js';
import type { VercelRequestLike, VercelResponseLike } from '../_lib/vercel-types.js';

type AiStatusDetails = {
  estado: 'ativo' | 'atencao' | 'erro' | 'desligado';
  titulo: string;
  motivo: string | null;
  modelo: string | null;
  usoHoje: number | null;
  limiteDia: number;
  ultimoResultado: { quando: string; ok: boolean; motivo: string | null } | null;
  verificadoEm: string;
};

const responseCache = new Map<string, { value: AiStatusDetails; expiresAt: number }>();
const responseCacheTtl = 60_000;

function integerEnvironment(name: string) {
  const raw = process.env[name];
  if (raw === undefined || !/^\d+$/.test(raw)) return null;
  const value = Number(raw);
  return Number.isSafeInteger(value) ? value : null;
}

function status(estado: AiStatusDetails['estado'], motivo: string | null): AiStatusDetails {
  const titles = {
    ativo: 'Gemini ativo',
    atencao: 'Gemini perto do limite',
    erro: 'Gemini com erro',
    desligado: 'Gemini desligado'
  };
  return {
    estado,
    titulo: titles[estado],
    motivo,
    modelo: process.env.AI_MODEL ?? null,
    usoHoje: null,
    limiteDia: integerEnvironment('AI_DAILY_LIMIT') ?? 0,
    ultimoResultado: null,
    verificadoEm: new Date().toISOString()
  };
}

async function buildStatus(uid: string): Promise<AiStatusDetails> {
  const dailyLimit = integerEnvironment('AI_DAILY_LIMIT');
  if (dailyLimit === null || dailyLimit === 0) {
    return status('desligado', dailyLimit === null ? 'AI_DAILY_LIMIT ausente ou inválido' : null);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.AI_MODEL;
  if (!apiKey || !model) return status('erro', 'configuração incompleta');

  const modelCheck = await checkGeminiModel(model, apiKey);
  if (!modelCheck.ok) return status('erro', modelCheck.motivo);

  const projectId = process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
  if (!projectId) return status('erro', 'configuração incompleta');
  const firestoreCheck = await verifyServiceAccountFirestore(projectId, uid);
  if (!firestoreCheck.ok) return status('erro', firestoreCheck.motivo);

  const [lastResult, usageDocument] = await Promise.all([
    readLastAiResult(projectId),
    readAiUsage(projectId, pacificDateNow())
  ]);
  const details = status('ativo', null);
  details.limiteDia = dailyLimit;
  details.usoHoje = usageDocument;
  details.ultimoResultado = lastResult;

  if (usageDocument >= dailyLimit) {
    details.estado = 'erro';
    details.titulo = 'Gemini com erro';
    details.motivo = 'cota diária esgotada';
  } else if (lastResult && !lastResult.ok) {
    details.estado = 'erro';
    details.titulo = 'Gemini com erro';
    details.motivo = lastResult.motivo || 'a última chamada ao Gemini falhou';
  } else if (usageDocument >= dailyLimit * 0.8) {
    details.estado = 'atencao';
    details.titulo = 'Gemini perto do limite';
    details.motivo = 'uso diário atingiu pelo menos 80% do limite';
  }
  return details;
}

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Método não permitido.' });
  }
  try {
    const actor = await requireInventoryActor(request);
    for (const [key, entry] of responseCache) {
      if (entry.expiresAt <= Date.now()) responseCache.delete(key);
    }
    const limit = integerEnvironment('AI_DAILY_LIMIT');
    const keyHash = createHash('sha256').update(process.env.GEMINI_API_KEY ?? '').digest('hex');
    const cacheKey = `${actor.uid}:${process.env.AI_MODEL ?? ''}:${limit ?? 'invalid'}:${keyHash}`;
    const cached = responseCache.get(cacheKey);
    const details = cached && cached.expiresAt > Date.now()
      ? cached.value
      : await buildStatus(actor.uid);
    if (!cached || cached.expiresAt <= Date.now()) {
      responseCache.set(cacheKey, { value: details, expiresAt: Date.now() + responseCacheTtl });
    }

    if (actor.papel !== 'admin') {
      return response.status(200).json({ estado: details.estado, titulo: details.titulo });
    }
    return response.status(200).json(details);
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('Gemini status check failed:', error);
    return response.status(500).json({ error: 'Status indisponível.' });
  }
}
