import { DeleteObjectCommand } from '@aws-sdk/client-s3';
import { deleteGoogleAuthUser, readGoogleFirestoreDocument } from './_lib/google.js';
import { requireInventoryActor, UnauthorizedError } from './_lib/firebase-auth.js';
import { getR2Bucket, getR2Client, isValidR2ObjectKey } from './_lib/r2.js';
import type { VercelRequestLike, VercelResponseLike } from './_lib/vercel-types.js';

type DeleteBody = { objectKeys?: unknown; employeeId?: unknown };

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  let employeeDeletion = false;
  try {
    const body = request.body as DeleteBody | undefined;
    employeeDeletion = typeof body?.employeeId === 'string';
    const actor = await requireInventoryActor(request);
    if (Array.isArray(body?.objectKeys)) {
      if (body.objectKeys.length > 6 ||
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
    }

    if (typeof body?.employeeId !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(body.employeeId)) {
      return response.status(400).json({ error: 'Solicitação de exclusão inválida.' });
    }
    if (actor.papel !== 'admin') {
      return response.status(403).json({ error: 'Somente administradores podem excluir funcionários.' });
    }

    const projectId = process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
    if (!projectId) throw new Error('VITE_FIREBASE_PROJECT_ID não está configurado no Vercel.');
    const profile = await readGoogleFirestoreDocument(projectId, `employees/${body.employeeId}`);
    const authUid = profile?.fields?.authUid?.stringValue;
    const loginEmail = profile?.fields?.loginEmail?.stringValue;
    if (!authUid || !loginEmail?.endsWith('@staff.estoquearmazem.invalid')) {
      return response.status(409).json({ error: 'O cadastro não possui uma conta de funcionário válida para excluir.' });
    }

    await deleteGoogleAuthUser(projectId, authUid);
    return response.status(200).json({ deleted: true });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('Resource deletion failed:', error);
    return response.status(500).json({
      error: employeeDeletion
        ? 'Não foi possível excluir a conta do funcionário. Verifique as permissões da conta de serviço.'
        : 'Não foi possível excluir a imagem do R2.'
    });
  }
}
