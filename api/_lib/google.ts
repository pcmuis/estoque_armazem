import { SignJWT, importPKCS8 } from 'jose';

const googleScopes = [
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/datastore',
  'https://www.googleapis.com/auth/identitytoolkit'
].join(' ');
const tokenEndpoint = 'https://oauth2.googleapis.com/token';
const sheetCacheTtl = 60_000;

type ServiceAccount = {
  client_email?: unknown;
  private_key?: unknown;
};

type CachedToken = { token: string; expiresAt: number };
type CachedSheet = { values: string[][]; expiresAt: number };
export type GoogleFirestoreDocument = {
  name: string;
  fields?: Record<string, unknown>;
};

let cachedToken: CachedToken | undefined;
let tokenRequest: Promise<string> | undefined;
const sheetCache = new Map<string, CachedSheet>();

function readServiceAccount(): { clientEmail: string; privateKey: string } {
  const credentials = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!credentials) throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON não está configurada no Vercel.');

  let account: ServiceAccount;
  try {
    account = JSON.parse(credentials) as ServiceAccount;
  } catch {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON não contém um JSON válido.');
  }

  if (typeof account.client_email !== 'string' || !account.client_email ||
      typeof account.private_key !== 'string' || !account.private_key) {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON deve conter client_email e private_key.');
  }
  return { clientEmail: account.client_email, privateKey: account.private_key };
}

async function requestAccessToken(): Promise<string> {
  const { clientEmail, privateKey } = readServiceAccount();
  let signingKey: CryptoKey;
  try {
    signingKey = await importPKCS8(privateKey, 'RS256');
  } catch {
    throw new Error('A private_key de GOOGLE_SERVICE_ACCOUNT_JSON é inválida.');
  }

  const assertion = await new SignJWT({ scope: googleScopes })
    .setProtectedHeader({ alg: 'RS256' })
    .setIssuer(clientEmail)
    .setAudience(tokenEndpoint)
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(signingKey);

  const response = await fetch(tokenEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    })
  });
  if (!response.ok) {
    throw new Error(`O Google recusou a autenticação da conta de serviço (HTTP ${response.status}).`);
  }

  const body = await response.json() as { access_token?: unknown; expires_in?: unknown };
  if (typeof body.access_token !== 'string' || typeof body.expires_in !== 'number') {
    throw new Error('A resposta do Google não contém um token de acesso válido.');
  }

  cachedToken = {
    token: body.access_token,
    expiresAt: Date.now() + Math.max(0, body.expires_in - 60) * 1000
  };
  return body.access_token;
}

export async function getGoogleAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.token;
  if (!tokenRequest) {
    tokenRequest = requestAccessToken().finally(() => { tokenRequest = undefined; });
  }
  return tokenRequest;
}

export async function readGoogleSheetTab(
  tab: 'Exportacao' | 'Ajustes' | 'Sinonimos' | 'Historico',
  range: string,
  options: { useCache?: boolean } = {}
) {
  const sheetId = process.env.SHEET_ID;
  if (!sheetId) throw new Error('SHEET_ID não está configurado no Vercel.');

  const cacheKey = `${sheetId}:${tab}`;
  const cached = sheetCache.get(cacheKey);
  if (options.useCache !== false && cached && cached.expiresAt > Date.now()) return cached.values;

  const accessToken = await getGoogleAccessToken();
  const encodedRange = encodeURIComponent(`${tab}!${range}`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodedRange}?valueRenderOption=FORMATTED_VALUE`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!response.ok) {
    throw new Error(`Não foi possível ler a aba ${tab} no Google Sheets (HTTP ${response.status}). Verifique o SHEET_ID, o compartilhamento e se as abas se chamam exatamente Exportacao, Ajustes e Sinonimos, sem acentos.`);
  }

  const body = await response.json() as { values?: unknown };
  if (body.values !== undefined && (!Array.isArray(body.values) ||
      body.values.some((row) => !Array.isArray(row)))) {
    throw new Error(`A resposta da aba ${tab} no Google Sheets tem um formato inválido.`);
  }
  const values = (body.values ?? []) as string[][];
  if (options.useCache !== false) sheetCache.set(cacheKey, { values, expiresAt: Date.now() + sheetCacheTtl });
  return values;
}

export async function listGoogleSheetTabs() {
  const sheetId = process.env.SHEET_ID;
  if (!sheetId) throw new Error('SHEET_ID não está configurado no Vercel.');
  const accessToken = await getGoogleAccessToken();
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}?fields=sheets.properties.title`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (!response.ok) {
    throw new Error(`Não foi possível listar as abas do Google Sheets (HTTP ${response.status}). Verifique o SHEET_ID e o compartilhamento da planilha.`);
  }
  const body = await response.json() as { sheets?: { properties?: { title?: string } }[] };
  return (body.sheets ?? []).flatMap((sheet) =>
    typeof sheet.properties?.title === 'string' ? [sheet.properties.title] : []);
}

export async function readGoogleFirestoreDocument(projectId: string, documentPath: string) {
  const accessToken = await getGoogleAccessToken();
  const encodedPath = documentPath.split('/').map(encodeURIComponent).join('/');
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodedPath}`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Não foi possível verificar o perfil no Firestore (HTTP ${response.status}).`);
  }
  return await response.json() as { fields?: Record<string, { stringValue?: string; booleanValue?: boolean }> };
}

export async function deleteGoogleAuthUser(projectId: string, localId: string) {
  const accessToken = await getGoogleAccessToken();
  const url = `https://identitytoolkit.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/accounts:delete`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ localId })
  });
  if (response.status === 400) {
    const body = await response.json() as { error?: { message?: string } };
    if (body.error?.message === 'USER_NOT_FOUND') return;
  }
  if (!response.ok) {
    throw new Error(`Não foi possível excluir a conta no Firebase Authentication (HTTP ${response.status}).`);
  }
}

export async function queryGoogleFirestore(
  projectId: string,
  structuredQuery: Record<string, unknown>
): Promise<GoogleFirestoreDocument[]> {
  const accessToken = await getGoogleAccessToken();
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents:runQuery`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ structuredQuery })
  });
  if (!response.ok) {
    throw new Error(`Não foi possível buscar os produtos ativos no Firestore (HTTP ${response.status}).`);
  }
  const body = await response.json() as { document?: GoogleFirestoreDocument }[];
  if (!Array.isArray(body)) throw new Error('A consulta de produtos no Firestore devolveu um formato inválido.');
  return body.flatMap((entry) => entry.document ? [entry.document] : []);
}

export async function batchReadGoogleFirestoreDocuments(projectId: string, documentPaths: string[]) {
  const documents: GoogleFirestoreDocument[] = [];
  for (let index = 0; index < documentPaths.length; index += 100) {
    const accessToken = await getGoogleAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents:batchGet`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        documents: documentPaths.slice(index, index + 100)
          .map((path) => `projects/${projectId}/databases/(default)/documents/${path}`)
      })
    });
    if (!response.ok) {
      throw new Error(`Não foi possível ler o cache de fotos no Firestore (HTTP ${response.status}).`);
    }
    const body = await response.json() as { found?: GoogleFirestoreDocument }[];
    if (!Array.isArray(body)) throw new Error('A leitura do cache de fotos devolveu um formato inválido.');
    documents.push(...body.flatMap((entry) => entry.found ? [entry.found] : []));
  }
  return documents;
}

export async function writeGoogleFirestoreDocument(
  projectId: string,
  documentPath: string,
  fields: Record<string, unknown>,
  fieldPaths: string[]
) {
  const accessToken = await getGoogleAccessToken();
  const documentName = `projects/${projectId}/databases/(default)/documents/${documentPath}`;
  const query = new URLSearchParams();
  for (const fieldPath of fieldPaths) query.append('updateMask.fieldPaths', fieldPath);
  const url = `https://firestore.googleapis.com/v1/${documentName}?${query.toString()}`;
  const response = await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name: documentName, fields })
  });
  if (!response.ok) {
    throw new Error(`Não foi possível gravar a leitura da foto no Firestore (HTTP ${response.status}).`);
  }
  await response.json();
}

export async function incrementGoogleFirestoreInteger(
  projectId: string,
  documentPath: string,
  fieldPath: string
) {
  const accessToken = await getGoogleAccessToken();
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents:commit`;
  const document = `projects/${projectId}/databases/(default)/documents/${documentPath}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      writes: [{
        transform: {
          document,
          fieldTransforms: [{ fieldPath, increment: { integerValue: '1' } }]
        }
      }]
    })
  });
  if (!response.ok) {
    throw new Error(`Não foi possível atualizar a cota diária no Firestore (HTTP ${response.status}).`);
  }

  const body = await response.json() as {
    writeResults?: { transformResults?: { integerValue?: string }[] }[];
  };
  const value = body.writeResults?.[0]?.transformResults?.[0]?.integerValue;
  const count = Number(value);
  if (!Number.isSafeInteger(count) || count < 0) {
    throw new Error('O Firestore não devolveu a nova cota diária em formato válido.');
  }
  return count;
}

export async function appendGoogleSheetRow(tab: 'Ajustes', range: string, values: (string | number)[]) {
  const sheetId = process.env.SHEET_ID;
  if (!sheetId) throw new Error('SHEET_ID não está configurado no Vercel.');

  const accessToken = await getGoogleAccessToken();
  const encodedRange = encodeURIComponent(`${tab}!${range}`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodedRange}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ majorDimension: 'ROWS', values: [values] })
  });
  if (!response.ok) {
    throw new Error(`Não foi possível gravar o lançamento na aba Ajustes (HTTP ${response.status}).`);
  }
  await response.json();
  sheetCache.delete(`${sheetId}:${tab}`);
}
