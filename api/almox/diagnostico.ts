import { requireAlmoxActor } from '../_lib/almox-auth.js';
import { findWarehouseHeaderIndexes, parseAdjustmentDate, parseExportDate, parseSheetNumber } from '../_lib/almox-data.js';
import { listGoogleSheetTabs, readGoogleSheetTab } from '../_lib/google.js';
import { UnauthorizedError } from '../_lib/firebase-auth.js';
import type { VercelRequestLike, VercelResponseLike } from '../_lib/vercel-types.js';

const expectedTabs = ['Exportacao', 'Ajustes', 'Sinonimos'] as const;
function hasValues(row: string[]) {
  return row.some((value) => value.trim() !== '');
}

function unique(values: string[]) {
  return [...new Set(values)];
}

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    const actor = await requireAlmoxActor(request);
    if (actor.papel !== 'admin') {
      return response.status(403).json({ error: 'Somente administradores podem consultar o diagnóstico.' });
    }

    const tabNames = await listGoogleSheetTabs();
    const existingTabs = new Set(tabNames);
    const loaded = await Promise.all(expectedTabs.map(async (tab) => ({
      tab,
      rows: existingTabs.has(tab) ? await readGoogleSheetTab(tab, tab === 'Exportacao' ? 'A1:ZZ' : tab === 'Ajustes' ? 'A1:H' : 'A1:B') : []
    })));
    const rowsByTab = new Map(loaded.map(({ tab, rows }) => [tab, rows]));
    const exportRows = rowsByTab.get('Exportacao') ?? [];
    const adjustmentRows = rowsByTab.get('Ajustes') ?? [];
    const synonymRows = rowsByTab.get('Sinonimos') ?? [];
    const headers = exportRows[2] ?? [];
    const { codeIndex, quantityIndex } = findWarehouseHeaderIndexes(headers);
    const b1Raw = exportRows[0]?.[1] ?? '';
    const exportDate = parseExportDate(b1Raw);
    const codeCounts = new Map<string, number>();
    const invalidQuantities: { linha: number; codigo: string; valorBruto: string }[] = [];

    if (codeIndex >= 0 && quantityIndex >= 0) {
      for (const [index, row] of exportRows.slice(3).entries()) {
        const codigo = row[codeIndex]?.trim() ?? '';
        if (!codigo) continue;
        codeCounts.set(codigo, (codeCounts.get(codigo) ?? 0) + 1);
        const rawQuantity = row[quantityIndex] ?? '';
        if (parseSheetNumber(rawQuantity) === null && invalidQuantities.length < 10) {
          invalidQuantities.push({ linha: index + 4, codigo, valorBruto: rawQuantity });
        }
      }
    }

    const invalidAdjustmentDates: number[] = [];
    const invalidVariations: number[] = [];
    for (const [index, row] of adjustmentRows.slice(1).entries()) {
      if (!hasValues(row)) continue;
      const lineNumber = index + 2;
      if (!parseAdjustmentDate(row[0])) invalidAdjustmentDates.push(lineNumber);
      if (parseSheetNumber(row[4]) === null) invalidVariations.push(lineNumber);
    }

    const conclusions: string[] = [];
    for (const tab of expectedTabs) {
      if (!existingTabs.has(tab)) {
        conclusions.push(`A aba ${tab} não existe. As abas devem se chamar exatamente Exportacao, Ajustes e Sinonimos, sem acentos.`);
      }
    }
    if (existingTabs.has('Exportacao') && codeIndex < 0) {
      conclusions.push(`A coluna de código não foi encontrada na linha 3. Cabeçalhos encontrados: ${headers.filter(Boolean).join(', ') || '(nenhum)'}.`);
    }
    if (existingTabs.has('Exportacao') && quantityIndex < 0) {
      conclusions.push(`A coluna de quantidade não foi encontrada na linha 3. Cabeçalhos encontrados: ${headers.filter(Boolean).join(', ') || '(nenhum)'}.`);
    }
    if (!exportDate) {
      conclusions.push(`A célula B1 não foi reconhecida: "${b1Raw}".`);
    }
    const rowsWithCode = codeIndex < 0
      ? 0
      : exportRows.slice(3).filter((row) => Boolean(row[codeIndex]?.trim())).length;
    if (existingTabs.has('Exportacao') && rowsWithCode === 0) {
      conclusions.push('A aba Exportacao não tem linhas de itens a partir da linha 4.');
    }
    if ([...codeCounts.values()].some((count) => count > 1)) {
      conclusions.push('Há código repetido na Exportacao; lançamentos desses códigos ficam bloqueados.');
    }
    if (invalidQuantities.length) {
      conclusions.push(`Há quantidade inválida na Exportacao em ${invalidQuantities.map(({ linha }) => `linha ${linha}`).join(', ')}; esses itens não entram no cálculo.`);
    }
    if (invalidAdjustmentDates.length) {
      conclusions.push(`Há Data do fato inválida em Ajustes nas linhas ${invalidAdjustmentDates.join(', ')}; o saldo dos itens afetados é incerto.`);
    }
    if (invalidVariations.length) {
      conclusions.push(`Há Variação inválida em Ajustes nas linhas ${invalidVariations.join(', ')}; o saldo dos itens afetados é incerto.`);
    }

    const codeHeader = codeIndex < 0 ? null : headers[codeIndex];
    const quantityHeader = quantityIndex < 0 ? null : headers[quantityIndex];
    const duplicatedCodes = [...codeCounts.entries()]
      .filter(([, count]) => count > 1)
      .map(([codigo]) => codigo)
      .slice(0, 10);

    return response.status(200).json({
      exportacao: {
        existe: existingTabs.has('Exportacao') ? 'sim' : 'não',
        linhasLidas: exportRows.length,
        a1: exportRows[0]?.[0] ?? '',
        b1Bruta: b1Raw,
        b1Reconhecida: exportDate?.toISOString() ?? null,
        cabecalhosLinha3: headers,
        colunaCodigo: codeHeader,
        colunaQuantidade: quantityHeader,
        linhasComCodigo: rowsWithCode,
        linhasComQuantidadeInvalida: invalidQuantities,
        codigosDuplicados: duplicatedCodes
      },
      ajustes: {
        linhasLidas: adjustmentRows.length,
        linhasComDataInvalida: invalidAdjustmentDates,
        linhasComVariacaoInvalida: invalidVariations
      },
      sinonimos: {
        linhas: synonymRows.length,
        cabecalhos: synonymRows[0] ?? []
      },
      conclusoes: unique(conclusions)
    });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('Almoxarifado diagnosis failed:', error);
    return response.status(500).json({ error: 'Não foi possível gerar o diagnóstico do almoxarifado.' });
  }
}
