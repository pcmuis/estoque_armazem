import { createRemoteJWKSet, jwtVerify } from 'jose';
import type { VercelRequestLike } from './vercel-types.js';

const firebaseSigningKeys = createRemoteJWKSet(new URL(
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
));

export class UnauthorizedError extends Error {}

type FirebaseDocument = {
  fields?: Record<string, { stringValue?: string; booleanValue?: boolean }>;
};

function documentField(document: FirebaseDocument | null, field: string) {
  return document?.fields?.[field];
}

async function readUserDocument(projectId: string, token: string, path: string) {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${path}`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Firestore profile lookup failed (${response.status}).`);
  return await response.json() as FirebaseDocument;
}

export async function requireInventoryActor(request: VercelRequestLike) {
  const authorization = request.headers.authorization;
  const token = typeof authorization === 'string' && authorization.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : '';
  if (!token) throw new UnauthorizedError('Faça login novamente para enviar imagens.');

  const projectId = process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error('VITE_FIREBASE_PROJECT_ID não está configurado no Vercel.');

  let uid: string;
  try {
    const { payload } = await jwtVerify(token, firebaseSigningKeys, {
      audience: projectId,
      issuer: `https://securetoken.google.com/${projectId}`,
      algorithms: ['RS256']
    });
    if (typeof payload.sub !== 'string' || !payload.sub) throw new Error('Missing Firebase user ID.');
    uid = payload.sub;
  } catch {
    throw new UnauthorizedError('A sessão expirou. Entre novamente.');
  }

  const adminProfile = await readUserDocument(projectId, token, `admins/${encodeURIComponent(uid)}`);
  if (documentField(adminProfile, 'active')?.booleanValue === true) {
    return { uid, papel: 'admin' as const };
  }

  const employeeAccess = await readUserDocument(projectId, token, `employeeAuth/${encodeURIComponent(uid)}`);
  const employeeId = documentField(employeeAccess, 'employeeId')?.stringValue;
  if (documentField(employeeAccess, 'active')?.booleanValue !== true || !employeeId) {
    throw new UnauthorizedError('Sua conta não tem acesso ativo ao estoque.');
  }

  const employee = await readUserDocument(projectId, token, `employees/${encodeURIComponent(employeeId)}`);
  if (documentField(employee, 'active')?.booleanValue !== true ||
      documentField(employee, 'authUid')?.stringValue !== uid) {
    throw new UnauthorizedError('Sua conta de funcionário está inativa.');
  }
  return { uid, papel: 'mantenedor' as const };
}
