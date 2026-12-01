import { PutObjectCommand } from '@aws-sdk/client-s3';
import { randomUUID } from 'node:crypto';
import { requireInventoryActor, UnauthorizedError } from '../_lib/firebase-auth.js';
import { getR2Bucket, getR2Client, getR2PublicUrl } from '../_lib/r2.js';
import type { VercelRequestLike, VercelResponseLike } from '../_lib/vercel-types.js';

type UploadBody = { itemId?: unknown; uploadId?: unknown; image?: unknown };

function getErrorCode(error: unknown): string | undefined {
  if (!error || typeof error !== 'object') return undefined;
  const candidate = error as { code?: unknown; cause?: unknown };
  if (typeof candidate.code === 'string') return candidate.code;
  return getErrorCode(candidate.cause);
}

async function putObjectWithRetry(client: ReturnType<typeof getR2Client>, command: PutObjectCommand) {
  const transientCodes = new Set(['EPROTO', 'ECONNRESET', 'ECONNREFUSED', 'EPIPE', 'ETIMEDOUT', 'EAI_AGAIN']);
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await client.send(command);
      return;
    } catch (error) {
      const code = getErrorCode(error);
      if (!code || !transientCodes.has(code) || attempt === 2) throw error;
      await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
    }
  }
}

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  let stage = 'autenticação';
  const requestId = randomUUID();
  try {
    await requireInventoryActor(request);
    stage = 'validação da imagem';
    const body = request.body as UploadBody | undefined;
    if (!body || typeof body.itemId !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(body.itemId) ||
        typeof body.image !== 'string') {
      return response.status(400).json({ error: 'Dados da imagem inválidos.' });
    }
    const uploadId = typeof body.uploadId === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.uploadId)
      ? body.uploadId
      : randomUUID();

    const match = body.image.match(/^data:image\/webp;base64,([A-Za-z0-9+/]+={0,2})$/);
    if (!match) return response.status(400).json({ error: 'A imagem deve estar no formato WebP.' });
    const image = Buffer.from(match[1], 'base64');
    if (!image.length || image.length > 250 * 1024) {
      return response.status(413).json({ error: 'A imagem ultrapassa o limite de 250 KiB após a compressão.' });
    }

    stage = 'configuração do R2';
    const bucket = getR2Bucket();
    const client = getR2Client(1);
    const key = `items/${body.itemId}/${uploadId}.webp`;
    const imageUrl = getR2PublicUrl(key);
    stage = 'gravação no R2';
    await putObjectWithRetry(client, new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: image,
      ContentLength: image.length,
      ContentType: 'image/webp',
      CacheControl: 'public, max-age=31536000, immutable'
    }));
    return response.status(201).json({ imageUrl, imageObjectKey: key });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('R2 image upload failed:', { requestId, stage, error });
    const errorCode = getErrorCode(error);
    const message = errorCode === 'EPROTO'
      ? 'A conexão TLS com o R2 falhou após novas tentativas.'
      : `Falha na etapa de ${stage}. Tente novamente.`;
    return response.status(503).json({
      error: `${message} Referência: ${requestId}.`
    });
  }
}
