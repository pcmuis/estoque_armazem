import { requireInventoryActor, UnauthorizedError } from '../_lib/firebase-auth.js';
import { readGoogleSheetTab } from '../_lib/google.js';
import { createWarehouseItems, parseExportDate } from '../_lib/almox-data.js';
import type { VercelRequestLike, VercelResponseLike } from '../_lib/vercel-types.js';

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    await requireInventoryActor(request);
    const searchParams = new URL(request.url ?? '/', 'http://localhost').searchParams;
    const query = searchParams.get('q') ?? '';
    if (!query.trim()) return response.status(400).json({ error: 'Informe um texto para buscar.' });
    const offsetText = searchParams.get('offset') ?? '0';
    const offset = Number(offsetText);
    if (!/^\d+$/.test(offsetText) || !Number.isSafeInteger(offset) || offset < 0) {
      return response.status(400).json({ error: 'A página da busca é inválida.' });
    }

    const [exportRows, adjustmentRows, synonymRows] = await Promise.all([
      readGoogleSheetTab('Exportacao', 'A1:ZZ'),
      readGoogleSheetTab('Ajustes', 'A1:H'),
      readGoogleSheetTab('Sinonimos', 'A1:B')
    ]);

    const exportDate = parseExportDate(exportRows[0]?.[1]);
    const avisos: string[] = [];
    if (!exportDate) {
      const b1Raw = exportRows[0]?.[1] ?? '';
      avisos.push(`A data de exportação está vazia ou inválida; valor lido em B1: "${b1Raw}". Não foi possível calcular lançamentos desde a exportação.`);
    } else if (Date.now() - exportDate.getTime() > 24 * 60 * 60 * 1000) {
      avisos.push('A exportação tem mais de 24 horas.');
    }

    const searchResult = createWarehouseItems(exportRows, adjustmentRows, synonymRows, query, exportDate);
    avisos.push(...searchResult.avisos);
    if (searchResult.itens.some((item) => item.duplicado)) {
      avisos.push('Há código repetido na exportação; os itens duplicados estão marcados.');
    }
    return response.status(200).json({
      dataExportacao: exportDate?.toISOString() ?? null,
      avisos,
      itens: searchResult.itens.slice(offset, offset + 40),
      totalItens: searchResult.totalItens,
      totalEncontrados: searchResult.totalEncontrados,
      termosUsados: searchResult.termosUsados,
      termosNaoEncontrados: searchResult.termosNaoEncontrados,
      sugestoes: searchResult.sugestoes,
      offset,
      limite: 40,
      mensagemSemResultado: searchResult.mensagemSemResultado
    });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('Almoxarifado search failed:', error);
    return response.status(500).json({
      error: error instanceof Error ? error.message : 'Não foi possível buscar itens no almoxarifado.'
    });
  }
}
