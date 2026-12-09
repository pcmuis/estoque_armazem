import { GetObjectCommand } from '@aws-sdk/client-s3';
import { requireInventoryActor, UnauthorizedError } from '../_lib/firebase-auth.js';
import { detectAiImageMimeType } from '../_lib/ai-image.js';
import { getR2Bucket, getR2Client, isValidR2ObjectKey } from '../_lib/r2.js';
import type { VercelRequestLike, VercelResponseLike } from '../_lib/vercel-types.js';

type ReadBody = { objectKey?: unknown };

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    await requireInventoryActor(request);
    const body = request.body as ReadBody | undefined;
    if (typeof body?.objectKey !== 'string' || !isValidR2ObjectKey(body.objectKey)) {
      return response.status(400).json({ error: 'Imagem inválida.' });
    }

    const object = await getR2Client().send(new GetObjectCommand({
      Bucket: getR2Bucket(),
      Key: body.objectKey
    }));
    const imageBody = object.Body;
    const contentLength = object.ContentLength;
    if (!imageBody) return response.status(502).json({ error: 'Não foi possível ler a imagem salva.' });
    if (typeof contentLength !== 'number' || !Number.isSafeInteger(contentLength) || contentLength <= 0) {
      return response.status(502).json({ error: 'A imagem salva tem tamanho inválido.' });
    }
    if (contentLength > 250 * 1024) {
      return response.status(413).json({ error: 'A imagem salva excede o tamanho permitido.' });
    }

    const image = Buffer.from(await imageBody.transformToByteArray());
    if (image.length !== contentLength || detectAiImageMimeType(image) !== 'image/webp') {
      return response.status(415).json({ error: 'A imagem salva está em um formato inválido.' });
    }
    response.setHeader('Content-Type', 'image/webp');
    response.setHeader('Content-Length', image.length);
    response.setHeader('Cache-Control', 'private, no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    return response.status(200).end(image);
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('R2 image read failed:', error);
    return response.status(500).json({ error: 'Não foi possível carregar a imagem salva.' });
  }
}
