import { requireInventoryActor, UnauthorizedError } from '../../_lib/firebase-auth.js';
import type { VercelRequestLike, VercelResponseLike } from '../../_lib/vercel-types.js';

function dailyLimit() {
  const raw = process.env.AI_DAILY_LIMIT;
  if (raw === undefined || !/^\d+$/.test(raw)) return 0;
  const value = Number(raw);
  return Number.isSafeInteger(value) ? value : 0;
}

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Método não permitido.' });
  }
  try {
    await requireInventoryActor(request);
    const active = process.env.AI_CADASTRO_ATIVO?.trim().toLowerCase() === 'true' && dailyLimit() > 0;
    return response.status(200).json({ ativo: active });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('AI item completion status failed:', error);
    return response.status(500).json({ error: 'Não foi possível consultar a disponibilidade da IA.' });
  }
}
