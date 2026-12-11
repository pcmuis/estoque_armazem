export type WarehouseSearchColumn = { nome: string; valor: string };

export type WarehouseSearchableItem = {
  codigo: string;
  colunas: WarehouseSearchColumn[];
  quantidadeAtual: number | null;
  estoqueMinimo?: number | null;
};

export type WarehouseSearchMatch<T extends WarehouseSearchableItem> = {
  item: T;
  encontradoEm: string[];
  codigoExato: boolean;
};

export type WarehouseSearchMatches<T extends WarehouseSearchableItem> = {
  correspondencias: WarehouseSearchMatch<T>[];
  totalEncontrados: number;
  termosUsados: string[];
  termosNaoEncontrados: string[];
  sugestoes: string[];
  avisos: string[];
};

type FieldRole =
  | 'codigo'
  | 'nome'
  | 'descricao'
  | 'categoria'
  | 'especificacoes'
  | 'estante'
  | 'prateleira'
  | 'unidade'
  | 'quantidade'
  | 'local';

type SearchField = {
  header: string;
  role: FieldRole;
  tokens: Set<string>;
  phrase: string;
};

type Requirement = {
  term: string;
  role?: FieldRole;
  kind: 'text' | 'measure' | 'situation';
};

type SynonymReplacements = {
  pattern: RegExp | null;
  values: Map<string, string>;
  words: Map<string, string>;
};

const ignoredWords = new Set([
  'a', 'o', 'as', 'os', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas',
  'e', 'ou', 'com', 'para', 'pra', 'qual', 'quais', 'quanto', 'quantos', 'tem', 'ha', 'existe'
]);

const builtInSynonyms = new Map([
  ['paraf', 'parafuso'],
  ['sext', 'sextavado'],
  ['galv', 'galvanizado'],
  ['rolam', 'rolamento'],
  ['mot', 'motor'],
  ['acionac', 'acionamento']
]);

const qualifierAliases = new Map<string, FieldRole>([
  ['estante', 'estante'],
  ['prateleira', 'prateleira'],
  ['categoria', 'categoria'],
  ['unidade', 'unidade'],
  ['quantidade', 'quantidade'],
  ['qtd', 'quantidade'],
  ['qtde', 'quantidade'],
  ['nome', 'nome'],
  ['descricao', 'descricao'],
  ['especificacao', 'especificacoes'],
  ['especificacoes', 'especificacoes'],
  ['especificacoe', 'especificacoes'],
  ['local', 'local'],
  ['localizacao', 'local']
]);

const statusWords = new Set(['zerado', 'negativo', 'baixo']);

function normalizeText(value: string) {
  return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
}

function normalizedHeader(value: string) {
  return normalizeText(value).replace(/[^a-z0-9]/g, '');
}

function getFieldRole(header: string): FieldRole | null {
  const normalized = normalizedHeader(header);
  if (['codigo', 'cod', 'codigodoitem', 'codigodapeca'].includes(normalized)) return 'codigo';
  if (['nome', 'nomedoitem', 'nomedapeca', 'item', 'material', 'peca'].includes(normalized)) return 'nome';
  if (normalized === 'descricao' || normalized.startsWith('descricao')) return 'descricao';
  if (normalized === 'categoria' || normalized.startsWith('categoria')) return 'categoria';
  if (normalized === 'especificacoes' || normalized.startsWith('especificacao')) return 'especificacoes';
  if (normalized === 'estante' || normalized.startsWith('estante')) return 'estante';
  if (normalized === 'prateleira' || normalized.startsWith('prateleira')) return 'prateleira';
  if (['unidade', 'unit'].includes(normalized)) return 'unidade';
  if (['quantidade', 'qtd', 'qtde'].includes(normalized)) return 'quantidade';
  if (normalized === 'local' || normalized.includes('localizacao')) return 'local';
  return null;
}

function synonymReplacements(rows: string[][]) {
  const [header = [], ...data] = rows;
  const normalized = header.map(normalizedHeader);
  const fromIndex = normalized.indexOf('digitado');
  const toIndex = normalized.indexOf('useestetermo');
  if (fromIndex < 0 || toIndex < 0) {
    return { pattern: null, values: new Map(), words: new Map() };
  }
  const entries = data
    .map((row) => ({
      from: normalizeText(row[fromIndex] ?? ''),
      to: normalizeText(row[toIndex] ?? '')
    }))
    .filter(({ from, to }) => from && to)
    .sort((left, right) => right.from.length - left.from.length);
  const values = new Map(entries.map(({ from, to }) => [from, to]));
  const phraseEntries = entries.filter(({ from }) => /[^a-z0-9]/.test(from));
  const wordEntries = entries.filter(({ from }) => /^[a-z0-9]+$/.test(from));
  const alternatives = [...new Set(phraseEntries.map(({ from }) => from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))];
  return {
    pattern: alternatives.length
      ? new RegExp(`(^|[^a-z0-9])(${alternatives.join('|')})(?=$|[^a-z0-9])`, 'g')
      : null,
    values: new Map(phraseEntries.map(({ from, to }) => [from, to])),
    words: new Map(wordEntries.map(({ from, to }) => [from, to]))
  };
}

function applySynonymReplacements(value: string, replacements: SynonymReplacements) {
  const normalized = normalizeText(value);
  if (!replacements.pattern) return normalized;
  return normalized.replace(replacements.pattern, (_match, prefix: string, from: string) =>
    `${prefix}${replacements.values.get(from) ?? from}`);
}

function singularizeToken(token: string) {
  return token.length > 3 && token.endsWith('s') ? token.slice(0, -1) : token;
}

function canonicalizeToken(token: string, replacements: SynonymReplacements, resolving = new Set<string>()): string[] {
  if (/^\d+$/.test(token)) {
    return [token.replace(/^0+(?=\d)/, '')];
  }
  const singular = singularizeToken(token);
  const customSynonym = replacements.words.get(singular);
  if (customSynonym && !resolving.has(singular)) {
    const nextResolving = new Set(resolving).add(singular);
    return (customSynonym.match(/[a-z0-9]+/g) ?? [])
      .flatMap((target) => canonicalizeToken(target, replacements, nextResolving));
  }
  const builtIn = builtInSynonyms.get(singular);
  return [builtIn ?? singular];
}

function tokenizeField(value: string, replacements: SynonymReplacements) {
  const normalized = applySynonymReplacements(value, replacements);
  const rawTokens = normalized.match(/[a-z0-9]+/g) ?? [];
  const tokens = new Set<string>();

  for (const rawToken of rawTokens) {
    for (const token of canonicalizeToken(rawToken, replacements)) tokens.add(token);
    if (/[a-z]/.test(rawToken) && /\d/.test(rawToken)) {
      for (const part of rawToken.match(/[a-z]+|\d+/g) ?? []) {
        for (const token of canonicalizeToken(part, replacements)) tokens.add(token);
      }
    }
  }

  for (let index = 0; index < rawTokens.length - 1; index++) {
    const first = rawTokens[index];
    const second = rawTokens[index + 1];
    if ((/^\d+$/.test(first) && /^[a-z]+$/.test(second)) ||
        (/^[a-z]+$/.test(first) && /^\d+$/.test(second))) {
      for (const token of canonicalizeToken(`${first}${second}`, replacements)) tokens.add(token);
    }
  }
  return tokens;
}

function normalizeMeasure(value: string) {
  return normalizeText(value).replace(/\s*([/x])\s*/g, '$1').replace(/\s+/g, ' ');
}

function isMeasurePresent(value: string, measure: string) {
  const normalized = normalizeMeasure(value);
  const index = normalized.indexOf(measure);
  if (index < 0) return false;
  const before = normalized[index - 1] ?? '';
  const after = normalized[index + measure.length] ?? '';
  return (!/[a-z0-9]/.test(before) || before === 'x') &&
    (!/[a-z0-9]/.test(after) || after === 'x');
}

function queryTokens(value: string, replacements: SynonymReplacements) {
  const normalized = applySynonymReplacements(value, replacements);
  const measures = [...normalized.matchAll(/\d+\s*\/\s*\d+(?:\s*x\s*\d+(?:\s*\/\s*\d+)?)?|\d+\s*x\s*\d+(?:\s*x\s*\d+)*/g)]
    .map((match) => normalizeMeasure(match[0]));
  let withoutMeasures = normalized;
  for (const match of [...normalized.matchAll(/\d+\s*\/\s*\d+(?:\s*x\s*\d+(?:\s*\/\s*\d+)?)?|\d+\s*x\s*\d+(?:\s*x\s*\d+)*/g)].reverse()) {
    const start = match.index ?? 0;
    withoutMeasures = `${withoutMeasures.slice(0, start)} ${withoutMeasures.slice(start + match[0].length)}`;
  }
  const compactCode = withoutMeasures.trim();
  if (/^[a-z]{2,}[-_]?\d+$/.test(compactCode)) {
    const code = compactCode.replace(/[-_]/g, '');
    return { tokens: [code], measures, codeTerms: [code] };
  }

  const codeTerms = new Set<string>();
  const codeValues = new Set<string>();
  withoutMeasures = withoutMeasures.replace(/\b[a-z]{2,}[-_]\d+\b/g, (code) => {
    const normalizedCode = code.replace(/[-_]/g, '');
    codeTerms.add(normalizedCode);
    codeValues.add(normalizedCode);
    return ` ${normalizedCode} `;
  });
  const rawTokens = withoutMeasures.match(/[a-z0-9]+/g) ?? [];
  const tokens: string[] = [];
  for (let index = 0; index < rawTokens.length; index++) {
    const current = rawTokens[index];
    const next = rawTokens[index + 1];
    if (codeValues.has(current)) {
      tokens.push(current);
    } else if (/^\d+$/.test(current) && next && /^[a-z]+$/.test(next)) {
      tokens.push(...canonicalizeToken(`${current}${next}`, replacements));
      index++;
    } else {
      tokens.push(...canonicalizeToken(current, replacements));
    }
  }
  return {
    tokens: tokens.filter((token) => token && !ignoredWords.has(token)),
    measures,
    codeTerms: [...codeTerms]
  };
}

function termMatchesToken(term: string, token: string) {
  if (term === token) return true;
  return /[a-z]/.test(term) && term.length >= 4 && token.startsWith(term);
}

function levenshteinDistanceOne(left: string, right: string) {
  if (left === right || Math.abs(left.length - right.length) > 1) return false;
  let leftIndex = 0;
  let rightIndex = 0;
  let edits = 0;
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] === right[rightIndex]) {
      leftIndex++;
      rightIndex++;
      continue;
    }
    if (++edits > 1) return false;
    if (left.length > right.length) leftIndex++;
    else if (right.length > left.length) rightIndex++;
    else {
      leftIndex++;
      rightIndex++;
    }
  }
  if (leftIndex < left.length || rightIndex < right.length) edits++;
  return edits === 1;
}

function headerMinimumStockIndex(headers: string[]) {
  return headers.findIndex((header) => {
    const normalized = normalizedHeader(header);
    return ['estoqueminimo', 'quantidademinima', 'qtdminima', 'qtdeminima', 'minimoestoque']
      .some((prefix) => normalized.startsWith(prefix));
  });
}

function itemFields<T extends WarehouseSearchableItem>(
  item: T,
  replacements: SynonymReplacements
): SearchField[] {
  const fields: SearchField[] = [];
  for (const column of item.colunas) {
    const role = getFieldRole(column.nome);
    if (!role || role === 'codigo') continue;
    fields.push({
      header: column.nome,
      role,
      tokens: tokenizeField(column.valor, replacements),
      phrase: normalizeMeasure(applySynonymReplacements(column.valor, replacements))
    });
  }
  fields.push({
    header: 'Código',
    role: 'codigo',
    tokens: new Set([normalizeText(item.codigo).replace(/[^a-z0-9]/g, '')]),
    phrase: normalizeMeasure(item.codigo)
  });
  return fields;
}

function matchesRequirement(fields: SearchField[], item: WarehouseSearchableItem, requirement: Requirement, lowSupported: boolean) {
  if (requirement.kind === 'situation') {
    if (requirement.term === 'zerado') return item.quantidadeAtual === 0;
    if (requirement.term === 'negativo') return item.quantidadeAtual !== null && item.quantidadeAtual < 0;
    return lowSupported && item.quantidadeAtual !== null && item.quantidadeAtual > 0 &&
      item.estoqueMinimo !== null && item.estoqueMinimo !== undefined &&
      item.estoqueMinimo > 0 && item.quantidadeAtual <= item.estoqueMinimo;
  }
  if (requirement.kind === 'measure') {
    return fields.some((field) => (!requirement.role || field.role === requirement.role) &&
      isMeasurePresent(field.phrase, requirement.term));
  }
  return fields.some((field) => {
    if (requirement.role && field.role !== requirement.role) return false;
    if (field.role === 'codigo' && !/[a-z]/.test(requirement.term)) return false;
    return [...field.tokens].some((token) => termMatchesToken(requirement.term, token));
  });
}

export function matchWarehouseItems<T extends WarehouseSearchableItem>(
  query: string,
  items: T[],
  headers: string[],
  synonymRows: string[][] = []
): WarehouseSearchMatches<T> {
  const replacements = synonymReplacements(synonymRows);
  const { tokens, measures, codeTerms } = queryTokens(query, replacements);
  const termsUsed = [...tokens, ...measures];
  if (termsUsed.length === 0) {
    return {
      correspondencias: [],
      totalEncontrados: 0,
      termosUsados: [],
      termosNaoEncontrados: [],
      sugestoes: [],
      avisos: ['Digite o nome da peça ou da máquina.']
    };
  }

  const requirements: Requirement[] = [];
  const tokensUsedAsQualifier = new Set<number>();
  const measuresUsedAsQualifier = new Set<number>();
  tokens.forEach((token, index) => {
    const role = qualifierAliases.get(token);
    if (role && index + 1 < tokens.length && !qualifierAliases.has(tokens[index + 1]) &&
        !statusWords.has(tokens[index + 1])) {
      requirements.push({ term: tokens[index + 1], role, kind: 'text' });
      tokensUsedAsQualifier.add(index);
      tokensUsedAsQualifier.add(index + 1);
      return;
    }
    if (role && measures.length === 1 && index === tokens.length - 1) {
      requirements.push({ term: measures[0], role, kind: 'measure' });
      measuresUsedAsQualifier.add(0);
      tokensUsedAsQualifier.add(index);
      return;
    }
    if (statusWords.has(token)) {
      requirements.push({ term: token, kind: 'situation' });
    } else if (!tokensUsedAsQualifier.has(index) && !(index > 0 && tokensUsedAsQualifier.has(index - 1))) {
      requirements.push({ term: token, kind: 'text' });
    }
  });
  measures.forEach((measure, index) => {
    if (!measuresUsedAsQualifier.has(index)) requirements.push({ term: measure, kind: 'measure' });
  });

  const minimumStockIndex = headerMinimumStockIndex(headers);
  const lowSupported = minimumStockIndex >= 0;
  const itemsWithFields = items.map((item) => ({
    item,
    fields: itemFields(item, replacements)
  }));
  const avisos = termsUsed.includes('baixo') && !lowSupported
    ? ["A busca por 'baixo' não é suportada: a aba Exportacao não tem coluna de estoque mínimo."]
    : [];
  const correspondencias = itemsWithFields
    .flatMap(({ item, fields }) => {
      const itemRequirements = requirements.map((requirement) => {
        if (requirement.term === 'baixo' && !lowSupported) return false;
        return matchesRequirement(fields, item, requirement, lowSupported);
      });
      if (!itemRequirements.every(Boolean)) return [];
      const encontradoEm = new Set<string>();
      for (const requirement of requirements) {
        if (requirement.kind === 'situation') {
          encontradoEm.add('Situação');
          continue;
        }
        for (const field of fields) {
          if (requirement.role && field.role !== requirement.role) continue;
          if (requirement.kind === 'measure'
            ? isMeasurePresent(field.phrase, requirement.term)
            : field.role !== 'codigo' || /[a-z]/.test(requirement.term)
              ? [...field.tokens].some((token) => termMatchesToken(requirement.term, token))
              : false) {
            encontradoEm.add(field.header);
          }
        }
      }
      const nameFields = fields.filter((field) => field.role === 'nome');
      return [{
        item,
        encontradoEm: [...encontradoEm],
        codigoExato: codeTerms.some((code) =>
          normalizeText(item.codigo).replace(/[^a-z0-9]/g, '') === code),
        nomeCasaComTodosOsTermos: requirements.every((requirement) =>
          requirement.kind !== 'situation' &&
          matchesRequirement(nameFields, item, requirement, lowSupported))
      }];
    })
    .sort((left, right) => Number(right.codigoExato) - Number(left.codigoExato) ||
      Number(right.nomeCasaComTodosOsTermos) - Number(left.nomeCasaComTodosOsTermos) ||
      left.item.codigo.localeCompare(right.item.codigo, 'pt-BR', { numeric: true, sensitivity: 'base' }));

  const termsNaoEncontrados = requirements
    .filter((requirement) => !itemsWithFields.some(({ item, fields }) =>
      requirement.term !== 'baixo' || lowSupported
        ? matchesRequirement(fields, item, requirement, lowSupported)
        : false))
    .map(({ term }) => term);
  const suggestionWords = new Set(itemsWithFields.flatMap(({ fields }) =>
    fields.filter((field) => field.role !== 'codigo')
      .flatMap((field) => [...field.tokens])
      .filter((token) => /^[a-z]{5,}$/.test(token))
  ));
  const sugestoes = [...new Set(termsNaoEncontrados.flatMap((term) => {
    if (!/^[a-z]{5,}$/.test(term)) return [];
    return [...suggestionWords]
      .filter((candidate) => levenshteinDistanceOne(term, candidate))
      .sort((left, right) => left.localeCompare(right, 'pt-BR'));
  }))].slice(0, 3);

  return {
    correspondencias,
    totalEncontrados: correspondencias.length,
    termosUsados: [...new Set(termsUsed)],
    termosNaoEncontrados: [...new Set(termsNaoEncontrados)],
    sugestoes,
    avisos
  };
}

export function isWarehouseSearchColumn(header: string) {
  const role = getFieldRole(header);
  return role !== null;
}

export function findMinimumStockIndex(headers: string[]) {
  return headerMinimumStockIndex(headers);
}
