import {
  findWarehouseHeaderIndexes,
  normalize,
  parseExportDate,
  parseSheetNumber,
  sumAdjustmentsSince,
  warehouseHeadersError,
  type SheetColumn
} from './almox-data.js';
import { readGoogleSheetTab } from './google.js';

const stopWords = new Set([
  'a', 'o', 'as', 'os', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas',
  'e', 'ou', 'pra', 'para', 'por', 'com', 'sem', 'que', 'qual', 'quais', 'quanto', 'quantos', 'quantas',
  'tem', 'têm', 'ter', 'tenho', 'temos', 'há', 'quero', 'preciso', 'me', 'meu', 'minha', 'está', 'estão',
  'pegar', 'tirar', 'tirei', 'retirar', 'retirei', 'entrada', 'entrei', 'registrar'
]);

const privateOrExcludedColumnTokens = new Set([
  'fornecedor', 'preco', 'valor', 'data', 'hora', 'timestamp', 'email', 'matricula', 'cpf', 'telefone',
  'funcionario', 'mantenedor', 'responsavel', 'colaborador', 'usuario', 'retirado', 'registrado',
  'feito', 'foto', 'imagem', 'image', 'photo', 'url', 'link'
]);
const allowedColumnTokens = new Set([
  'codigo', 'nome', 'item', 'material', 'descricao', 'categoria', 'tipo', 'unidade', 'localizacao',
  'local', 'estante', 'prateleira', 'corredor', 'armario', 'gaveta', 'endereco', 'referencia',
  'observacao', 'observacoes', 'grupo', 'familia', 'marca', 'modelo', 'fabricante', 'aplicacao',
  'especificacao', 'voltagem', 'potencia', 'medida', 'medidas', 'dimensao', 'dimensoes'
]);

export type AlmoxCandidate = {
  codigo: string;
  nome: string;
  quantidadeExportada: number;
  variacao: number;
  quantidadeAtual: number;
  situacao: 'Disponível' | 'Zerado' | 'Negativo';
  duplicado: boolean;
  colunas: SheetColumn[];
  pontuacao: number;
};

export type AlmoxCandidatesResult = {
  candidatos: AlmoxCandidate[];
  totalEncontrados: number;
  codigoExato: AlmoxCandidate | null;
  dataExportacao: string | null;
  avisos: string[];
  quantidadeLinhasAjustes: number;
  termos: string[];
};

function isAllowedAiColumn(header: string) {
  const normalizedHeader = normalize(header);
  if (!normalizedHeader || normalizedHeader === 'feito por') return false;
  const tokens = normalizedHeader.split(/[^a-z0-9]+/).filter(Boolean);
  return !tokens.some((token) => privateOrExcludedColumnTokens.has(token)) &&
    tokens.some((token) => allowedColumnTokens.has(token));
}

function applySynonyms(query: string, rows: string[][], digitIndex: number, useIndex: number) {
  let expanded = normalize(query);
  const synonyms = rows
    .map((row) => ({ from: normalize(row[digitIndex] ?? ''), to: normalize(row[useIndex] ?? '') }))
    .filter((entry) => entry.from && entry.to)
    .sort((left, right) => right.from.length - left.from.length);

  for (const { from, to } of synonyms) {
    const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    expanded = expanded.replace(new RegExp(`(^| )${escaped}(?= |$)`, 'g'), (_match, prefix: string) => `${prefix}${to}`);
  }
  return expanded;
}

function getTerms(query: string, synonymRows: string[][]) {
  const synonymHeaders = synonymRows[0] ?? [];
  const digitIndex = synonymHeaders.findIndex((header) => normalize(header) === 'digitado');
  const useIndex = synonymHeaders.findIndex((header) => normalize(header) === 'use este termo');
  const expanded = digitIndex < 0 || useIndex < 0
    ? normalize(query)
    : applySynonyms(query, synonymRows.slice(1), digitIndex, useIndex);
  return [...new Set(expanded.split(/\s+/).filter((term) => term && !stopWords.has(term)))];
}

function getSituation(quantity: number): AlmoxCandidate['situacao'] {
  if (quantity === 0) return 'Zerado';
  if (quantity < 0) return 'Negativo';
  return 'Disponível';
}

function candidateText(columns: SheetColumn[]) {
  return normalize(columns.map(({ nome, valor }) => `${nome} ${valor}`).join(' '));
}

function removeUrls(value: string) {
  return value
    .replace(/data:[^\s,]+;base64,[A-Za-z0-9+/=]+/gi, '')
    .replace(/(?:https?|ftp):\/\/\S+|mailto:\S+|www\.\S+/gi, '')
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '')
    .trim();
}

function scoreCandidate(queryTerms: string[], codigo: string, text: string, situacao: string) {
  let score = 0;
  for (const term of queryTerms) {
    if (term === 'zerado' && situacao === 'Zerado') score++;
    else if (term === 'negativo' && situacao === 'Negativo') score++;
    else if (text.includes(term)) score++;
    if (term === normalize(codigo)) score += 5;
  }
  return score;
}

export async function buscarCandidatas(query: string): Promise<AlmoxCandidatesResult> {
  const [exportRows, adjustmentRows, synonymRows] = await Promise.all([
    readGoogleSheetTab('Exportacao', 'A1:ZZ'),
    readGoogleSheetTab('Ajustes', 'A1:H'),
    readGoogleSheetTab('Sinonimos', 'A1:B')
  ]);
  const exportDate = parseExportDate(exportRows[0]?.[1]);
  const headers = exportRows[2] ?? [];
  const { codeIndex, quantityIndex } = findWarehouseHeaderIndexes(headers);
  if (codeIndex < 0 || quantityIndex < 0) {
    throw new Error(warehouseHeadersError(headers, codeIndex < 0 && quantityIndex < 0
      ? 'ambas'
      : codeIndex < 0 ? 'codigo' : 'quantidade'));
  }

  const codeCounts = new Map<string, number>();
  for (const row of exportRows.slice(3)) {
    const codigo = row[codeIndex]?.trim();
    if (codigo) codeCounts.set(codigo, (codeCounts.get(codigo) ?? 0) + 1);
  }

  const terms = getTerms(query, synonymRows);
  const exactCodeRows = exportRows.slice(3).filter((row) => normalize(row[codeIndex] ?? '') === normalize(query));
  const matchingRows = exactCodeRows.length
    ? exactCodeRows
    : exportRows.slice(3);

  const candidates: AlmoxCandidate[] = [];
  const invalidWarnings = new Set<string>();
  for (const row of matchingRows) {
    const codigo = row[codeIndex]?.trim() ?? '';
    if (!codigo) continue;

    const columns = headers
      .flatMap((nome, index) => {
        const cleanedName = nome.trim();
        return isAllowedAiColumn(cleanedName)
          ? [{ nome: cleanedName, valor: row[index] ?? '' }]
          : [];
      })
      .map((column) => ({ ...column, valor: removeUrls(column.valor) }));
    const exportedQuantity = parseSheetNumber(row[quantityIndex]);
    if (exportedQuantity === null) {
      invalidWarnings.add(`Quantidade inválida na Exportacao, linha ${exportRows.indexOf(row) + 1}, código ${codigo}; item fora do cálculo da IA.`);
      continue;
    }

    let variation = 0;
    if (exportDate) {
      try {
        variation = sumAdjustmentsSince(adjustmentRows, codigo, exportDate);
      } catch (error) {
        invalidWarnings.add(error instanceof Error
          ? `${error.message} O código ${codigo} foi excluído das candidatas da IA.`
          : `Há um ajuste inválido para o código ${codigo}; ele foi excluído das candidatas da IA.`);
        continue;
      }
    }
    const quantity = Math.round((exportedQuantity + variation) * 1000) / 1000;
    const situacao = getSituation(quantity);
    const score = scoreCandidate(terms, codigo, candidateText(columns), situacao);
    if (!exactCodeRows.length && score === 0) continue;
    const nome = columns.find((column) => normalize(column.nome) === 'nome')?.valor || codigo;

    candidates.push({
      codigo,
      nome,
      quantidadeExportada: exportedQuantity,
      variacao: variation,
      quantidadeAtual: quantity,
      situacao,
      duplicado: (codeCounts.get(codigo) ?? 0) > 1,
      colunas: columns,
      pontuacao: score
    });
  }

  const uniqueCandidates = new Map<string, AlmoxCandidate>();
  for (const candidate of candidates) {
    const current = uniqueCandidates.get(candidate.codigo);
    if (!current || candidate.pontuacao > current.pontuacao) uniqueCandidates.set(candidate.codigo, candidate);
  }
  const ordered = [...uniqueCandidates.values()].sort((left, right) =>
    right.pontuacao - left.pontuacao ||
    left.codigo.localeCompare(right.codigo, 'pt-BR', { numeric: true, sensitivity: 'base' })
  );
  const codeExact = exactCodeRows.length > 0
    ? ordered.find((candidate) => normalize(candidate.codigo) === normalize(query)) ?? null
    : null;
  const warnings: string[] = [...invalidWarnings];
  if (!exportDate) warnings.push(`A data de exportação está vazia ou inválida; valor lido em B1: "${exportRows[0]?.[1] ?? ''}".`);
  else if (Date.now() - exportDate.getTime() > 24 * 60 * 60 * 1000) warnings.push('A exportação tem mais de 24 horas.');

  return {
    candidatos: ordered.slice(0, 100),
    totalEncontrados: ordered.length,
    codigoExato: codeExact,
    dataExportacao: exportDate?.toISOString() ?? null,
    avisos: warnings,
    quantidadeLinhasAjustes: adjustmentRows.length,
    termos: terms
  };
}
