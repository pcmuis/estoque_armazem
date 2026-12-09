import { createHash } from 'node:crypto';
import { getGoogleAccessToken, readGoogleFirestoreDocument, writeGoogleFirestoreDocument } from './google.js';

type ModelCheck = { ok: boolean; motivo: string | null; expiresAt: number };
type FirestoreFields = Record<string, {
  stringValue?: string;
  booleanValue?: boolean;
  integerValue?: string;
  doubleValue?: number;
  nullValue?: null;
}>;

const modelChecks = new Map<string, ModelCheck>();
const modelCheckTtl = 10 * 60 * 1000;

function modelCacheKey(model: string, apiKey: string) {
  return createHash('sha256').update(`${model}\u0000${apiKey}`).digest('hex');
}

export async function checkGeminiModel(model: string, apiKey: string) {
  for (const [cacheKey, entry] of modelChecks) {
    if (entry.expiresAt <= Date.now()) modelChecks.delete(cacheKey);
  }
  const key = modelCacheKey(model, apiKey);
  const cached = modelChecks.get(key);
  if (cached && cached.expiresAt > Date.now()) return { ok: cached.ok, motivo: cached.motivo };

  let result: Omit<ModelCheck, 'expiresAt'>;
  try {
    const modelName = model.replace(/^models\//, '');
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}`,
      { headers: { 'x-goog-api-key': apiKey }, signal: AbortSignal.timeout(5_000) }
    );
    if (response.status === 200) result = { ok: true, motivo: null };
    else if (response.status === 401 || response.status === 403) {
      result = { ok: false, motivo: 'chave inválida ou sem acesso' };
    } else if (response.status === 404) result = { ok: false, motivo: 'modelo não encontrado' };
    else if (response.status === 429) result = { ok: false, motivo: 'limite do Google atingido' };
    else result = { ok: false, motivo: 'não foi possível falar com o Google' };
  } catch {
    result = { ok: false, motivo: 'não foi possível falar com o Google' };
  }
  modelChecks.set(key, { ...result, expiresAt: Date.now() + modelCheckTtl });
  return result;
}

export function sanitizeGoogleMessage(message: unknown) {
  if (typeof message !== 'string') return 'resposta sem detalhes';
  const sanitized = message
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/(?:AIza[0-9A-Za-z_-]{20,}|ya29\.[0-9A-Za-z._-]+)/g, '[credencial removida]')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 240);
  return sanitized || 'resposta sem detalhes';
}

export async function checkServiceAccountFirestore(projectId: string, uid: string) {
  try {
    const accessToken = await getGoogleAccessToken();
    const documentPath = `admins/${uid}`;
    const encodedPath = documentPath.split('/').map(encodeURIComponent).join('/');
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodedPath}`;
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(5_000)
    });
    if (response.ok || response.status === 404) return { ok: true as const, googleMessage: null };
    let googleMessage: unknown;
    try {
      const body = await response.json() as { error?: { message?: unknown } };
      googleMessage = body.error?.message;
    } catch {
      googleMessage = null;
    }
    return {
      ok: false as const,
      googleMessage: sanitizeGoogleMessage(googleMessage)
    };
  } catch (error) {
    return {
      ok: false as const,
      googleMessage: sanitizeGoogleMessage(error instanceof Error ? error.message : null)
    };
  }
}

function fields(document: { fields?: Record<string, unknown> } | null): FirestoreFields {
  return (document?.fields ?? {}) as FirestoreFields;
}

export async function readAiUsage(projectId: string, date: string) {
  const document = await readGoogleFirestoreDocument(projectId, `aiUsage/${date}`);
  const count = fields(document).count;
  const value = Number(count?.integerValue ?? count?.doubleValue ?? 0);
  return Number.isSafeInteger(value) && value >= 0 ? value : 0;
}

export async function readLastAiResult(projectId: string) {
  const document = await readGoogleFirestoreDocument(projectId, 'aiStatus/ultimo');
  const value = fields(document);
  const when = value.quando?.stringValue;
  if (!when || !Number.isFinite(Date.parse(when)) || typeof value.ok?.booleanValue !== 'boolean') return null;
  return {
    quando: new Date(when).toISOString(),
    ok: value.ok.booleanValue,
    motivo: value.motivo?.stringValue ?? null
  };
}

export async function recordLastAiResult(ok: boolean, motivo: string | null) {
  const projectId = process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error('VITE_FIREBASE_PROJECT_ID não está configurado no Vercel.');
  const fields = {
    quando: { stringValue: new Date().toISOString() },
    ok: { booleanValue: ok },
    motivo: { stringValue: motivo ? sanitizeGoogleMessage(motivo) : '' }
  };
  await writeGoogleFirestoreDocument(projectId, 'aiStatus/ultimo', fields, ['quando', 'ok', 'motivo']);
}

export function pacificDateNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export async function verifyServiceAccountFirestore(projectId: string, uid: string) {
  const result = await checkServiceAccountFirestore(projectId, uid);
  if (!result.ok) {
    return {
      ok: false as const,
      motivo: `conta de serviço sem permissão no Firestore: ${result.googleMessage}`
    };
  }
  return { ok: true as const, motivo: null };
}

export async function reserveGeminiTestCooldown(projectId: string, uid: string) {
  const accessToken = await getGoogleAccessToken();
  const documentPath = `aiStatus/testCooldowns/${uid}`;
  const encodedPath = documentPath.split('/').map(encodeURIComponent).join('/');
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodedPath}`;
  const readResponse = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal: AbortSignal.timeout(5_000)
  });
  let precondition: { exists: boolean } | { updateTime: string };
  if (readResponse.status === 404) {
    precondition = { exists: false };
  } else {
    if (!readResponse.ok) throw new Error(`Não foi possível verificar o intervalo do teste (HTTP ${readResponse.status}).`);
    const document = await readResponse.json() as {
      fields?: { quando?: { timestampValue?: string } };
      updateTime?: string;
    };
    const previousTest = Date.parse(document.fields?.quando?.timestampValue ?? '');
    if (Number.isFinite(previousTest) && Date.now() - previousTest < 60_000) {
      return { allowed: false as const };
    }
    if (!document.updateTime) throw new Error('O Firestore não devolveu a versão do intervalo do teste.');
    precondition = { updateTime: document.updateTime };
  }

  const patchUrl = new URL(url);
  patchUrl.searchParams.set('updateMask.fieldPaths', 'quando');
  if ('exists' in precondition) patchUrl.searchParams.set('currentDocument.exists', 'false');
  else patchUrl.searchParams.set('currentDocument.updateTime', precondition.updateTime);
  const writeResponse = await fetch(patchUrl, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    signal: AbortSignal.timeout(5_000),
    body: JSON.stringify({
      name: `projects/${projectId}/databases/(default)/documents/${documentPath}`,
      fields: { quando: { timestampValue: new Date().toISOString() } }
    })
  });
  if (writeResponse.status === 409 || writeResponse.status === 412) {
    return { allowed: false as const };
  }
  if (writeResponse.status === 400) {
    const body = await writeResponse.json() as { error?: { status?: string } };
    if (body.error?.status === 'FAILED_PRECONDITION' || body.error?.status === 'ABORTED') {
      return { allowed: false as const };
    }
  }
  if (!writeResponse.ok) {
    throw new Error(`Não foi possível reservar o intervalo do teste (HTTP ${writeResponse.status}).`);
  }
  return { allowed: true as const };
}
