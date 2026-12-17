function normalizeText(value: string) {
  return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const ignoredWords = new Set([
  'a', 'o', 'as', 'os', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na',
  'nos', 'nas', 'e', 'ou', 'com', 'para', 'pra', 'qual', 'quais', 'quando', 'foi',
  'ultima', 'ultimo', 'mais', 'recente', 'usada', 'usado'
]);

const abbreviations: Record<string, string> = {
  paraf: 'parafuso',
  sext: 'sextavado',
  galv: 'galvanizado',
  rolam: 'rolamento',
  acionac: 'acionamento',
  mot: 'motor'
};

function rawTokens(value: string) {
  return normalizeText(value).split(/[^a-z0-9]+/).filter(Boolean);
}

function normalizeToken(token: string) {
  const withoutLeadingZeros = /^\d+$/.test(token) ? token.replace(/^0+(?=\d)/, '') : token;
  const singular = withoutLeadingZeros.length > 3 && withoutLeadingZeros.endsWith('s')
    ? withoutLeadingZeros.slice(0, -1)
    : withoutLeadingZeros;
  return abbreviations[singular] ?? singular;
}

function synonymReplacements(rows: string[][]) {
  const headers = rows[0] ?? [];
  const normalizeHeader = (value: string) =>
    normalizeText(value).replace(/[^a-z0-9]/g, '');
  const typedIndex = headers.findIndex((header) => normalizeHeader(header) === 'digitado');
  const canonicalIndex = headers.findIndex((header) => normalizeHeader(header) === 'useestetermo');
  if (typedIndex < 0 || canonicalIndex < 0) return [];
  return rows.slice(1).flatMap((row) => {
    const typed = rawTokens(row[typedIndex] ?? '').map(normalizeToken);
    const canonical = rawTokens(row[canonicalIndex] ?? '').map(normalizeToken);
    return typed.length && canonical.length ? [{ typed, canonical }] : [];
  }).sort((left, right) => right.typed.length - left.typed.length);
}

function applySynonyms(tokens: string[], replacements: ReturnType<typeof synonymReplacements>) {
  let expanded = tokens;
  for (const { typed, canonical } of replacements) {
    const next: string[] = [];
    for (let index = 0; index < expanded.length;) {
      const matches = typed.every((token, offset) => expanded[index + offset] === token);
      if (matches) {
        next.push(...canonical);
        index += typed.length;
      } else {
        next.push(expanded[index]);
        index++;
      }
    }
    expanded = next;
  }
  return expanded;
}

export function maintenanceTokens(value: string, synonymRows: string[][] = []) {
  const tokens = rawTokens(value).map(normalizeToken);
  return applySynonyms(tokens, synonymReplacements(synonymRows));
}

export type MaintenanceQueryMatcher = {
  terms: string[];
  termsUsed: string[];
  tokenize: (value: string) => string[];
  matches: (term: string, rowTokens: string[]) => boolean;
};

export function createMaintenanceQueryMatcher(query: string, synonymRows: string[][] = []): MaintenanceQueryMatcher {
  const replacements = synonymReplacements(synonymRows);
  const tokenize = (value: string) =>
    applySynonyms(rawTokens(value).map(normalizeToken), replacements);
  const terms = [...new Set(tokenize(query).filter((term) => !ignoredWords.has(term)))];
  const matches = (term: string, rowTokens: string[]) => {
    return rowTokens.some((token) => token === term ||
      (/[a-z]/.test(term) && term.length >= 4 && token.startsWith(term)));
  };
  return { terms, termsUsed: terms, tokenize, matches };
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
  records: MaintenanceHistoryRecord[];
  totalFound: number;
  termsUsed: string[];
  termsNotFound: string[];
  partials: MaintenanceHistoryPartial[];
  warnings: string[];
};

type IndexedRecord = {
  record: MaintenanceHistoryRecord;
  tokens: string[];
  machineTokens: string[];
  pieceTokens: string[];
};

function headerValue(headers: string[], row: string[], aliases: string[]) {
  const wanted = new Set(aliases.map((alias) => normalizeText(alias).replace(/[^a-z0-9]/g, '')));
  for (let index = 0; index < headers.length; index++) {
    const header = normalizeText(headers[index] ?? '').replace(/[^a-z0-9]/g, '');
    if (wanted.has(header)) return row[index]?.trim() ?? '';
  }
  return '';
}

function parseDateValue(value: string) {
  const clean = value.trim();
  const iso = clean.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/);
  if (iso) {
    const [, year, month, day, hour = '0', minute = '0', second = '0'] = iso;
    return Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
  }
  const brazil = clean.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (brazil) {
    const [, day, month, year, hour = '0', minute = '0', second = '0'] = brazil;
    return Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour) - 3, Number(minute), Number(second));
  }
  const timestamp = Date.parse(clean);
  return Number.isFinite(timestamp) ? timestamp : 0;
}

const requiredHeaderAliases = [
  ['Nome da maquina novo', 'Nome maquina novo', 'Maquina nova', 'Maquina'],
  ['Nome da maquina antigo', 'Nome maquina antigo', 'Maquina antiga'],
  ['Codigo da peça', 'Codigo da peca', 'Codigo', 'Codigo peca'],
  ['Nome da peça', 'Nome da peca', 'Peça', 'Peca', 'Item'],
  ['Data de utilização', 'Data de utilizacao', 'Data', 'Data uso'],
  ['Descrição da O.S', 'Descricao da O.S', 'Descricao da OS', 'Descricao', 'O.S', 'OS']
];

function emptyResult(termsUsed: string[], warnings: string[] = []): MaintenanceHistoryResult {
  return {
    records: [],
    totalFound: 0,
    termsUsed,
    termsNotFound: [],
    partials: [],
    warnings
  };
}

export function searchMaintenanceHistoryRows(
  rows: string[][],
  query: string,
  synonymRows: string[][] = []
): MaintenanceHistoryResult {
  const matcher = createMaintenanceQueryMatcher(query, synonymRows);
  if (!matcher.terms.length) {
    return emptyResult([], ['Digite o nome da peça ou da máquina']);
  }
  if (!rows.length) {
    return {
      ...emptyResult(matcher.termsUsed, ['A aba Historico está vazia.']),
      termsNotFound: matcher.terms
    };
  }

  const headers = rows[0].map((header) => header.trim());
  const missing = requiredHeaderAliases.filter((aliases) => !headers.some((header) =>
    aliases.some((alias) =>
      normalizeText(alias).replace(/[^a-z0-9]/g, '') === normalizeText(header).replace(/[^a-z0-9]/g, '')
    )
  )).map((aliases) => aliases[0]);
  if (missing.length) {
    throw new Error(`A aba Historico não contém os cabeçalhos necessários: ${missing.join(', ')}.`);
  }

  const indexedRecords: IndexedRecord[] = [];
  for (let index = 1; index < rows.length; index++) {
    const row = rows[index];
    if (!row?.some((value) => value?.trim())) continue;

    const machineNew = headerValue(headers, row, requiredHeaderAliases[0]);
    const machineOld = headerValue(headers, row, requiredHeaderAliases[1]);
    const pieceCode = headerValue(headers, row, requiredHeaderAliases[2]);
    const pieceName = headerValue(headers, row, requiredHeaderAliases[3]);
    const usedAt = headerValue(headers, row, requiredHeaderAliases[4]);
    const workOrder = headerValue(headers, row, requiredHeaderAliases[5]);
    if (!machineNew && !machineOld && !pieceCode && !pieceName && !usedAt && !workOrder) continue;

    const record: MaintenanceHistoryRecord = {
      id: `linha-${index + 1}`,
      line: index + 1,
      machineNew,
      machineOld,
      machine: machineNew || machineOld,
      pieceCode,
      pieceName,
      usedAt,
      usedAtValue: parseDateValue(usedAt),
      workOrder
    };
    indexedRecords.push({
      record,
      tokens: [...new Set([
        machineNew, machineOld, pieceCode, pieceName, usedAt, workOrder
      ].flatMap(matcher.tokenize))],
      machineTokens: [...new Set([machineNew, machineOld].flatMap(matcher.tokenize))],
      pieceTokens: [...new Set([pieceCode, pieceName].flatMap(matcher.tokenize))]
    });
  }

  const termPresence = new Map(matcher.terms.map((term) => [term, false]));
  const termScope = new Map(matcher.terms.map((term) => [term, 'any' as 'machine' | 'piece' | 'any']));
  for (const { tokens } of indexedRecords) {
    for (const term of matcher.terms) {
      if (matcher.matches(term, tokens)) termPresence.set(term, true);
    }
  }

  for (const term of matcher.terms) {
    if (indexedRecords.some(({ machineTokens }) => matcher.matches(term, machineTokens))) {
      termScope.set(term, 'machine');
    } else if (indexedRecords.some(({ pieceTokens }) => matcher.matches(term, pieceTokens))) {
      termScope.set(term, 'piece');
    }
  }

  const matchesTerm = (entry: IndexedRecord, term: string) => {
    const scope = termScope.get(term);
    if (scope === 'machine') return matcher.matches(term, entry.machineTokens);
    if (scope === 'piece') return matcher.matches(term, entry.pieceTokens);
    return matcher.matches(term, entry.tokens);
  };
  const matchingEntries = indexedRecords.filter((entry) =>
    matcher.terms.every((term) => matchesTerm(entry, term))
  );
  const compareRecent = (left: IndexedRecord, right: IndexedRecord) =>
    right.record.usedAtValue - left.record.usedAtValue ||
    left.record.line - right.record.line;
  matchingEntries.sort(compareRecent);

  const partials = matcher.terms.length > 1 && matchingEntries.length < 3
    ? indexedRecords.flatMap((entry) => {
        const missingTerms = matcher.terms.filter((term) => !matchesTerm(entry, term));
        return missingTerms.length === 1
          ? [{ record: entry.record, missingTerm: missingTerms[0] }]
          : [];
      }).sort((left, right) =>
        right.record.usedAtValue - left.record.usedAtValue ||
        left.record.line - right.record.line
      ).slice(0, 10)
    : [];

  return {
    records: matchingEntries.slice(0, 500).map(({ record }) => record),
    totalFound: matchingEntries.length,
    termsUsed: matcher.termsUsed,
    termsNotFound: matcher.terms.filter((term) => !termPresence.get(term)),
    partials,
    warnings: []
  };
}
