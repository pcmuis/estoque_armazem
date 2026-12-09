import { requireAlmoxActor } from '../_lib/almox-auth.js';
import { getExportQuantity, parseExportDate, sumAdjustmentsSince } from '../_lib/almox-data.js';
import { appendGoogleSheetRow, readGoogleSheetTab } from '../_lib/google.js';
import { UnauthorizedError } from '../_lib/firebase-auth.js';
import type { VercelRequestLike, VercelResponseLike } from '../_lib/vercel-types.js';

type MovementBody = {
  codigo?: unknown;
  tipo?: unknown;
  quantidade?: unknown;
  motivo?: unknown;
  dataDoFato?: unknown;
  chave?: unknown;
  confirmarNegativo?: unknown;
  confirmarDataAntiga?: unknown;
};

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isoDatePattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/;

function isValidQuantity(value: unknown): value is number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0 || value > 1_000_000) return false;
  return Number(value.toFixed(3)) === value;
}

function currentQuantity(exportQuantity: number, adjustments: string[][], codigo: string, exportDate: Date) {
  return Math.round((exportQuantity + sumAdjustmentsSince(adjustments, codigo, exportDate)) * 1000) / 1000;
}

function send422(response: VercelResponseLike, error: string) {
  return response.status(422).json({ error });
}

async function loadExportData() {
  const rows = await readGoogleSheetTab('Exportacao', 'A1:ZZ', { useCache: false });
  const exportDate = parseExportDate(rows[0]?.[1]);
  return { rows, exportDate };
}

export default async function handler(request: VercelRequestLike, response: VercelResponseLike) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    const actor = await requireAlmoxActor(request);
    const body = request.body as MovementBody | undefined;
    if (!body || (body.tipo !== 'retirada' && body.tipo !== 'entrada')) {
      return response.status(400).json({ error: 'Tipo de movimentação inválido.' });
    }

    if (body.tipo === 'retirada' && !actor.canWithdraw) {
      return response.status(403).json({ error: 'Você não tem permissão para retirar itens do almoxarifado.' });
    }
    if (body.tipo === 'entrada' && !actor.canAdd) {
      return response.status(403).json({ error: 'Você não tem permissão para adicionar itens ao almoxarifado.' });
    }

    if (!isValidQuantity(body.quantidade)) {
      return response.status(400).json({ error: 'A quantidade deve ser maior que zero, ter até 3 casas decimais e não ultrapassar 1.000.000.' });
    }
    if (body.motivo !== undefined && (typeof body.motivo !== 'string' || body.motivo.length > 250)) {
      return response.status(400).json({ error: 'O motivo deve ter no máximo 250 caracteres.' });
    }
    if (typeof body.dataDoFato !== 'string' || !isoDatePattern.test(body.dataDoFato)) {
      return response.status(400).json({ error: 'Informe uma data do fato ISO 8601 válida.' });
    }
    const factDate = new Date(body.dataDoFato);
    if (!Number.isFinite(factDate.getTime())) {
      return response.status(400).json({ error: 'Informe uma data do fato ISO 8601 válida.' });
    }
    const now = new Date();
    if (factDate.getTime() > now.getTime() + 5 * 60 * 1000) {
      return response.status(400).json({ error: 'A data do fato não pode estar mais de 5 minutos no futuro.' });
    }
    if (factDate.getTime() < now.getTime() - 30 * 24 * 60 * 60 * 1000 && body.confirmarDataAntiga !== true) {
      return response.status(200).json({ precisaConfirmarDataAntiga: true });
    }
    if (typeof body.chave !== 'string' || !uuidPattern.test(body.chave)) {
      return response.status(400).json({ error: 'A chave da operação deve ser um UUID válido.' });
    }

    const adjustments = await readGoogleSheetTab('Ajustes', 'A1:H', { useCache: false });
    const previousOperation = adjustments.slice(1).find((row) => row[7]?.trim() === body.chave);
    if (previousOperation) {
      const { rows, exportDate } = await loadExportData();
      if (!exportDate) return send422(response, 'Atualize a data da exportação (célula B1).');
      try {
        const previousCode = previousOperation[2]?.trim();
        if (!previousCode) return send422(response, 'A operação existente não contém um código válido.');
        const quantityResult = getExportQuantity(rows, previousCode);
        if (quantityResult.quantidade === null) {
          return send422(response, `Quantidade inválida na Exportacao, linha ${quantityResult.linha}.`);
        }
        const quantity = quantityResult.quantidade;
        const quantityNow = currentQuantity(quantity, adjustments, previousCode, exportDate);
        return response.status(200).json({ ok: true, duplicado: true, quantidadeAtual: quantityNow });
      } catch (error) {
        return send422(response, error instanceof Error ? error.message : 'Não foi possível calcular a quantidade atual.');
      }
    }

    const { rows: exportRows, exportDate } = await loadExportData();
    if (!exportDate) return send422(response, 'Atualize a data da exportação (célula B1).');
    if (typeof body.codigo !== 'string' || !body.codigo.trim()) {
      return send422(response, 'Informe um código de item válido.');
    }
    const codigo = body.codigo.trim();

    let exportQuantity: number;
    try {
      const quantityResult = getExportQuantity(exportRows, codigo);
      if (quantityResult.quantidade === null) {
        return send422(response, `Quantidade inválida na Exportacao, linha ${quantityResult.linha}.`);
      }
      exportQuantity = quantityResult.quantidade;
    } catch (error) {
      return send422(response, error instanceof Error ? error.message : 'Não foi possível validar o código na exportação.');
    }

    const quantityBefore = currentQuantity(exportQuantity, adjustments, codigo, exportDate);
    const variation = body.tipo === 'entrada' ? body.quantidade : -body.quantidade;
    const quantityAfter = Math.round((quantityBefore + (factDate >= exportDate ? variation : 0)) * 1000) / 1000;
    if (quantityAfter < 0 && body.confirmarNegativo !== true) {
      return response.status(200).json({ precisaConfirmarNegativo: true, quantidadePrevista: quantityAfter });
    }

    const dataAnteriorExportacao = factDate < exportDate;
    const registeredAt = new Date();
    const row = [
      factDate.toISOString(),
      registeredAt.toISOString(),
      codigo,
      body.tipo,
      variation,
      typeof body.motivo === 'string' ? body.motivo : '',
      actor.papel === 'admin' ? 'Administrador' : actor.nome,
      body.chave
    ];
    await appendGoogleSheetRow('Ajustes', 'A:H', row);

    const updatedAdjustments = await readGoogleSheetTab('Ajustes', 'A1:H', { useCache: false });
    const quantityNow = currentQuantity(exportQuantity, updatedAdjustments, codigo, exportDate);
    return response.status(200).json({
      ok: true,
      quantidadeAtual: quantityNow,
      dataAnteriorExportacao
    });
  } catch (error) {
    if (error instanceof UnauthorizedError) return response.status(401).json({ error: error.message });
    console.error('Almoxarifado movement failed:', error);
    return response.status(500).json({
      error: error instanceof Error ? error.message : 'Não foi possível registrar a movimentação.'
    });
  }
}
