export type SheetColumn = { nome: string; valor: string };
export type WarehouseItem = {
  codigo: string;
  quantidadeExportada: number;
  variacao: number;
  quantidadeAtual: number;
  duplicado: boolean;
  colunas: SheetColumn[];
};

export function normalize(value: string) {
  return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
}

export function parseExportDate(value: string | undefined) {
  const match = value?.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})$/);
  if (!match) return null;
  const [, dayText, monthText, yearText, hourText, minuteText] = match;
  const day = Number(dayText);
  const month = Number(monthText);
  const year = Number(yearText);
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const localTime = Date.UTC(year, month - 1, day, hour, minute);
  const date = new Date(localTime);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day || hour > 23 || minute > 59) return null;
  return new Date(localTime + 3 * 60 * 60 * 1000);
}

export function parseSheetNumber(value: string | undefined) {
  if (!value?.trim()) return null;
  const normalized = value.trim().includes(',')
    ? value.trim().replace(/\./g, '').replace(',', '.')
    : value.trim();
  const number = Number(normalized);
  return Number.isFinite(number) ? number : null;
}

function findHeader(headers: string[], choices: string[]) {
  const normalizedChoices = new Set(choices.map(normalize));
  return headers.findIndex((header) => normalizedChoices.has(normalize(header)));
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

export function createWarehouseItems(
  exportRows: string[][],
  adjustmentRows: string[][],
  synonymRows: string[][],
  query: string,
  exportDate: Date | null
) {
  const headers = exportRows[2] ?? [];
  const codeIndex = findHeader(headers, ['Codigo']);
  const quantityIndex = findHeader(headers, ['Quantidade', 'Qtd']);
  if (codeIndex < 0) throw new Error('A coluna obrigatória Codigo (ou Código) não foi encontrada na aba Exportacao.');
  if (quantityIndex < 0) throw new Error('A coluna obrigatória Quantidade (ou Qtd) não foi encontrada na aba Exportacao.');

  const synonymHeaders = synonymRows[0] ?? [];
  const digitIndex = findHeader(synonymHeaders, ['Digitado']);
  const useIndex = findHeader(synonymHeaders, ['Use este termo']);
  const synonyms = digitIndex < 0 || useIndex < 0 ? [] : synonymRows.slice(1);
  const words = searchWords(query, synonyms, Math.max(0, digitIndex), Math.max(0, useIndex));

  const matchingRows: { codigo: string; quantidade: number; columns: SheetColumn[] }[] = [];
  const codeCounts = new Map<string, number>();
  for (const row of exportRows.slice(3)) {
    const codigo = row[codeIndex]?.trim() ?? '';
    if (!codigo) continue;
    const quantidade = parseSheetNumber(row[quantityIndex]);
    if (quantidade === null) {
      throw new Error(`A quantidade do código ${codigo} na aba Exportacao não é um número válido.`);
    }

    const columns = headers
      .map((nome, index) => ({ nome: nome.trim(), valor: row[index] ?? '' }))
      .filter((column) => column.nome);
    codeCounts.set(codigo, (codeCounts.get(codigo) ?? 0) + 1);
    matchingRows.push({ codigo, quantidade, columns });
  }

  const adjustmentsByCode = new Map<string, number>();
  if (exportDate) {
    for (const [index, row] of adjustmentRows.slice(1).entries()) {
      const codigo = row[2]?.trim() ?? '';
      if (!codigo) continue;
      const factDate = row[0] ? new Date(row[0]) : null;
      if (!factDate || !Number.isFinite(factDate.getTime())) {
        throw new Error(`A Data do fato na linha ${index + 2} da aba Ajustes é inválida.`);
      }
      if (factDate < exportDate) continue;
      const variation = parseSheetNumber(row[4]);
      if (variation === null) {
        throw new Error(`A Variacao na linha ${index + 2} da aba Ajustes não é um número válido.`);
      }
      adjustmentsByCode.set(codigo, (adjustmentsByCode.get(codigo) ?? 0) + variation);
    }
  }

  return matchingRows
    .filter(({ columns }) => {
      const text = makeSearchText(columns);
      return words.every((alternatives) => [...alternatives].some((word) => text.includes(word)));
    })
    .map(({ codigo, quantidade, columns }) => {
      const variacao = adjustmentsByCode.get(codigo) ?? 0;
      return {
        codigo,
        quantidadeExportada: quantidade,
        variacao: Math.round(variacao * 1000) / 1000,
        quantidadeAtual: Math.round((quantidade + variacao) * 1000) / 1000,
        duplicado: (codeCounts.get(codigo) ?? 0) > 1,
        colunas: columns.filter((column) => normalize(column.nome) !== 'feito por')
      };
    })
    .sort((left, right) => left.codigo.localeCompare(right.codigo, 'pt-BR', { numeric: true, sensitivity: 'base' }))
    .slice(0, 40);
}

export function getExportQuantity(exportRows: string[][], codigo: string) {
  const headers = exportRows[2] ?? [];
  const codeIndex = findHeader(headers, ['Codigo']);
  const quantityIndex = findHeader(headers, ['Quantidade', 'Qtd']);
  if (codeIndex < 0) throw new Error('A coluna obrigatória Codigo (ou Código) não foi encontrada na aba Exportacao.');
  if (quantityIndex < 0) throw new Error('A coluna obrigatória Quantidade (ou Qtd) não foi encontrada na aba Exportacao.');

  const matchingRows = exportRows.slice(3).filter((row) => row[codeIndex]?.trim() === codigo);
  if (!matchingRows.length) throw new Error(`O código ${codigo} não existe na aba Exportacao.`);
  if (matchingRows.length > 1) throw new Error(`O código ${codigo} está duplicado na aba Exportacao.`);

  const quantity = parseSheetNumber(matchingRows[0][quantityIndex]);
  if (quantity === null) throw new Error(`A quantidade do código ${codigo} na aba Exportacao não é um número válido.`);
  return quantity;
}

export function sumAdjustmentsSince(adjustmentRows: string[][], codigo: string, exportDate: Date) {
  let total = 0;
  for (const [index, row] of adjustmentRows.slice(1).entries()) {
    if (row[2]?.trim() !== codigo) continue;
    const factDate = row[0] ? new Date(row[0]) : null;
    if (!factDate || !Number.isFinite(factDate.getTime())) {
      throw new Error(`A Data do fato na linha ${index + 2} da aba Ajustes é inválida.`);
    }
    if (factDate < exportDate) continue;
    const variation = parseSheetNumber(row[4]);
    if (variation === null) {
      throw new Error(`A Variacao na linha ${index + 2} da aba Ajustes não é um número válido.`);
    }
    total += variation;
  }
  return Math.round(total * 1000) / 1000;
}
