import { requireInventoryActor, UnauthorizedError } from './firebase-auth.js';
import { readGoogleFirestoreDocument } from './google.js';
import type { VercelRequestLike } from './vercel-types.js';

type ActorProfile = {
  fields?: Record<string, { stringValue?: string; booleanValue?: boolean }>;
};

function field(profile: ActorProfile | null, name: string) {
  return profile?.fields?.[name];
}

export async function requireAlmoxActor(request: VercelRequestLike) {
  const { uid } = await requireInventoryActor(request);
  const projectId = process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error('VITE_FIREBASE_PROJECT_ID não está configurado no Vercel.');

  const admin = await readGoogleFirestoreDocument(projectId, `admins/${uid}`) as ActorProfile | null;
  if (field(admin, 'active')?.booleanValue === true) {
    return { uid, papel: 'admin' as const, nome: 'Administrador', canAdd: true, canWithdraw: true };
  }

  const access = await readGoogleFirestoreDocument(projectId, `employeeAuth/${uid}`) as ActorProfile | null;
  const employeeId = field(access, 'employeeId')?.stringValue;
  if (field(access, 'active')?.booleanValue !== true || !employeeId) {
    throw new UnauthorizedError('Sua conta não tem acesso ativo ao almoxarifado.');
  }

  const employee = await readGoogleFirestoreDocument(projectId, `employees/${employeeId}`) as ActorProfile | null;
  const name = field(employee, 'name')?.stringValue?.trim();
  if (field(employee, 'active')?.booleanValue !== true ||
      field(employee, 'authUid')?.stringValue !== uid ||
      !name) {
    throw new UnauthorizedError('Sua conta de mantenedor está inativa.');
  }

  return {
    uid,
    papel: 'mantenedor' as const,
    nome: name,
    canAdd: field(employee, 'canAdd')?.booleanValue === true,
    canWithdraw: field(employee, 'canWithdraw')?.booleanValue === true
  };
}
