import {
  findWarehouseHeaderIndexes,
  normalize,
  parseExportDate,
  parseSheetNumber,
  sumAdjustmentsSince,
  warehouseHeadersError,
  type SheetColumn
} from './almox-data.js';
import { findMinimumStockIndex, isWarehouseSearchColumn, matchWarehouseItems } from './search-match.ts';
import { readGoogleSheetTab } from './google.js';

export type AlmoxCandidate = {
  codigo: string;
  nome: string;
  quantidadeExportada: number;
  variacao: number;
  quantidadeAtual: number;
  situacao: 'Disponível' | 'Zerado' | 'Negativo';
  duplicado: boolean;
  colunas: SheetColumn[];
  encontradoEm: string[];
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
  termosNaoEncontrados: string[];
  sugestoes: string[];
};

function getSituation(quantity: number): AlmoxCandidate['situacao'] {
  if (quantity === 0) return 'Zerado';
  if (quantity < 0) return 'Negativo';
  return 'Disponível';
}

function removeUrls(value: string) {
  return value
    .replace(/data:[^\s,]+;base64,[A-Za-z0-9+/=]+/gi, '')
    .replace(/(?:https?|ftp):\/\/\S+|mailto:\S+|www\.\S+/gi, '')
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '')
    .trim();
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
  const minimumStockIndex = findMinimumStockIndex(headers);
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

  const candidates: Array<AlmoxCandidate & { estoqueMinimo: number | null }> = [];
  const invalidWarnings = new Set<string>();
  for (const row of exportRows.slice(3)) {
    const codigo = row[codeIndex]?.trim() ?? '';
    if (!codigo) continue;

    const columns = headers
      .flatMap((nome, index) => {
        const cleanedName = nome.trim();
        return isWarehouseSearchColumn(cleanedName)
          ? [{ nome: cleanedName, valor: row[index] ?? '' }]
          : [];
      });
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
    const nome = columns.find((column) =>
      ['nome', 'nomedoitem', 'nomedapeca', 'item', 'material', 'peca']
        .includes(normalize(column.nome).replace(/[^a-z0-9]/g, ''))
    )?.valor || codigo;

    candidates.push({
      codigo,
      nome,
      quantidadeExportada: exportedQuantity,
      variacao: variation,
      quantidadeAtual: quantity,
      situacao,
      duplicado: (codeCounts.get(codigo) ?? 0) > 1,
      colunas: columns,
      encontradoEm: [],
      pontuacao: 0,
      estoqueMinimo: minimumStockIndex < 0 ? null : parseSheetNumber(row[minimumStockIndex])
    });
  }

  const searchCandidates = candidates.map((candidate) => ({
    ...candidate,
    quantidadeAtual: exportDate ? candidate.quantidadeAtual : null
  }));
  const sourceCandidateBySearchCandidate = new Map(searchCandidates.map((candidate, index) =>
    [candidate, candidates[index]!] as const));
  const matched = matchWarehouseItems(query, searchCandidates, headers, synonymRows);
  const ordered = matched.correspondencias.map(({ item, encontradoEm, codigoExato }) => {
    const sourceCandidate = sourceCandidateBySearchCandidate.get(item);
    if (!sourceCandidate) throw new Error(`Candidata ${item.codigo} não encontrada após a busca.`);
    const { estoqueMinimo: _estoqueMinimo, ...candidate } = sourceCandidate;
    return {
      ...candidate,
      colunas: candidate.colunas.map((column) => ({ ...column, valor: removeUrls(column.valor) })),
      encontradoEm,
      pontuacao: codigoExato ? 5 : encontradoEm.includes('Nome') ? 1 : 0
    };
  });
  const codeExact = ordered.find((candidate) => candidate.pontuacao === 5) ?? null;
  const warnings: string[] = [...invalidWarnings, ...matched.avisos];
  if (!exportDate) warnings.push(`A data de exportação está vazia ou inválida; valor lido em B1: "${exportRows[0]?.[1] ?? ''}".`);
  else if (Date.now() - exportDate.getTime() > 24 * 60 * 60 * 1000) warnings.push('A exportação tem mais de 24 horas.');

  return {
    candidatos: ordered,
    totalEncontrados: ordered.length,
    codigoExato: codeExact,
    dataExportacao: exportDate?.toISOString() ?? null,
    avisos: warnings,
    quantidadeLinhasAjustes: adjustmentRows.length,
    termos: matched.termosUsados,
    termosNaoEncontrados: matched.termosNaoEncontrados,
    sugestoes: matched.sugestoes
  };
}
