import {
  createUserWithEmailAndPassword, deleteUser, sendPasswordResetEmail, signInWithEmailAndPassword,
  signOut, type User
} from 'firebase/auth';
import {
  addDoc, collection, doc, getCountFromServer, getDoc, getDocs, limit, orderBy, query, runTransaction,
  serverTimestamp, startAfter, Timestamp, updateDoc, where, writeBatch,
  type Query, type QueryConstraint, type QueryDocumentSnapshot
} from 'firebase/firestore';
import { getEmployeeAccountAuth, getFirebaseServices } from './firebase';
import { createTimedCache } from './item-cache';
import { getItemSearchText } from './item-search';
import { createItemDeletionEventId } from './item-deletion';
import { canUndoMovement, inverseMovementType } from './movement-undo';
import { isEmployeeWithinAccessSchedule, isValidAccessTime } from './access-schedule';
import type { Employee, InventoryItem, StockMovement } from './types';

const employeeEmailDomain = '@staff.estoquearmazem.invalid';

class AdminProfileRequiredError extends Error {
  readonly code = 'app/admin-profile-required';

  constructor(uid: string) {
    super(`A conta autenticou, mas falta autorizá-la como administradora. Crie admins/${uid} com active: true.`);
    this.name = 'AdminProfileRequiredError';
  }
}

function normalize(value: string) {
  return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function isEmployeeEmail(email: string | null) {
  return email?.endsWith(employeeEmailDomain) === true;
}

function employeeLoginEmail(matricula: string) {
  return `${normalize(matricula)}${employeeEmailDomain}`;
}


async function hashId(value: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function makeSearchTokens(values: string[]) {
  const tokens = new Set<string>();
  const words = values.flatMap((value) => normalize(value).split(/[^a-z0-9]+/)).filter(Boolean);
  for (const word of words) {
    for (let length = 2; length <= Math.min(word.length, 20); length++) tokens.add(word.slice(0, length));
  }
  return [...tokens].slice(0, 300);
}

const itemCacheTtl = 2 * 60_000;
const activeItemsCache = createTimedCache<InventoryItem[]>(itemCacheTtl);
const adminItemsCache = createTimedCache<InventoryItem[]>(itemCacheTtl);

function invalidateItemCaches() {
  activeItemsCache.invalidate();
  adminItemsCache.invalidate();
}

async function loadItemPages(activeOnly: boolean) {
  const { db } = getFirebaseServices();
  const reference = collection(db, 'items');
  const items: InventoryItem[] = [];
  let cursor: QueryDocumentSnapshot | undefined;
  while (true) {
    const snapshot = await getDocs(query(
      reference,
      ...(activeOnly ? [where('active', '==', true)] : []),
      orderBy('name'),
      ...(cursor ? [startAfter(cursor)] : []),
      limit(300)
    ));
    items.push(...snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as InventoryItem));
    if (snapshot.docs.length < 300) return items;
    cursor = snapshot.docs.at(-1);
  }
}

async function getCachedItemPages(activeOnly: boolean) {
  const cache = activeOnly ? activeItemsCache : adminItemsCache;
  return cache.get(() => loadItemPages(activeOnly));
}

async function deleteQueryDocuments(reference: Query) {
  const { db } = getFirebaseServices();
  while (true) {
    const snapshot = await getDocs(query(reference, limit(400)));
    if (snapshot.empty) return;
    const batch = writeBatch(db);
    snapshot.docs.forEach((entry) => batch.delete(entry.ref));
    await batch.commit();
  }
}

function validQuantity(value: number) {
  return Number.isFinite(value) && value >= 0 && value <= 1_000_000_000 &&
    Math.abs(value * 1000 - Math.round(value * 1000)) < 0.000001;
}

function generatedItemCode(sequence: number) {
  return `ITEM-${String(sequence).padStart(6, '0')}`;
}

function isGeneratedItemCode(code: string) {
  return /^ITEM-\d{6,}$/.test(code);
}

export async function signInEmployee(matricula: string, password: string) {
  const { auth } = getFirebaseServices();
  const loginEmail = employeeLoginEmail(matricula);
  try {
    return await signInWithEmailAndPassword(auth, loginEmail, password);
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === 'auth/invalid-credential' || code === 'auth/user-not-found' || code === 'auth/invalid-email') {
      throw new Error('Matrícula ou senha incorretos.');
    }
    throw error;
  }
}

export async function signInAdmin(email: string, password: string) {
  const { auth } = getFirebaseServices();
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

export async function loadAccessProfile(user: User) {
  const { db } = getFirebaseServices();
  if (isEmployeeEmail(user.email)) {
    const employeeAccess = await getDoc(doc(db, 'employeeAuth', user.uid));
    if (!employeeAccess.exists() || employeeAccess.get('active') !== true) {
      throw new Error('Acesso de mantenedor inativo ou não cadastrado.');
    }
    const employeeSnapshot = await getDoc(doc(db, 'employees', employeeAccess.get('employeeId')));
    if (!employeeSnapshot.exists() || employeeSnapshot.get('active') !== true ||
      employeeSnapshot.get('authUid') !== user.uid ||
      employeeSnapshot.get('loginEmail') !== user.email ||
      employeeLoginEmail(String(employeeSnapshot.get('matricula'))) !== user.email) {
      throw new Error('Acesso de mantenedor inativo ou não cadastrado.');
    }
    const employee = { id: employeeSnapshot.id, ...employeeSnapshot.data() } as Employee;
    if (!isEmployeeWithinAccessSchedule(employee)) {
      const start = isValidAccessTime(employee.accessStart) ? employee.accessStart : '00:00';
      const end = isValidAccessTime(employee.accessEnd) ? employee.accessEnd : '23:59';
      throw new Error(`Acesso permitido apenas das ${start} às ${end}.`);
    }
    return {
      role: 'employee' as const,
      employee
    };
  }

  const admin = await getDoc(doc(db, 'admins', user.uid));
  if (!admin.exists() || admin.get('active') !== true) {
    throw new AdminProfileRequiredError(user.uid);
  }
  return { role: 'admin' as const, employee: null };
}

export async function recordLoginLog(user: User, profile: Awaited<ReturnType<typeof loadAccessProfile>>) {
  const { db } = getFirebaseServices();
  const employeeId = profile.role === 'employee' ? profile.employee.id : user.uid;
  const employeeNameSnapshot = profile.role === 'employee'
    ? profile.employee.name
    : user.displayName ?? user.email ?? 'Administração';
  const matriculaSnapshot = profile.role === 'employee' ? profile.employee.matricula : 'ADMIN';

  try {
    await addDoc(collection(db, 'loginLogs'), {
      uid: user.uid,
      role: profile.role,
      employeeId,
      employeeNameSnapshot,
      matriculaSnapshot,
      createdAt: serverTimestamp()
    });
  } catch (error) {
    console.warn('Could not record system login:', error);
  }
}

export async function listItems(search: string, cursor?: QueryDocumentSnapshot) {
  void search;
  void cursor;
  return { items: await getCachedItemPages(true), cursor: undefined };
}

export async function loadActiveItem(itemId: string): Promise<InventoryItem | null> {
  const { db } = getFirebaseServices();
  const snapshot = await getDoc(doc(db, 'items', itemId));
  if (!snapshot.exists() || snapshot.get('active') !== true) return null;
  return { id: snapshot.id, ...snapshot.data() } as InventoryItem;
}

export type WarehouseSearchItem = {
  codigo: string;
  quantidadeExportada: number | null;
  variacao: number | null;
  quantidadeAtual: number | null;
  duplicado: boolean;
  colunas: { nome: string; valor: string }[];
  quantidadeInvalidaLinha: number | null;
  linhasAjustesInvalidas: number[];
  encontradoEm?: string[];
};

export type MovableWarehouseItem = Omit<WarehouseSearchItem,
  'quantidadeExportada' | 'variacao' | 'quantidadeAtual' | 'quantidadeInvalidaLinha' | 'linhasAjustesInvalidas'> & {
  quantidadeExportada: number;
  variacao: number;
  quantidadeAtual: number;
  quantidadeInvalidaLinha: null;
  linhasAjustesInvalidas: [];
};

export type WarehouseSearchResult = {
  dataExportacao: string | null;
  avisos: string[];
  itens: WarehouseSearchItem[];
  totalItens: number;
  totalEncontrados: number;
  termosUsados: string[];
  termosNaoEncontrados: string[];
  sugestoes: string[];
  offset: number;
  limite: number;
  mensagemSemResultado: string | null;
};

export async function searchAlmoxarifado(search: string, signal: AbortSignal, offset = 0): Promise<WarehouseSearchResult> {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para consultar o almoxarifado.');

  let idToken = await currentUser.getIdToken();
  const path = `/api/almox/buscar?q=${encodeURIComponent(search)}&offset=${offset}`;
  let response = await fetch(path, {
    headers: { Authorization: `Bearer ${idToken}` },
    signal
  });
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await fetch(path, {
      headers: { Authorization: `Bearer ${idToken}` },
      signal
    });
  }

  const body = await response.json() as WarehouseSearchResult & { error?: string };
  if (!response.ok) throw new Error(body.error || 'Não foi possível consultar o almoxarifado.');
  return body;
}

type AlmoxAiItemResult = {
  fonte: 'almox';
  id: string;
  codigo: string;
  nome: string;
  motivo: string;
  situacao: 'Disponível' | 'Baixo' | 'Zerado' | 'Negativo';
  quantidade: number;
  fotos: { indice: number; origem: 'foto' | 'cache'; evidencia: string | null; lidoEm: string | null }[];
  item: MovableWarehouseItem;
};

type SiteAiItemResult = {
  fonte: 'site';
  id: string;
  codigo: string;
  nome: string;
  motivo: string;
  situacao: 'Disponível' | 'Baixo' | 'Zerado' | 'Negativo';
  quantidade: number;
  unidade: string;
  localizacao: string;
  fotos: { indice: number; origem: 'foto' | 'cache'; evidencia: string | null; lidoEm: string | null }[];
};

export type AlmoxAiSearchResult = {
  mode: 'ai' | 'fallback';
  fallbackReason?: 'rate_limit' | 'quota' | 'provider_error' | 'timeout' | 'provider_busy' | 'disabled' | null;
  message?: string;
  intencao?: 'consultar' | 'retirar' | 'entrada' | 'fora_do_escopo';
  resposta?: string;
  notFound?: boolean;
  quantidadeSugerida?: number | null;
  permitido?: boolean | null;
  totalEncontrados?: number;
  dataExportacao?: string | null;
  avisos?: string[];
  resultados?: (AlmoxAiItemResult | SiteAiItemResult)[];
};

export type WarehouseDiagnosis = {
  exportacao: {
    existe: 'sim' | 'não';
    linhasLidas: number;
    a1: string;
    b1Bruta: string;
    b1Reconhecida: string | null;
    cabecalhosLinha3: string[];
    colunaCodigo: string | null;
    colunaQuantidade: string | null;
    linhasComCodigo: number;
    linhasComQuantidadeInvalida: { linha: number; codigo: string; valorBruto: string }[];
    codigosDuplicados: string[];
  };
  ajustes: {
    linhasLidas: number;
    linhasComDataInvalida: number[];
    linhasComVariacaoInvalida: number[];
  };
  sinonimos: { linhas: number; cabecalhos: string[] };
  conclusoes: string[];
};

export type GeminiStatus = {
  estado: 'ativo' | 'atencao' | 'erro' | 'desligado';
  titulo: string;
  motivo?: string | null;
  modelo?: string | null;
  usoHoje?: number | null;
  limiteDia?: number;
  ultimoResultado?: { quando: string; ok: boolean; motivo: string | null } | null;
  verificadoEm?: string;
};

export type AiCadastroStatus = { ativo: boolean };
export type AiCadastroSuggestion = {
  rotulo: string;
  valor: string;
  evidencia: string | null;
  confianca: number;
};
export type AiCadastroChatMessage = { role: 'user' | 'assistant'; content: string };
export type AiCadastroResult = {
  mode: 'ai' | 'fallback';
  fallbackReason?: 'disabled' | 'quota' | 'rate_limit' | 'provider_busy' | 'provider_error' | null;
  message?: string;
  campos?: AiCadastroSuggestion[];
  descricao?: string | null;
  avisos?: string[];
  error?: string;
};

async function authenticatedAiCadastroRequest(
  method: 'GET' | 'POST',
  body?: Record<string, unknown>
) {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para usar a IA.');
  let idToken = await currentUser.getIdToken();
  const request = () => fetch('/api/ai/cadastro/status', {
    method: 'GET',
    headers: { Authorization: `Bearer ${idToken}` }
  });
  if (method === 'GET') {
    let response = await request();
    if (response.status === 401) {
      idToken = await currentUser.getIdToken(true);
      response = await request();
    }
    const result = await response.json() as AiCadastroStatus & { error?: string };
    if (!response.ok) throw new Error(result.error || 'Não foi possível consultar a disponibilidade da IA.');
    return result;
  }
  const postRequest = () => fetch('/api/ai/cadastro', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  let response = await postRequest();
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await postRequest();
  }
  const result = await response.json() as AiCadastroResult;
  if (!response.ok) throw new Error(result.error || 'Não foi possível ler a imagem.');
  return result;
}

export async function getAiCadastroStatus() {
  return authenticatedAiCadastroRequest('GET') as Promise<AiCadastroStatus>;
}

export async function completeItemWithAi(input: {
  imageBase64: string;
  name: string;
  category: string;
  chat?: {
    message: string;
    history: AiCadastroChatMessage[];
    previousResult: {
      campos: AiCadastroSuggestion[];
      descricao: string | null;
      avisos: string[];
    };
  };
}) {
  return authenticatedAiCadastroRequest('POST', input) as Promise<AiCadastroResult>;
}

export async function getStoredImageForAi(objectKey: string) {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para usar a IA.');
  let idToken = await currentUser.getIdToken();
  const request = () => fetch('/api/images/read', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ objectKey })
  });
  let response = await request();
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await request();
  }
  if (!response.ok) {
    const result = await response.json() as { error?: string };
    throw new Error(result.error || 'Não foi possível carregar a imagem salva.');
  }
  return response.blob();
}

async function authenticatedGeminiStatusRequest(path: string, method: 'GET' | 'POST', signal?: AbortSignal) {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para consultar o status do Gemini.');
  let idToken = await currentUser.getIdToken();
  const request = () => fetch(path, {
    method,
    headers: { Authorization: `Bearer ${idToken}` },
    signal
  });
  let response = await request();
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await request();
  }
  const body = await response.json() as GeminiStatus & { error?: string };
  if (!response.ok) throw new Error(body.error || 'Não foi possível consultar o status do Gemini.');
  return body;
}

export async function getGeminiStatus(signal?: AbortSignal) {
  return authenticatedGeminiStatusRequest('/api/ai/status', 'GET', signal);
}

export async function testGeminiStatus(signal?: AbortSignal) {
  return authenticatedGeminiStatusRequest('/api/ai/status/test', 'POST', signal) as Promise<
    GeminiStatus & { ok: boolean; chamadaReal?: boolean; quando?: string }
  >;
}

export async function diagnoseAlmoxarifado(signal?: AbortSignal): Promise<WarehouseDiagnosis> {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para consultar o diagnóstico.');

  let idToken = await currentUser.getIdToken();
  let response = await fetch('/api/almox/diagnostico', {
    headers: { Authorization: `Bearer ${idToken}` },
    signal
  });
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await fetch('/api/almox/diagnostico', {
      headers: { Authorization: `Bearer ${idToken}` },
      signal
    });
  }
  const body = await response.json() as WarehouseDiagnosis & { error?: string };
  if (!response.ok) throw new Error(body.error || 'Não foi possível gerar o diagnóstico do almoxarifado.');
  return body;
}

export async function searchAlmoxarifadoWithAi(query: string, signal: AbortSignal): Promise<AlmoxAiSearchResult> {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para consultar o almoxarifado.');

  let idToken = await currentUser.getIdToken();
  let response = await fetch('/api/ai/buscar', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
    signal
  });
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await fetch('/api/ai/buscar', {
      method: 'POST',
      headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
      signal
    });
  }

  const body = await response.json() as AlmoxAiSearchResult & { error?: string };
  if (!response.ok) throw new Error(body.error || 'Não foi possível consultar a busca com IA.');
  return body;
}

export type MaintenanceHistoryRecord = {
  id: string;
  line: number;
  machineNew: string;
  machineOld: string;
  machine: string;
  pieceCode: string;
  pieceName: string;
  usedAt: string;
  usedAtValue: number;
  workOrder: string;
};

export type MaintenanceHistoryPartial = {
  record: MaintenanceHistoryRecord;
  missingTerm: string;
};

export type MaintenanceHistoryResult = {
  registros: MaintenanceHistoryRecord[];
  totalEncontrados: number;
  termosUsados: string[];
  termosNaoEncontrados: string[];
  parciais: MaintenanceHistoryPartial[];
  avisos: string[];
};

export type MaintenanceHistorySummary = {
  resposta?: string;
  fallbackReason?: string;
  message?: string;
};

export async function buscarHistoricoPeca(query: string, signal: AbortSignal): Promise<MaintenanceHistoryResult> {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para consultar o histórico.');

  let idToken = await currentUser.getIdToken();
  const request = () => fetch(`/api/historico/buscar?${new URLSearchParams({ q: query })}`, {
    headers: { Authorization: `Bearer ${idToken}` },
    signal
  });
  let response = await request();
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await request();
  }

  const body = await response.json() as MaintenanceHistoryResult & { error?: string };
  if (!response.ok) throw new Error(body.error || 'Não foi possível consultar o histórico.');
  return body;
}

export async function resumirHistoricoPeca(
  query: string,
  registros: MaintenanceHistoryRecord[],
  signal: AbortSignal
): Promise<MaintenanceHistorySummary> {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para resumir o histórico.');

  let idToken = await currentUser.getIdToken();
  const request = () => fetch('/api/ai/buscar', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'history-search', query, records: registros }),
    signal
  });
  let response = await request();
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await request();
  }

  const body = await response.json() as MaintenanceHistorySummary & { error?: string };
  if (!response.ok) throw new Error(body.error || 'Não foi possível resumir o histórico.');
  return body;
}

export type GeminiLiveStockResult = {
  fonte: 'almox' | 'site';
  id: string;
  codigo: string;
  nome: string;
  quantidade: number;
  unidade: string;
  situacao: string;
  localizacao: string;
  detalhes: { nome: string; valor: string }[];
  duplicado?: boolean;
};

export type GeminiLiveSession = {
  token: string;
  setup: Record<string, unknown>;
  fallback?: boolean;
};

export async function createGeminiLiveSession(
  signal?: AbortSignal,
  forceReserve = false,
  scope: 'stock' | 'history' = 'stock'
): Promise<GeminiLiveSession> {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para iniciar a conversa.');

  let idToken = await currentUser.getIdToken();
  const request = () => fetch('/api/ai/buscar', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: scope === 'history' ? 'live-history-token' : 'live-token',
      forceReserve
    }),
    signal
  });
  let response = await request();
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await request();
  }
  const body = await response.json() as GeminiLiveSession & { error?: string };
  if (!response.ok) throw new Error(body.error || 'Não foi possível iniciar a conversa por voz.');
  return body;
}

export async function searchInventoryWithGeminiLive(
  query: string,
  signal?: AbortSignal
): Promise<{ resultados: GeminiLiveStockResult[]; totalEncontrados: number }> {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para consultar os estoques.');

  let idToken = await currentUser.getIdToken();
  const request = () => fetch('/api/ai/buscar', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'live-search', query }),
    signal
  });
  let response = await request();
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await request();
  }
  const body = await response.json() as {
    resultados?: GeminiLiveStockResult[];
    totalEncontrados?: number;
    error?: string;
  };
  if (!response.ok) throw new Error(body.error || 'Não foi possível consultar os estoques.');
  if (!Array.isArray(body.resultados) || typeof body.totalEncontrados !== 'number') {
    throw new Error('A resposta da busca por voz está incompleta.');
  }
  return { resultados: body.resultados, totalEncontrados: body.totalEncontrados };
}

export async function searchHistoryWithGeminiLive(
  query: string,
  signal?: AbortSignal
): Promise<{ registros: MaintenanceHistoryRecord[]; totalEncontrados: number }> {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para consultar o histórico.');

  let idToken = await currentUser.getIdToken();
  const request = () => fetch('/api/ai/buscar', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'live-history-search', query }),
    signal
  });
  let response = await request();
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await request();
  }
  const body = await response.json() as {
    registros?: MaintenanceHistoryRecord[];
    totalEncontrados?: number;
    error?: string;
  };
  if (!response.ok) throw new Error(body.error || 'Não foi possível consultar o histórico por voz.');
  if (!Array.isArray(body.registros) || typeof body.totalEncontrados !== 'number') {
    throw new Error('A resposta do histórico por voz está incompleta.');
  }
  return { registros: body.registros, totalEncontrados: body.totalEncontrados };
}

export type AlmoxMovementInput = {
  codigo: string;
  tipo: 'retirada' | 'entrada';
  quantidade: number;
  motivo: string;
  dataDoFato: string;
  chave: string;
  confirmarNegativo?: boolean;
  confirmarDataAntiga?: boolean;
};

export type AlmoxMovementResult = {
  ok?: boolean;
  duplicado?: boolean;
  precisaConfirmarNegativo?: boolean;
  quantidadePrevista?: number;
  precisaConfirmarDataAntiga?: boolean;
  quantidadeAtual?: number;
  dataAnteriorExportacao?: boolean;
  error?: string;
};

export class AlmoxApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = 'AlmoxApiError';
  }
}

export async function recordAlmoxMovement(input: AlmoxMovementInput): Promise<AlmoxMovementResult> {
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para registrar no almoxarifado.');

  let idToken = await currentUser.getIdToken();
  let response = await fetch('/api/almox/movimento', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(input)
  });
  if (response.status === 401) {
    idToken = await currentUser.getIdToken(true);
    response = await fetch('/api/almox/movimento', {
      method: 'POST',
      headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(input)
    });
  }

  const body = await response.json() as AlmoxMovementResult;
  if (!response.ok) throw new AlmoxApiError(body.error || 'Não foi possível registrar a movimentação.', response.status);
  return body;
}

export async function loadAllAdminItems() {
  return getCachedItemPages(false);
}

export async function reindexMissingSearchText(
  onProgress: (completed: number, total: number) => void = () => {}
) {
  const { auth, db } = getFirebaseServices();
  const user = auth.currentUser;
  if (!user || (await loadAccessProfile(user)).role !== 'admin') {
    throw new Error('Somente administradores podem reindexar a busca.');
  }
  invalidateItemCaches();
  try {
    const missing = (await loadAllAdminItems()).filter((item) => !item.searchText);
    onProgress(0, missing.length);
    for (let offset = 0; offset < missing.length; offset += 400) {
      const batch = missing.slice(offset, offset + 400);
      await Promise.all(batch.map((item) => updateDoc(doc(db, 'items', item.id), {
        searchText: getItemSearchText(item)
      })));
      onProgress(Math.min(offset + batch.length, missing.length), missing.length);
    }
    return { updated: missing.length };
  } finally {
    invalidateItemCaches();
  }
}

export async function loadEmployees() {
  const { db } = getFirebaseServices();
  const snapshot = await getDocs(query(collection(db, 'employees'), orderBy('name'), limit(300)));
  return snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as Employee);
}

export async function listMovements(itemId?: string, cursor?: QueryDocumentSnapshot) {
  const { db, auth } = getFirebaseServices();
  const base = collection(db, 'stockMovements');
  const user = auth.currentUser;
  const employeeEmail = isEmployeeEmail(user?.email ?? null);
  const constraints: QueryConstraint[] = [];
  let employeeId = '';
  if (itemId) constraints.push(where('itemId', '==', itemId));
  if (employeeEmail && user) {
    const access = await getDoc(doc(db, 'employeeAuth', user.uid));
    if (!access.exists() || access.get('active') !== true) throw new Error('Acesso de mantenedor inativo ou não cadastrado.');
    employeeId = String(access.get('employeeId'));
    constraints.push(where('employeeId', '==', employeeId));
  }
  const snapshot = await getDocs(query(
    base, ...constraints, orderBy('createdAt', 'desc'), ...(cursor ? [startAfter(cursor)] : []), limit(100)
  ));
  const movements = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as StockMovement);
  if (!cursor) {
    const loginConstraints: QueryConstraint[] = [];
    if (employeeEmail && user) loginConstraints.push(where('employeeId', '==', employeeId));
    const loginSnapshot = await getDocs(query(
      collection(db, 'loginLogs'), ...loginConstraints, orderBy('createdAt', 'desc'), limit(100)
    ));
    const loginMovements = loginSnapshot.docs.map((entry) => {
      const data = entry.data();
      return {
        id: `login_${entry.id}`,
        itemId: '',
        itemNameSnapshot: 'Entrada no sistema',
        itemCode: 'LOGIN',
        employeeId: String(data.employeeId ?? ''),
        employeeNameSnapshot: String(data.employeeNameSnapshot ?? 'Usuário'),
        matriculaSnapshot: String(data.matriculaSnapshot ?? ''),
        movementType: 'login',
        quantity: 0,
        quantityBefore: 0,
        quantityAfter: 0,
        reason: 'Entrada no sistema',
        createdAt: data.createdAt
      } as StockMovement;
    });
    movements.push(...loginMovements);
  }
  movements.sort((a, b) => {
    const aSeconds = a.createdAt?.seconds ?? 0;
    const bSeconds = b.createdAt?.seconds ?? 0;
    return bSeconds - aSeconds;
  });
  const reversedMovementIds: string[] = [];
  for (let offset = 0; !employeeEmail && offset < movements.length; offset += 30) {
    const movementIds = movements.slice(offset, offset + 30).map(({ id }) => id);
    const reversals = await getDocs(query(base, where('reversesMovementId', 'in', movementIds)));
    reversedMovementIds.push(...reversals.docs.map((entry) => String(entry.get('reversesMovementId'))));
  }
  return {
    movements,
    cursor: snapshot.docs.at(-1),
    reversedMovementIds
  };
}

export async function getDashboardSummary() {
  const { db } = getFirebaseServices();
  const items = collection(db, 'items');
  const movements = collection(db, 'stockMovements');
  const offset = new Date().getTimezoneOffset();
  const now = new Date(Date.now() - offset * 60_000);
  const startOfDay = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) + offset * 60_000;
  const movementBase = [where('createdAt', '>=', Timestamp.fromMillis(startOfDay))];
  const count = async (reference: ReturnType<typeof collection>, constraints: QueryConstraint[]) =>
    (await getCountFromServer(query(reference, ...constraints))).data().count;
  const [itemCount, activeItemCount, stockOutCount, lowStockCount, movementCount, todayEntries, todayWithdrawals] = await Promise.all([
    count(items, []),
    count(items, [where('active', '==', true)]),
    count(items, [where('active', '==', true), where('stockStatus', '==', 'empty')]),
    count(items, [where('active', '==', true), where('stockStatus', '==', 'low')]),
    count(movements, movementBase),
    count(movements, [...movementBase, where('movementType', '==', 'entry')]),
    count(movements, [...movementBase, where('movementType', '==', 'withdrawal')])
  ]);
  return { data: { itemCount, activeItemCount, stockOutCount, lowStockCount, movementCount, todayEntries, todayWithdrawals } };
}

export async function recordMovement(input: { itemId: string; movementType: 'entry' | 'withdrawal'; quantity: number; reason: string; idempotencyKey: string }) {
  const { auth, db } = getFirebaseServices();
  const user = auth.currentUser;
  if (!user) throw new Error('Entre no sistema para movimentar o estoque.');
  if (!validQuantity(input.quantity) || input.quantity <= 0) throw new Error('Quantidade inválida.');

  const employeeEmail = isEmployeeEmail(user.email);
  const accessRef = doc(db, 'employeeAuth', user.uid);
  const accessSnapshot = employeeEmail ? await getDoc(accessRef) : undefined;
  if (employeeEmail && (!accessSnapshot?.exists() || accessSnapshot.get('active') !== true)) {
    throw new Error('Acesso de mantenedor inativo ou não cadastrado.');
  }
  const employeeId = employeeEmail ? String(accessSnapshot?.get('employeeId') ?? '') : '';
  const employeeRef = employeeEmail ? doc(db, 'employees', employeeId) : undefined;
  const itemRef = doc(db, 'items', input.itemId);
  const movementId = `${user.uid}_${input.idempotencyKey}`;
  const movementRef = doc(db, 'stockMovements', movementId);
  const reason = typeof input.reason === 'string' ? input.reason.trim().slice(0, 250) : '';

  const quantityAfter = await runTransaction(db, async (transaction) => {
    const [itemSnapshot, movementSnapshot, employeeSnapshot] = await Promise.all([
      transaction.get(itemRef),
      transaction.get(movementRef),
      employeeRef ? transaction.get(employeeRef) : Promise.resolve(undefined)
    ]);
    if (movementSnapshot.exists()) return Number(movementSnapshot.get('quantityAfter'));
    if (!itemSnapshot.exists() || itemSnapshot.get('active') !== true) throw new Error('Item indisponível.');
    const employee = employeeSnapshot?.data();
    if (employeeEmail) {
      if (!employee || employee.authUid !== user.uid || employee.active !== true) throw new Error('Funcionário inativo.');
      if (input.movementType === 'entry' && employee.canAdd !== true) throw new Error('Sem permissão para adicionar materiais.');
      if (input.movementType === 'withdrawal' && employee.canWithdraw !== true) throw new Error('Sem permissão para retirar materiais.');
    }
    const before = Number(itemSnapshot.get('quantity'));
    const after = before + (input.movementType === 'entry' ? input.quantity : -input.quantity);
    if (after < 0) throw new Error('Estoque insuficiente para essa retirada.');
    const movement = {
      itemId: input.itemId,
      itemNameSnapshot: itemSnapshot.get('name'),
      itemCode: itemSnapshot.get('code'),
      employeeId: employeeEmail ? employeeId : user.uid,
      employeeNameSnapshot: employeeEmail ? String(employee?.name ?? '') : user.displayName ?? user.email ?? 'Administração',
      matriculaSnapshot: employeeEmail ? String(employee?.matricula ?? '') : 'ADMIN',
      movementType: input.movementType,
      quantity: input.quantity,
      quantityBefore: before,
      quantityAfter: after,
      reason,
      createdAt: serverTimestamp(),
      idempotencyKey: input.idempotencyKey
    };
    transaction.update(itemRef, {
      quantity: after,
      stockStatus: after <= 0 ? 'empty' : after <= Number(itemSnapshot.get('minimumStock')) ? 'low' : 'normal',
      updatedAt: serverTimestamp(),
      lastMovementId: movementId
    });
    transaction.set(movementRef, movement);
    return after;
  });
  invalidateItemCaches();
  return { data: { quantityAfter } };
}

function sameSnapshotValue(left: unknown, right: unknown): boolean {
  if (left === right) return true;
  if (left instanceof Timestamp && right instanceof Timestamp) return left.isEqual(right);
  if (Array.isArray(left) && Array.isArray(right)) {
    return left.length === right.length && left.every((value, index) => sameSnapshotValue(value, right[index]));
  }
  if (left && right && typeof left === 'object' && typeof right === 'object') {
    const leftEntries = Object.entries(left);
    const rightEntries = Object.entries(right);
    return leftEntries.length === rightEntries.length &&
      leftEntries.every(([key, value]) =>
        Object.hasOwn(right, key) && sameSnapshotValue(value, (right as Record<string, unknown>)[key]));
  }
  return false;
}

export async function undoMovement(movementId: string) {
  const { auth, db } = getFirebaseServices();
  const user = auth.currentUser;
  if (!user || (await loadAccessProfile(user)).role !== 'admin') {
    throw new Error('Somente administradores podem reverter movimentações.');
  }
  if (!movementId || movementId.includes('/')) throw new Error('Movimentação inválida.');

  const originalRef = doc(db, 'stockMovements', movementId);
  const originalBeforeTransaction = await getDoc(originalRef);
  if (!originalBeforeTransaction.exists()) throw new Error('Movimentação não encontrada.');
  const initialData = originalBeforeTransaction.data();
  if (typeof initialData.itemId !== 'string' || !initialData.itemId ||
      typeof initialData.itemCode !== 'string' || !initialData.itemCode) {
    throw new Error('O histórico desta movimentação está incompleto.');
  }
  const itemId = initialData.itemId;
  const itemCode = initialData.itemCode;
  const itemRef = doc(db, 'items', itemId);
  const codeRef = doc(db, 'itemCodes', await hashId(normalize(itemCode)));
  const reversalRef = doc(db, 'stockMovements', `reversal_${movementId}`);

  await runTransaction(db, async (transaction) => {
    const [originalSnapshot, reversalSnapshot, itemSnapshot, codeSnapshot] = await Promise.all([
      transaction.get(originalRef),
      transaction.get(reversalRef),
      transaction.get(itemRef),
      transaction.get(codeRef)
    ]);
    if (!originalSnapshot.exists()) throw new Error('Movimentação não encontrada.');
    if (reversalSnapshot.exists()) throw new Error('Esta ação já foi revertida.');

    const original = { id: originalSnapshot.id, ...originalSnapshot.data() } as StockMovement;
    if (!canUndoMovement(original)) throw new Error('Este registro não pode ser revertido.');
    const snapshot = original.itemSnapshot;
    const reversedMovement = {
      employeeId: user.uid,
      employeeNameSnapshot: user.displayName ?? user.email ?? 'Administração',
      matriculaSnapshot: 'ADMIN',
      itemId: original.itemId,
      itemNameSnapshot: original.itemNameSnapshot,
      itemCode: original.itemCode,
      quantity: original.quantity,
      quantityBefore: original.quantity,
      quantityAfter: original.quantity,
      reason: `Estorno da movimentação ${original.id}`,
      createdAt: serverTimestamp(),
      idempotencyKey: reversalRef.id,
      reversesMovementId: original.id
    };

    const inverseType = inverseMovementType(original.movementType);
    if (inverseType) {
      if (!itemSnapshot.exists()) throw new Error('O item desta movimentação não está mais cadastrado.');
      const before = Number(itemSnapshot.get('quantity'));
      const after = before + (inverseType === 'entry' ? original.quantity : -original.quantity);
      if (!validQuantity(original.quantity) || original.quantity <= 0 || !validQuantity(after)) {
        throw new Error('O estorno resultaria em uma quantidade inválida.');
      }
      transaction.update(itemRef, {
        quantity: after,
        stockStatus: after <= 0 ? 'empty' : after <= Number(itemSnapshot.get('minimumStock')) ? 'low' : 'normal',
        updatedAt: serverTimestamp(),
        lastMovementId: reversalRef.id
      });
      transaction.set(reversalRef, {
        ...reversedMovement,
        movementType: inverseType,
        quantityBefore: before,
        quantityAfter: after
      });
      return;
    }

    if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot) ||
        snapshot.code !== original.itemCode || snapshot.name !== original.itemNameSnapshot) {
      throw new Error('Este registro não contém os dados necessários para restaurar o item.');
    }

    if (original.movementType === 'item_deleted') {
      if (itemSnapshot.exists()) throw new Error('Já existe um item com este identificador.');
      if (codeSnapshot.exists() && codeSnapshot.get('itemId') !== original.itemId) {
        throw new Error('O código deste item já está sendo usado por outro item.');
      }
      const deletionVersion = Number(snapshot.deletionVersion ?? '0');
      if (!Number.isSafeInteger(deletionVersion) || deletionVersion < 0) {
        throw new Error('A versão de exclusão do item é inválida.');
      }
      const restoredItem = { ...snapshot, deletionVersion: String(deletionVersion + 1) };
      transaction.set(itemRef, restoredItem);
      transaction.set(codeRef, {
        itemId: original.itemId,
        ...(isGeneratedItemCode(original.itemCode) ? { generated: true } : {})
      });
      transaction.set(reversalRef, {
        ...reversedMovement,
        movementType: 'item_restored',
        itemSnapshot: restoredItem
      });
      return;
    }

    if (original.movementType !== 'item_created' || !itemSnapshot.exists() ||
        !sameSnapshotValue(itemSnapshot.data(), snapshot)) {
      throw new Error('O item foi alterado depois do cadastro e não pode ser removido por este estorno.');
    }
    if (!codeSnapshot.exists() || codeSnapshot.get('itemId') !== original.itemId) {
      throw new Error('O código do item não corresponde mais ao cadastro original.');
    }
    transaction.delete(itemRef);
    if (!isGeneratedItemCode(original.itemCode)) transaction.delete(codeRef);
    transaction.set(reversalRef, {
      ...reversedMovement,
      movementType: 'item_deleted',
      itemSnapshot: snapshot
    });
  });
  invalidateItemCaches();
}

export async function saveItem(input: Record<string, unknown>) {
  const { auth, db } = getFirebaseServices();
  const user = auth.currentUser;
  if (!user) throw new Error('Entre com uma conta autorizada para cadastrar itens.');
  const employeeEmail = isEmployeeEmail(user.email);
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const requestedCode = typeof input.code === 'string' ? input.code.trim() : '';
  const isUpdate = input.isUpdate === true;
  const quantity = Number(input.quantity);
  const minimumStock = Number(input.minimumStock ?? 0);
  if (!name || name.length > 120 || (isUpdate && (!requestedCode || requestedCode.length > 64)) ||
      !validQuantity(quantity) || !validQuantity(minimumStock)) {
    throw new Error('Confira nome e quantidades do item.');
  }
  const employeeAccessSnapshot = employeeEmail
    ? await getDoc(doc(db, 'employeeAuth', user.uid))
    : undefined;
  if (employeeEmail && (!employeeAccessSnapshot?.exists() || employeeAccessSnapshot.get('active') !== true)) {
    throw new Error('Acesso de funcionário inativo ou não cadastrado.');
  }
  const employeeId = employeeEmail ? String(employeeAccessSnapshot?.get('employeeId') ?? '') : '';
  const employeeRef = employeeEmail ? doc(db, 'employees', employeeId) : undefined;
  const customFields = Array.isArray(input.customFields) ? input.customFields : [];
  if (customFields.length > 30 || customFields.some((field) => !field || typeof field !== 'object' ||
    typeof (field as { label?: unknown }).label !== 'string' || !(field as { label: string }).label.trim() ||
    typeof (field as { value?: unknown }).value !== 'string' || !(field as { value: string }).value.trim())) {
    throw new Error('Cada informação adicional precisa de nome e valor (limite de 30 campos).');
  }
  const imageUrls = Array.isArray(input.imageUrls)
    ? input.imageUrls.map((image) => {
      if (typeof image !== 'string' ||
          (!image.startsWith('data:image/') && (!image.startsWith('https://') || image.length > 4096))) {
        throw new Error('Uma das imagens do item está em formato inválido.');
      }
      return image;
    })
    : typeof input.imageUrl === 'string' && input.imageUrl.startsWith('data:image/')
      ? [input.imageUrl]
      : [];
  const imageObjectKeys = Array.isArray(input.imageObjectKeys)
    ? input.imageObjectKeys.map((key) => {
      if (typeof key !== 'string' || (key !== '' && !/^items\/[A-Za-z0-9_-]{1,128}\/[0-9a-f-]{36}\.webp$/i.test(key))) {
        throw new Error('A referência de armazenamento de uma imagem está inválida.');
      }
      return key;
    })
    : imageUrls.map(() => '');
  if (imageObjectKeys.length !== imageUrls.length || imageUrls.length > 6 ||
      imageUrls.reduce((total, image) => total + (image.startsWith('data:image/') ? image.length : 0), 0) > 450 * 1024) {
    throw new Error('Cada item pode ter até 6 imagens, respeitando o limite total de armazenamento.');
  }
  const description = String(input.description ?? '').slice(0, 2000);
  const category = String(input.category ?? '').slice(0, 80);
  const unit = String(input.unit ?? 'UN').slice(0, 20);
  const rackNumber = String(input.rackNumber ?? '').slice(0, 20);
  const shelfNumber = String(input.shelfNumber ?? '').slice(0, 20);
  const locationNote = String(input.locationNote ?? '').slice(0, 100);
  const normalizedCustomFields = customFields.map((field: { id?: string; label: string; value: string }) => ({
    id: typeof field.id === 'string' ? field.id : crypto.randomUUID(),
    label: field.label.trim(),
    value: field.value.trim()
  }));
  const itemId = typeof input.itemId === 'string' && input.itemId ? input.itemId : crypto.randomUUID();
  const itemRef = doc(db, 'items', itemId);
  const creationEventRef = doc(db, 'stockMovements', `item_created_${itemId}`);
  const sequenceRef = doc(db, 'itemSequences', 'itemCode');
  const initialMovementId = `initial_${itemId}`;
  const initialMovementRef = doc(db, 'stockMovements', initialMovementId);
  const prior = await getDoc(itemRef);
  const oldCodeRef = prior.exists() ? doc(db, 'itemCodes', await hashId(normalize(String(prior.get('code'))))) : undefined;
  if (!isUpdate) {
    await runTransaction(db, async (transaction) => {
      const sequenceSnapshot = await transaction.get(sequenceRef);
      if (!sequenceSnapshot.exists()) transaction.set(sequenceRef, { lastNumber: 0 });
    });
  }
  await runTransaction(db, async (transaction) => {
    const [itemSnapshot, employeeSnapshot, sequenceSnapshot] = await Promise.all([
      transaction.get(itemRef),
      employeeRef ? transaction.get(employeeRef) : Promise.resolve(undefined),
      isUpdate ? Promise.resolve(undefined) : transaction.get(sequenceRef)
    ]);
    const employee = employeeSnapshot?.data();
    if (employeeEmail && (!employee || employee.authUid !== user.uid || employee.active !== true)) {
      throw new Error('Funcionário inativo.');
    }
    if (isUpdate && !itemSnapshot.exists()) throw new Error('Item não encontrado.');
    if (!isUpdate && itemSnapshot.exists()) throw new Error('Já existe um item com esse identificador.');
    if (itemSnapshot.exists() && Number(itemSnapshot.get('quantity')) !== quantity) {
      throw new Error('Altere o saldo por uma movimentação de estoque.');
    }
    let code = requestedCode;
    let codeRef = doc(db, 'itemCodes', await hashId(normalize(code)));
    let allocatedNumber: number | undefined;
    if (isUpdate) {
      const codeSnapshot = await transaction.get(codeRef);
      if (codeSnapshot.exists() && codeSnapshot.get('itemId') !== itemId) {
        throw new Error('Já existe um item com esse código.');
      }
    } else {
      if (!sequenceSnapshot?.exists()) throw new Error('Não foi possível reservar o próximo código do item.');
      let nextNumber = Number(sequenceSnapshot.get('lastNumber')) + 1;
      let attempts = 0;
      while (attempts < 450) {
        code = generatedItemCode(nextNumber);
        codeRef = doc(db, 'itemCodes', await hashId(normalize(code)));
        const codeSnapshot = await transaction.get(codeRef);
        if (!codeSnapshot.exists()) break;
        nextNumber++;
        attempts++;
      }
      if (attempts === 450) throw new Error('Não foi possível encontrar um código sequencial disponível.');
      allocatedNumber = nextNumber;
    }
    const oldCodeSnapshot = oldCodeRef && oldCodeRef.path !== codeRef.path
      ? await transaction.get(oldCodeRef)
      : undefined;
    if (allocatedNumber !== undefined) transaction.update(sequenceRef, { lastNumber: allocatedNumber });
    const payload = {
      name, code, description, category,
      itemType: ['piece', 'component', 'tool', 'machine'].includes(String(input.itemType)) ? input.itemType : 'piece',
      trackingMode: input.trackingMode === 'asset' ? 'asset' : 'quantity', unit,
      quantity, minimumStock, stockStatus: quantity <= 0 ? 'empty' : quantity <= minimumStock ? 'low' : 'normal',
      rackNumber, shelfNumber, locationNote, imageUrl: '',
      imageUrls, imageObjectKeys, imageObjectKey: '', customFields: normalizedCustomFields,
      active: input.active !== false,
      searchText: getItemSearchText({
        name, code, description, category, unit, rackNumber, shelfNumber, locationNote,
        customFields: normalizedCustomFields
      }),
      searchTokens: makeSearchTokens([
        name, code, description, category, unit, rackNumber, shelfNumber, locationNote,
        ...normalizedCustomFields.flatMap((field) => [field.label, field.value])
      ]),
      codeKey: codeRef.id,
      updatedAt: serverTimestamp()
    };
    const hasInitialStock = employeeEmail && !itemSnapshot.exists() && quantity > 0;
    const itemDocument = {
      ...payload,
      ...(itemSnapshot.exists() ? {} : { createdAt: serverTimestamp() }),
      ...(employeeEmail && !itemSnapshot.exists() ? { createdByUid: user.uid } : {}),
      ...(hasInitialStock ? { lastMovementId: initialMovementId } : {})
    };
    if (!itemSnapshot.exists()) {
      transaction.set(creationEventRef, {
        itemId,
        itemNameSnapshot: name,
        itemCode: code,
        employeeId: employeeEmail ? employeeId : user.uid,
        employeeNameSnapshot: employeeEmail ? String(employee?.name ?? '') : user.displayName ?? user.email ?? 'Administração',
        matriculaSnapshot: employeeEmail ? String(employee?.matricula ?? '') : 'ADMIN',
        movementType: 'item_created',
        quantity,
        quantityBefore: quantity,
        quantityAfter: quantity,
        unitSnapshot: String(input.unit ?? 'UN').slice(0, 20),
        reason: 'Item cadastrado',
        createdAt: serverTimestamp(),
        idempotencyKey: creationEventRef.id,
        itemSnapshot: itemDocument
      });
    }
    transaction.set(itemRef, itemDocument, { merge: true });
    transaction.set(codeRef, { itemId, ...(isGeneratedItemCode(code) ? { generated: true } : {}) });
    if (!itemSnapshot.exists() && quantity > 0) {
      transaction.set(initialMovementRef, {
        itemId, itemNameSnapshot: name, itemCode: code,
        employeeId: employeeEmail ? employeeId : user.uid,
        employeeNameSnapshot: employeeEmail ? String(employee?.name ?? '') : user.displayName ?? user.email ?? 'Administração',
        matriculaSnapshot: employeeEmail ? String(employee?.matricula ?? '') : 'ADMIN',
        movementType: 'entry', quantity, quantityBefore: 0, quantityAfter: quantity,
        reason: 'Saldo inicial do cadastro', createdAt: serverTimestamp(), idempotencyKey: initialMovementId
      });
    }
    if (oldCodeSnapshot?.exists() && oldCodeRef && oldCodeSnapshot.get('itemId') === itemId &&
        !isGeneratedItemCode(String(itemSnapshot.get('code')))) transaction.delete(oldCodeRef);
  });
  invalidateItemCaches();
  return { data: { itemId } };
}

export async function saveEmployee(input: Record<string, unknown>) {
  const { auth, db } = getFirebaseServices();
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const matricula = typeof input.matricula === 'string' ? input.matricula.trim() : '';
  const active = input.active !== false;
  if (!name || name.length > 120 || !/^[a-zA-Z0-9._-]{2,32}$/.test(matricula)) throw new Error('Confira nome e matrícula.');
  const accessStart = typeof input.accessStart === 'string' ? input.accessStart : '';
  const accessEnd = typeof input.accessEnd === 'string' ? input.accessEnd : '';
  if ((accessStart && !/^([01]\d|2[0-3]):[0-5]\d$/.test(accessStart)) ||
      (accessEnd && !/^([01]\d|2[0-3]):[0-5]\d$/.test(accessEnd))) {
    throw new Error('Informe horários de acesso válidos.');
  }
  if (accessStart && accessEnd && accessStart > accessEnd) {
    throw new Error('O horário inicial não pode ser depois do horário final.');
  }
  const employeeId = typeof input.employeeId === 'string' && input.employeeId ? input.employeeId : doc(collection(db, 'employees')).id;
  const employeeRef = doc(db, 'employees', employeeId);
  const lookupRef = doc(db, 'employeeLookup', normalize(matricula));
  const prior = await getDoc(employeeRef);
  const priorData = prior.data();
  const oldLookupRef = priorData?.matricula ? doc(db, 'employeeLookup', normalize(String(priorData.matricula))) : undefined;
  let authUid = typeof priorData?.authUid === 'string' ? priorData.authUid : '';
  let loginEmail = typeof priorData?.loginEmail === 'string' ? priorData.loginEmail : '';
  let createdUser: User | null = null;
  const creatorAuth = getEmployeeAccountAuth();

  if (authUid && loginEmail.endsWith(employeeEmailDomain) && loginEmail !== employeeLoginEmail(matricula)) {
    throw new Error('A matrícula não pode ser alterada depois de criar o acesso. Desative este cadastro e crie outro para trocar a matrícula.');
  }
  if (!authUid || !loginEmail.endsWith(employeeEmailDomain)) {
    const password = typeof input.password === 'string' ? input.password : '';
    if (password.length < 6) throw new Error('Defina uma senha inicial com pelo menos 6 caracteres para o mantenedor.');
    const existingLookup = await getDoc(lookupRef);
    if (existingLookup.exists() && existingLookup.get('employeeId') !== employeeId) throw new Error('Essa matrícula já está cadastrada.');
    const credential = await createUserWithEmailAndPassword(creatorAuth, employeeLoginEmail(matricula), password);
    createdUser = credential.user;
    authUid = credential.user.uid;
    loginEmail = credential.user.email ?? employeeLoginEmail(matricula);
  }

  try {
    await runTransaction(db, async (transaction) => {
      const [employeeSnapshot, lookupSnapshot, oldLookupSnapshot] = await Promise.all([
        transaction.get(employeeRef),
        transaction.get(lookupRef),
        oldLookupRef && oldLookupRef.path !== lookupRef.path ? transaction.get(oldLookupRef) : Promise.resolve(undefined)
      ]);
      if (lookupSnapshot.exists() && lookupSnapshot.get('employeeId') !== employeeId) throw new Error('Essa matrícula já está cadastrada.');
      if (typeof input.employeeId === 'string' && !employeeSnapshot.exists()) throw new Error('Funcionário não encontrado.');
      const employeeData = {
        name, matricula, matriculaNormalized: normalize(matricula), active,
        canAdd: input.canAdd === true, canWithdraw: input.canWithdraw === true,
        ...(accessStart ? { accessStart } : {}),
        ...(accessEnd ? { accessEnd } : {}),
        authUid, loginEmail,
        createdAt: employeeSnapshot.exists() ? employeeSnapshot.get('createdAt') : serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      transaction.set(employeeRef, employeeData);
      transaction.set(doc(db, 'employeeAuth', authUid), { employeeId, active });
      if (priorData?.authUid && priorData.authUid !== authUid) {
        transaction.set(doc(db, 'employeeAuth', String(priorData.authUid)), { employeeId, active: false });
      }
      transaction.set(lookupRef, { employeeId, loginEmail });
      if (oldLookupSnapshot?.exists() && oldLookupRef && oldLookupRef.path !== lookupRef.path) transaction.delete(oldLookupRef);
    });
  } catch (error) {
    if (createdUser) {
      try {
        await deleteUser(createdUser);
      } catch (cleanupError) {
        throw new AggregateError([error, cleanupError], 'Não foi possível salvar o mantenedor nem remover a conta Auth criada.');
      }
    }
    throw error;
  } finally {
    if (creatorAuth.currentUser) await signOut(creatorAuth);
  }
  return { data: { employeeId } };
}

export async function deleteEmployee(employeeId: string) {
  const { auth, db } = getFirebaseServices();
  const user = auth.currentUser;
  if (!user || (await loadAccessProfile(user)).role !== 'admin') {
    throw new Error('Somente administradores podem excluir funcionários.');
  }

  const employeeRef = doc(db, 'employees', employeeId);
  const employeeSnapshot = await getDoc(employeeRef);
  if (!employeeSnapshot.exists()) throw new Error('Funcionário não encontrado.');
  const employee = employeeSnapshot.data();
  const authUid = typeof employee.authUid === 'string' ? employee.authUid : '';
  const matricula = typeof employee.matricula === 'string' ? employee.matricula : '';

  if (authUid) {
    const response = await fetch('/api/employees/delete', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${await user.getIdToken()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ employeeId })
    });
    const result = await response.json() as { error?: string };
    if (!response.ok) throw new Error(result.error ?? 'Não foi possível excluir o acesso do funcionário.');
  }

  await Promise.all([
    deleteQueryDocuments(query(collection(db, 'stockMovements'), where('employeeId', '==', employeeId))),
    deleteQueryDocuments(query(collection(db, 'loginLogs'), where('employeeId', '==', employeeId))),
    deleteQueryDocuments(query(collection(db, 'employeeAuth'), where('employeeId', '==', employeeId))),
    deleteQueryDocuments(query(collection(db, 'employeeLookup'), where('employeeId', '==', employeeId)))
  ]);

  const batch = writeBatch(db);
  batch.delete(employeeRef);
  if (authUid) batch.delete(doc(db, 'employeeAuth', authUid));
  if (matricula) batch.delete(doc(db, 'employeeLookup', normalize(matricula)));
  await batch.commit();
}

async function decodeImage(file: Blob) {
  try {
    const bitmap = await createImageBitmap(file);
    return {
      source: bitmap as CanvasImageSource,
      width: bitmap.width,
      height: bitmap.height,
      close: () => bitmap.close()
    };
  } catch {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.decoding = 'async';
    image.src = objectUrl;
    try {
      await image.decode();
      return {
        source: image as CanvasImageSource,
        width: image.naturalWidth,
        height: image.naturalHeight,
        close: () => URL.revokeObjectURL(objectUrl)
      };
    } catch {
      URL.revokeObjectURL(objectUrl);
      throw new Error('Este navegador não conseguiu abrir a imagem. Tente selecionar uma foto JPG ou PNG.');
    }
  }
}

export async function uploadOptimizedImage(file: Blob, itemId: string) {
  const bitmap = await decodeImage(file);
  try {
    let scale = Math.min(1, 1000 / Math.max(bitmap.width, bitmap.height));
    let optimized: Blob | null = null;
    for (let attempt = 0; attempt < 12; attempt++) {
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Não foi possível preparar a imagem.');
      context.drawImage(bitmap.source, 0, 0, canvas.width, canvas.height);
      const quality = attempt < 4 ? 0.72 - attempt * 0.1 : 0.4;
      optimized = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Falha ao comprimir a imagem.')), 'image/webp', quality));
      if (optimized.size <= 250 * 1024) break;
      if (attempt >= 3) scale *= 0.8;
    }
    if (!optimized || optimized.size > 250 * 1024) {
      throw new Error('Não foi possível reduzir a imagem para o tamanho permitido.');
    }
    if (optimized.type !== 'image/webp') {
      throw new Error('Este navegador não oferece suporte à compressão WebP. Atualize o navegador e tente novamente.');
    }
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Falha ao ler a imagem.'));
      reader.onerror = () => reject(new Error('Falha ao ler a imagem.'));
      reader.readAsDataURL(optimized);
    });
    const { auth } = getFirebaseServices();
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error('Entre no sistema novamente para enviar imagens.');
    let idToken = await currentUser.getIdToken();
    const uploadId = crypto.randomUUID();
    let refreshedToken = false;
    let attempt = 0;
    while (attempt < 3) {
      let response: Response;
      try {
        response = await fetch('/api/images/upload', {
          method: 'POST',
          headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ itemId, uploadId, image: dataUrl })
        });
      } catch {
        if (attempt === 2) throw new Error('Falha de conexão ao enviar a imagem. Verifique a internet e tente novamente.');
        await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
        attempt++;
        continue;
      }

      if (response.status === 401 && !refreshedToken) {
        idToken = await currentUser.getIdToken(true);
        refreshedToken = true;
        continue;
      }
      const result = await response.json().catch(() => ({})) as {
        imageUrl?: unknown;
        imageObjectKey?: unknown;
        error?: string;
      };
      if (response.ok) {
        if (typeof result.imageUrl !== 'string' || typeof result.imageObjectKey !== 'string') {
          throw new Error('O servidor não retornou uma referência válida para a imagem.');
        }
        return { imageUrl: result.imageUrl, imageObjectKey: result.imageObjectKey };
      }
      if (response.status < 500 || attempt === 2) {
        throw new Error(result.error ?? `Falha ao enviar imagem (HTTP ${response.status}).`);
      }
      await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
      attempt++;
    }
    throw new Error('Não foi possível enviar a imagem após novas tentativas.');
  } finally {
    bitmap.close();
  }
}

export async function uploadLegacyImage(dataUrl: string, itemId: string) {
  const response = await fetch(dataUrl);
  if (!response.ok) throw new Error('Não foi possível ler uma imagem antiga do item.');
  const image = await response.blob();
  if (!image.type.startsWith('image/')) throw new Error('Uma imagem antiga está em formato inválido.');
  return uploadOptimizedImage(image, itemId);
}

export async function deleteStoredImages(objectKeys: string[]) {
  if (!objectKeys.length) return;
  const { auth } = getFirebaseServices();
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Entre no sistema novamente para remover imagens.');
  const idToken = await currentUser.getIdToken();
  const response = await fetch('/api/images/delete', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ objectKeys })
  });
  const result = await response.json() as { error?: string };
  if (!response.ok) throw new Error(result.error ?? 'Não foi possível remover imagens do R2.');
}

export async function deleteItem(itemId: string) {
  const { auth, db } = getFirebaseServices();
  const user = auth.currentUser;
  if (!user) throw new Error('Entre no sistema para excluir itens.');
  const itemRef = doc(db, 'items', itemId);
  const employeeEmail = isEmployeeEmail(user.email);
  const employeeAccess = employeeEmail ? await getDoc(doc(db, 'employeeAuth', user.uid)) : undefined;
  if (employeeEmail && (!employeeAccess?.exists() || employeeAccess.get('active') !== true)) {
    throw new Error('Acesso de funcionário inativo ou não cadastrado.');
  }
  const employeeId = employeeEmail ? String(employeeAccess?.get('employeeId') ?? '') : '';
  const employeeRef = employeeEmail ? doc(db, 'employees', employeeId) : undefined;
  await runTransaction(db, async (transaction) => {
    const [currentItem, employeeSnapshot] = await Promise.all([
      transaction.get(itemRef),
      employeeRef ? transaction.get(employeeRef) : Promise.resolve(undefined)
    ]);
    if (!currentItem.exists()) throw new Error('Item não encontrado.');
    const rawDeletionVersion = currentItem.get('deletionVersion');
    const deletionVersion = rawDeletionVersion === undefined ? '0' : String(rawDeletionVersion);
    if (!/^\d+$/.test(deletionVersion)) throw new Error('A versão de exclusão do item é inválida.');
    const deletionEventRef = doc(db, 'stockMovements', createItemDeletionEventId(
      itemId,
      deletionVersion
    ));
    const employee = employeeSnapshot?.data();
    if (employeeEmail && (!employee || employee.authUid !== user.uid || employee.active !== true)) {
      throw new Error('Funcionário inativo.');
    }
    const codeRef = doc(db, 'itemCodes', await hashId(normalize(String(currentItem.get('code')))));
    const codeSnapshot = await transaction.get(codeRef);
    transaction.set(deletionEventRef, {
      itemId,
      itemNameSnapshot: String(currentItem.get('name')),
      itemCode: String(currentItem.get('code')),
      employeeId: employeeEmail ? employeeId : user.uid,
      employeeNameSnapshot: employeeEmail ? String(employee?.name ?? '') : user.displayName ?? user.email ?? 'Administração',
      matriculaSnapshot: employeeEmail ? String(employee?.matricula ?? '') : 'ADMIN',
      movementType: 'item_deleted',
      quantity: Number(currentItem.get('quantity')),
      quantityBefore: Number(currentItem.get('quantity')),
      quantityAfter: Number(currentItem.get('quantity')),
      unitSnapshot: String(currentItem.get('unit') ?? 'UN'),
      reason: 'Item excluído',
      createdAt: serverTimestamp(),
      idempotencyKey: deletionEventRef.id,
      itemSnapshot: currentItem.data()
    });
    if (codeSnapshot.exists() && codeSnapshot.get('itemId') === itemId &&
        !isGeneratedItemCode(String(currentItem.get('code')))) transaction.delete(codeRef);
    transaction.delete(itemRef);
  });
  await Promise.all([
    deleteQueryDocuments(query(collection(db, 'stockMovements'), where('itemId', '==', itemId))),
    deleteQueryDocuments(query(collection(db, 'itemCodes'), where('itemId', '==', itemId)))
  ]);
  invalidateItemCaches();
}

export async function passwordReset(email: string) {
  const { auth } = getFirebaseServices();
  return sendPasswordResetEmail(auth, email);
}

export async function signOutUser() {
  const { auth } = getFirebaseServices();
  return signOut(auth);
}
