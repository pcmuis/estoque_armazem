import { createHash } from 'node:crypto';
import { normalize } from './almox-data.js';
import { batchReadGoogleFirestoreDocuments, queryGoogleFirestore, writeGoogleFirestoreDocument, type GoogleFirestoreDocument } from './google.js';
import { isValidR2ObjectKey } from './r2.js';

const promptVersion = 'fotos-v1';
const excludedCustomFieldLabels = /\b(preco|price|valor|cost|fornecedor|supplier|vendor|email|matricula|cpf|telefone|mantenedor|funcionario|responsavel|colaborador|usuario|comprador|data|foto|imagem|url|link)\b/;
const allowedFirestoreFields = [
  'name', 'code', 'description', 'category', 'unit', 'quantity', 'minimumStock',
  'rackNumber', 'shelfNumber', 'locationNote', 'customFields', 'imageUrls',
  'imageObjectKeys', 'searchTokens', 'stockStatus', 'active'
];

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
};

export type PhotoReference = {
  indice: number;
  chave: string;
  url: string;
  especificacoes: string | null;
  lidoEm: string | null;
};

export type SiteCandidate = {
  fonte: 'site';
  id: string;
  codigo: string;
  nome: string;
  descricao: string;
  categoria: string;
  camposPersonalizados: { rotulo: string; valor: string }[];
  estante: string;
  prateleira: string;
  localizacaoComplementar: string;
  quantidade: number;
  unidade: string;
  estoqueMinimo: number;
  situacao: 'Disponível' | 'Baixo' | 'Zerado' | 'Negativo';
  fotos: PhotoReference[];
  camposModelo: Record<string, unknown>;
  pontuacao: number;
};

function field(document: GoogleFirestoreDocument, name: string) {
  return document.fields?.[name] as FirestoreValue | undefined;
}

function stringValue(value: FirestoreValue | undefined) {
  return typeof value?.stringValue === 'string' ? value.stringValue : '';
}

function numberValue(value: FirestoreValue | undefined) {
  if (!value || (value.integerValue === undefined && value.doubleValue === undefined)) return null;
  const parsed = Number(value?.integerValue ?? value?.doubleValue);
  return Number.isFinite(parsed) ? parsed : null;
}

function stringList(value: FirestoreValue | undefined) {
  return (value?.arrayValue?.values ?? []).map((entry) => stringValue(entry));
}

function customFieldList(value: FirestoreValue | undefined) {
  return (value?.arrayValue?.values ?? []).flatMap((entry) => {
    const fields = entry.mapValue?.fields;
    const rotulo = cleanText(stringValue(fields?.label));
    const fieldValue = cleanText(stringValue(fields?.value));
    if (!rotulo || !fieldValue || excludedCustomFieldLabels.test(normalize(rotulo))) return [];
    return [{ rotulo, valor: fieldValue }];
  });
}

function cleanText(value: string) {
  return value
    .replace(/data:[^\s,]+;base64,[A-Za-z0-9+/=]+/gi, '')
    .replace(/(?:https?|ftp):\/\/\S+|mailto:\S+|www\.\S+/gi, '')
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '')
    .trim();
}

function quantitySituation(quantity: number, minimumStock: number): SiteCandidate['situacao'] {
  if (quantity < 0) return 'Negativo';
  if (quantity === 0) return 'Zerado';
  if (quantity <= minimumStock) return 'Baixo';
  return 'Disponível';
}

function scoreCandidate(terms: string[], code: string, searchText: string, situation: string) {
  let score = 0;
  for (const term of new Set(terms)) {
    if (term === 'zerado' && situation === 'Zerado') score++;
    else if (term === 'negativo' && situation === 'Negativo') score++;
    else if (searchText.includes(term)) score++;
    if (term === normalize(code)) score += 5;
  }
  return score;
}

function documentId(document: GoogleFirestoreDocument) {
  return document.name.split('/').at(-1) ?? '';
}

function firestoreString(value: string): FirestoreValue {
  return { stringValue: value };
}

function photoCacheId(key: string) {
  return createHash('sha256').update(key).digest('hex');
}

export function validateR2PhotoUrl(rawUrl: string, key: string, itemId: string) {
  if (!isValidR2ObjectKey(key) || !key.startsWith(`items/${itemId}/`)) {
    throw new Error('A chave da foto não pertence ao item.');
  }
  const baseValue = process.env.R2_PUBLIC_BASE_URL;
  if (!baseValue) throw new Error('R2_PUBLIC_BASE_URL não está configurado no Vercel.');
  const base = new URL(baseValue);
  const url = new URL(rawUrl);
  if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash) {
    throw new Error('R2_PUBLIC_BASE_URL precisa ser HTTPS e não pode conter credenciais, query ou fragmento.');
  }
  if (url.protocol !== 'https:' || url.host !== base.host ||
    url.username || url.password || url.search || url.hash) {
    throw new Error('A foto não pertence ao host HTTPS público do R2.');
  }
}

export async function findActiveSiteCandidates(
  projectId: string,
  query: string,
  terms: string[]
): Promise<{ candidates: SiteCandidate[]; totalFound: number; exactCandidates: SiteCandidate[] }> {
  const meaningfulTerms = terms.filter((term) => term !== 'zerado' && term !== 'negativo');
  const tokens = [...new Set(meaningfulTerms
    .flatMap((term) => term.split(/[^a-z0-9]+/))
    .filter((term) => term.length >= 2)
    .map((term) => term.slice(0, 20)))].slice(0, 30);
  const filters: Record<string, unknown>[] = [
    { fieldFilter: { field: { fieldPath: 'active' }, op: 'EQUAL', value: { booleanValue: true } } }
  ];

  if (tokens.length) {
    filters.push({
      fieldFilter: {
        field: { fieldPath: 'searchTokens' },
        op: 'ARRAY_CONTAINS_ANY',
        value: { arrayValue: { values: tokens.map((token) => ({ stringValue: token })) } }
      }
    });
  } else if (terms.includes('zerado')) {
    filters.push({ fieldFilter: { field: { fieldPath: 'stockStatus' }, op: 'EQUAL', value: { stringValue: 'empty' } } });
  } else if (terms.includes('negativo')) {
    filters.push({ fieldFilter: { field: { fieldPath: 'quantity' }, op: 'LESS_THAN', value: { integerValue: '0' } } });
  } else {
    return { candidates: [], totalFound: 0, exactCandidates: [] };
  }

  const documents = await queryGoogleFirestore(projectId, {
    from: [{ collectionId: 'items' }],
    where: { compositeFilter: { op: 'AND', filters } },
    select: { fields: allowedFirestoreFields.map((fieldPath) => ({ fieldPath })) },
    limit: 1000
  });
  const rawCandidates = documents.flatMap((document) => {
    const id = documentId(document);
    const codigo = cleanText(stringValue(field(document, 'code')));
    const nome = cleanText(stringValue(field(document, 'name')));
    if (!id || !codigo || !nome) return [];

    const quantidade = numberValue(field(document, 'quantity'));
    const estoqueMinimo = numberValue(field(document, 'minimumStock'));
    if (quantidade === null || estoqueMinimo === null) {
      throw new Error(`O produto ${id} tem quantidade ou estoque mínimo inválido no Firestore.`);
    }
    const situacao = quantitySituation(quantidade, estoqueMinimo);
    const descricao = cleanText(stringValue(field(document, 'description')));
    const categoria = cleanText(stringValue(field(document, 'category')));
    const unidade = cleanText(stringValue(field(document, 'unit')));
    const estante = cleanText(stringValue(field(document, 'rackNumber')));
    const prateleira = cleanText(stringValue(field(document, 'shelfNumber')));
    const localizacaoComplementar = cleanText(stringValue(field(document, 'locationNote')));
    const camposPersonalizados = customFieldList(field(document, 'customFields'));
    const imageUrls = stringList(field(document, 'imageUrls'));
    const imageObjectKeys = stringList(field(document, 'imageObjectKeys'));
    const fotos: PhotoReference[] = [];
    if (imageUrls.length === imageObjectKeys.length) {
      imageUrls.forEach((url, indice) => {
        const key = imageObjectKeys[indice];
        if (key && isValidR2ObjectKey(key) && key.startsWith(`items/${id}/`)) {
          fotos.push({ indice, chave: key, url, especificacoes: null, lidoEm: null });
        }
      });
    }

    const camposModelo = {
      nome,
      codigo,
      descricao,
      categoria,
      camposPersonalizados,
      estante,
      prateleira,
      localizacaoComplementar,
      quantidade,
      unidade,
      estoqueMinimo,
      situacao,
      numeroFotos: fotos.length
    };
    const searchText = normalize([
      nome, codigo, descricao, categoria, unidade, estante, prateleira,
      localizacaoComplementar,
      ...camposPersonalizados.flatMap(({ rotulo, valor }) => [rotulo, valor])
    ].join(' '));
    const pontuacao = scoreCandidate(terms, codigo, searchText, situacao);
    return pontuacao > 0
      ? [{ candidate: {
        fonte: 'site' as const,
        id,
        codigo,
        nome,
        descricao,
        categoria,
        camposPersonalizados,
        estante,
        prateleira,
        localizacaoComplementar,
        quantidade,
        unidade,
        estoqueMinimo,
        situacao,
        fotos,
        camposModelo,
        pontuacao
      } satisfies SiteCandidate }]
      : [];
  });

  const candidates = rawCandidates.map(({ candidate }) => candidate).sort((left, right) =>
    right.pontuacao - left.pontuacao ||
    left.codigo.localeCompare(right.codigo, 'pt-BR', { numeric: true, sensitivity: 'base' })
  );
  const normalizedQuery = normalize(query);
  return {
    candidates: candidates.slice(0, 20),
    totalFound: candidates.length,
    exactCandidates: candidates.filter((candidate) => normalize(candidate.codigo) === normalizedQuery)
  };
}

export async function attachCachedPhotoReadings(projectId: string, candidates: SiteCandidate[], model: string) {
  const references = candidates.flatMap((candidate) => candidate.fotos.map((photo) => ({
    candidate,
    photo,
    cacheId: photoCacheId(photo.chave)
  })));
  const docs = await batchReadGoogleFirestoreDocuments(
    projectId,
    references.map(({ cacheId }) => `fotoLeituras/${cacheId}`)
  );
  const byId = new Map(docs.map((document) => [documentId(document), document]));
  for (const { photo, cacheId } of references) {
    const document = byId.get(cacheId);
    if (stringValue(field(document ?? { name: '' }, 'chave')) !== photo.chave ||
        stringValue(field(document ?? { name: '' }, 'modelo')) !== model ||
        stringValue(field(document ?? { name: '' }, 'versaoPrompt')) !== promptVersion) continue;
    const specifications = cleanText(stringValue(field(document ?? { name: '' }, 'especificacoes'))).slice(0, 1000);
    const readAt = stringValue(field(document ?? { name: '' }, 'lidoEm'));
    if (specifications && Number.isFinite(Date.parse(readAt))) {
      photo.especificacoes = specifications;
      photo.lidoEm = new Date(readAt).toISOString();
    }
  }
}

export async function savePhotoReading(
  projectId: string,
  photo: PhotoReference,
  model: string,
  specifications: string,
  readAt: string
) {
  const id = photoCacheId(photo.chave);
  await writeGoogleFirestoreDocument(projectId, `fotoLeituras/${id}`, {
    chave: firestoreString(photo.chave),
    modelo: firestoreString(model),
    versaoPrompt: firestoreString(promptVersion),
    especificacoes: firestoreString(cleanText(specifications).slice(0, 1000)),
    lidoEm: firestoreString(readAt)
  }, ['chave', 'modelo', 'versaoPrompt', 'especificacoes', 'lidoEm']);
}

export async function downloadWebpPhoto(url: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5_000);
  try {
    const response = await fetch(url, { redirect: 'manual', signal: controller.signal });
    if (!response.ok || response.status >= 300) throw new Error(`O download da foto respondeu HTTP ${response.status}.`);
    const declaredLength = Number(response.headers.get('content-length'));
    if (Number.isFinite(declaredLength) && declaredLength > 1024 * 1024) {
      throw new Error('A foto excede o limite de 1 MB.');
    }
    if (!response.body) throw new Error('A resposta da foto não contém dados.');
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > 1024 * 1024) {
        await reader.cancel();
        throw new Error('A foto excede o limite de 1 MB.');
      }
      chunks.push(value);
    }
    const bytes = Buffer.concat(chunks.map((chunk) => Buffer.from(chunk)));
    if (bytes.length < 12 || bytes.toString('ascii', 0, 4) !== 'RIFF' ||
        bytes.toString('ascii', 8, 12) !== 'WEBP') {
      throw new Error('A foto não está no formato WebP.');
    }
    return bytes;
  } catch (error) {
    if (controller.signal.aborted) throw new Error('O download da foto excedeu 5 segundos.');
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

