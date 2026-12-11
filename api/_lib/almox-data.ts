export type SheetColumn = { nome: string; valor: string };
export type WarehouseItem = {
  codigo: string;
  quantidadeExportada: number | null;
  variacao: number | null;
  quantidadeAtual: number | null;
  duplicado: boolean;
  colunas: SheetColumn[];
  quantidadeInvalidaLinha: number | null;
  linhasAjustesInvalidas: number[];
};

export type WarehouseItemsResult = {
  itens: WarehouseItem[];
  avisos: string[];
  totalItens: number;
  mensagemSemResultado: string | null;
};

export function normalize(value: string) {
  return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
}

export function parseExportDate(value: string | undefined) {
  const match = value?.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (!match) return null;
  const [, dayText, monthText, yearText, hourText, minuteText, secondText] = match;
  const day = Number(dayText);
  const month = Number(monthText);
  const year = Number(yearText);
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const second = Number(secondText ?? 0);
  const localTime = Date.UTC(year, month - 1, day, hour, minute, second);
  const date = new Date(localTime);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day || hour > 23 || minute > 59 || second > 59) return null;
  return new Date(localTime + 3 * 60 * 60 * 1000);
}

export function parseSheetNumber(value: string | undefined) {
  if (!value?.trim()) return null;
  const match = value.trim().match(/^([+-]?(?:\d+(?:[.,]\d+)*|[.,]\d+))(?:\s*[a-zA-Z]+)?$/);
  if (!match) return null;
  const numericText = match[1];
  const thousandsPattern = /^[+-]?\d{1,3}(?:\.\d{3})+$/;
  const normalized = numericText.includes(',')
    ? numericText.replace(/\./g, '').replace(',', '.')
    : thousandsPattern.test(numericText)
      ? numericText.replace(/\./g, '')
      : numericText;
  const number = Number(normalized);
  return Number.isFinite(number) ? number : null;
}

export function findWarehouseHeaderIndexes(headers: string[]) {
  const normalizedHeaders = headers.map((header) => normalize(header).replace(/[^a-z0-9]/g, ''));
  return {
    codeIndex: normalizedHeaders.findIndex((header) => ['codigo', 'cod', 'codigodoitem'].includes(header)),
    quantityIndex: normalizedHeaders.findIndex((header) =>
      ['quantidade', 'qtd', 'qtde'].includes(header))
  };
}

export function warehouseHeadersError(headers: string[], missing: 'codigo' | 'quantidade' | 'ambas') {
  const found = headers.map((header) => header.trim()).filter(Boolean);
  const missingLabel = missing === 'ambas'
    ? 'as colunas obrigatórias Codigo (ou Código) e Quantidade (ou Qtd)'
    : missing === 'codigo'
      ? 'a coluna obrigatória Codigo (ou Código)'
      : 'a coluna obrigatória Quantidade (ou Qtd)';
  return `A aba Exportacao está sem ${missingLabel}. Cabeçalhos encontrados na linha 3: ${found.length ? found.join(', ') : '(nenhum)'}. Confira também se o nome da aba é exatamente Exportacao, sem acento.`;
}

function findHeader(headers: string[], choices: string[]) {
  const normalizedChoices = new Set(choices.map((choice) => normalize(choice).replace(/[^a-z0-9]/g, '')));
  return headers.findIndex((header) => normalizedChoices.has(normalize(header).replace(/[^a-z0-9]/g, '')));
}

function replaceWholeTerm(text: string, from: string, to: string) {
  const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(`(^| )${escaped}(?= |$)`, 'g'), (_match, prefix: string) => `${prefix}${to}`);
}

function searchWords(query: string, synonyms: string[][], digitIndex: number, useIndex: number) {
  let expanded = normalize(query);
  const replacements = synonyms
    .map((row) => ({ from: normalize(row[digitIndex] ?? ''), to: normalize(row[useIndex] ?? '') }))
    .filter((synonym) => synonym.from && synonym.to)
    .sort((left, right) => right.from.length - left.from.length);

  for (const synonym of replacements) {
    expanded = replaceWholeTerm(expanded, synonym.from, synonym.to);
  }

  return expanded.split(' ').filter(Boolean).map((word) => new Set([
    word,
    ...replacements.filter((synonym) => synonym.from === word).map((synonym) => synonym.to)
  ]));
}

function makeSearchText(columns: SheetColumn[]) {
  return normalize(columns
    .filter((column) => normalize(column.nome) !== 'feito por')
    .map((column) => column.valor)
    .join(' '));
}

export function parseAdjustmentDate(value: string | undefined) {
  const match = value?.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,9})?Z$/);
  if (!match) return null;
  const date = new Date(value ?? '');
  const [, year, month, day, hour, minute, second] = match.map(Number);
  if (!Number.isFinite(date.getTime()) || date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day ||
      date.getUTCHours() !== hour || date.getUTCMinutes() !== minute ||
      date.getUTCSeconds() !== second) return null;
  return date;
}

export function createWarehouseItems(
  exportRows: string[][],
  adjustmentRows: string[][],
  synonymRows: string[][],
  query: string,
  exportDate: Date | null
): WarehouseItemsResult {
  const headers = exportRows[2] ?? [];
  const { codeIndex, quantityIndex } = findWarehouseHeaderIndexes(headers);
  if (codeIndex < 0 || quantityIndex < 0) {
    throw new Error(warehouseHeadersError(headers, codeIndex < 0 && quantityIndex < 0
      ? 'ambas'
      : codeIndex < 0 ? 'codigo' : 'quantidade'));
  }

  const synonymHeaders = synonymRows[0] ?? [];
  const digitIndex = findHeader(synonymHeaders, ['Digitado']);
  const useIndex = findHeader(synonymHeaders, ['Use este termo']);
  const synonyms = digitIndex < 0 || useIndex < 0 ? [] : synonymRows.slice(1);
  const words = searchWords(query, synonyms, Math.max(0, digitIndex), Math.max(0, useIndex));

  const codeCounts = new Map<string, number>();
  const exportItems = exportRows.slice(3).flatMap((row, index) => {
    const codigo = row[codeIndex]?.trim() ?? '';
    if (!codigo) return [];
    codeCounts.set(codigo, (codeCounts.get(codigo) ?? 0) + 1);
    const columns = headers
      .map((nome, columnIndex) => ({ nome: nome.trim(), valor: row[columnIndex] ?? '' }))
      .filter((column) => column.nome);
    const quantityRow = index + 4;
    return [{
      codigo,
      quantidade: parseSheetNumber(row[quantityIndex]),
      quantityRow,
      columns
    }];
  });
  const exportCodes = new Set(exportItems.map((item) => item.codigo));
  const adjustmentsByCode = new Map<string, { total: number; invalidLines: number[]; uncertain: boolean }>();
  const warnings = new Set<string>();

  for (const [index, row] of adjustmentRows.slice(1).entries()) {
    const codigo = row[2]?.trim() ?? '';
    if (!codigo || !exportCodes.has(codigo)) continue;
    const summary = adjustmentsByCode.get(codigo) ?? { total: 0, invalidLines: [], uncertain: false };
    const lineNumber = index + 2;
    const factDate = parseAdjustmentDate(row[0]);
    if (!factDate) {
      summary.invalidLines.push(lineNumber);
      warnings.add(`Data do fato inválida na linha ${lineNumber} de Ajustes; o saldo atual do código ${codigo} é incerto.`);
      adjustmentsByCode.set(codigo, summary);
      continue;
    }
    if (!exportDate) {
      summary.uncertain = true;
      adjustmentsByCode.set(codigo, summary);
      continue;
    }
    if (factDate < exportDate) continue;
    const variation = parseSheetNumber(row[4]);
    if (variation === null) {
      summary.invalidLines.push(lineNumber);
      warnings.add(`Variação inválida na linha ${lineNumber} de Ajustes; o saldo atual do código ${codigo} é incerto.`);
      adjustmentsByCode.set(codigo, summary);
      continue;
    }
    summary.total += variation;
    adjustmentsByCode.set(codigo, summary);
  }

  const matchingItems = exportItems.filter(({ columns }) => {
    const text = makeSearchText(columns);
    return words.every((alternatives) => [...alternatives].some((word) => text.includes(word)));
  });
  const itens = matchingItems
    .map(({ codigo, quantidade, quantityRow, columns }) => {
      const adjustmentSummary = adjustmentsByCode.get(codigo) ?? { total: 0, invalidLines: [], uncertain: false };
      if (quantidade === null) {
        warnings.add(`Quantidade inválida na Exportacao, linha ${quantityRow}, código ${codigo}; item fora do cálculo.`);
      }
      if (!exportDate && adjustmentRows.length > 1) {
        warnings.add('A data de exportação está vazia ou inválida; o saldo atual não pode ser calculado.');
      }
      const quantityKnown = quantidade !== null && adjustmentSummary.invalidLines.length === 0 &&
        !adjustmentSummary.uncertain && Boolean(exportDate);
      return {
        codigo,
        quantidadeExportada: quantidade,
        variacao: quantityKnown ? Math.round(adjustmentSummary.total * 1000) / 1000 : null,
        quantidadeAtual: quantityKnown && exportDate
          ? Math.round((quantidade + adjustmentSummary.total) * 1000) / 1000
          : null,
        duplicado: (codeCounts.get(codigo) ?? 0) > 1,
        colunas: columns.filter((column) => normalize(column.nome) !== 'feito por'),
        quantidadeInvalidaLinha: quantidade === null ? quantityRow : null,
        linhasAjustesInvalidas: [...adjustmentSummary.invalidLines]
      };
    })
    .sort((left, right) => left.codigo.localeCompare(right.codigo, 'pt-BR', { numeric: true, sensitivity: 'base' }))
    .slice(0, 100);
  const totalItems = exportItems.length;
  const mensagemSemResultado = itens.length
    ? null
    : totalItems
      ? `A planilha tem ${totalItems} itens, nenhum com todas as palavras digitadas.`
      : 'A aba Exportacao não tem itens a partir da linha 4.';

  return {
    itens,
    avisos: [...warnings],
    totalItens: totalItems,
    mensagemSemResultado
  };
}

export function getExportQuantity(exportRows: string[][], codigo: string) {
  const headers = exportRows[2] ?? [];
  const { codeIndex, quantityIndex } = findWarehouseHeaderIndexes(headers);
  if (codeIndex < 0 || quantityIndex < 0) {
    throw new Error(warehouseHeadersError(headers, codeIndex < 0 && quantityIndex < 0
      ? 'ambas'
      : codeIndex < 0 ? 'codigo' : 'quantidade'));
  }

  const matchingRows = exportRows
    .map((row, index) => ({ row, line: index + 1 }))
    .filter(({ row, line }) => line >= 4 && row[codeIndex]?.trim() === codigo);
  if (!matchingRows.length) throw new Error(`O código ${codigo} não existe na aba Exportacao.`);
  if (matchingRows.length > 1) throw new Error(`O código ${codigo} está duplicado na aba Exportacao.`);

  return {
    quantidade: parseSheetNumber(matchingRows[0].row[quantityIndex]),
    linha: matchingRows[0].line
  };
}

export function sumAdjustmentsSince(adjustmentRows: string[][], codigo: string, exportDate: Date) {
  let total = 0;
  for (const [index, row] of adjustmentRows.slice(1).entries()) {
    if (row[2]?.trim() !== codigo) continue;
    const factDate = parseAdjustmentDate(row[0]);
    if (!factDate) {
      throw new Error(`A Data do fato na linha ${index + 2} da aba Ajustes é inválida.`);
    }
    if (factDate < exportDate) continue;
    const variation = parseSheetNumber(row[4]);
    if (variation === null) {
      throw new Error(`A Variação na linha ${index + 2} da aba Ajustes não é um número válido.`);
    }
    total += variation;
  }
  return Math.round(total * 1000) / 1000;
}
