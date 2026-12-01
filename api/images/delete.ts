import { DeleteObjectCommand } from '@aws-sdk/client-s3';
import { requireInventoryActor, UnauthorizedError } from '../_lib/firebase-auth.js';
import { getR2Bucket, getR2Client, isValidR2ObjectKey } from '../_lib/r2.js';
import type { VercelRequestLike, VercelResponseLike } from '../_lib/vercel-types.js';

type DeleteBody = { objectKeys?: unknown };

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    await requireInventoryActor(request);
    const body = request.body as DeleteBody | undefined;
    if (!Array.isArray(body?.objectKeys) || body.objectKeys.length > 6 ||
        body.objectKeys.some((key) => typeof key !== 'string' || !isValidR2ObjectKey(key))) {
      return response.status(400).json({ error: 'Lista de imagens inválida.' });
    }
    if (!body.objectKeys.length) return response.status(200).json({ deleted: 0 });

    const client = getR2Client();
    const bucket = getR2Bucket();
    for (const key of body.objectKeys as string[]) {
      await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
    }
    return response.status(200).json({ deleted: body.objectKeys.length });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('R2 image deletion failed:', error);
    return response.status(500).json({ error: 'Não foi possível excluir a imagem do R2.' });
  }
}
