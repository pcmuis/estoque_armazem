import { normalize } from './almox-data.js';
import { readGoogleSheetTab } from './google.js';
import {
  maintenanceMachineTerms,
  maintenanceSearchTerms,
  matchesMaintenanceMachineTerms
} from './history-query.js';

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
  text: string;
  score: number;
};

function headerValue(headers: string[], row: string[], aliases: string[]) {
  const wanted = new Set(aliases.map((alias) => normalize(alias).replace(/[^a-z0-9]/g, '')));
  for (let index = 0; index < headers.length; index++) {
    const header = normalize(headers[index] ?? '').replace(/[^a-z0-9]/g, '');
    if (wanted.has(header)) return row[index]?.trim() ?? '';
  }
  return '';
}

function parseDateValue(value: string) {
  const clean = value.trim();
  const iso = clean.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/);
  if (iso) {
    const [, year, month, day, hour = '0', minute = '0', second = '0'] = iso;
    const timestamp = Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
    return Number.isFinite(timestamp) ? timestamp : 0;
  }
  const brazil = clean.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (brazil) {
    const [, day, month, year, hour = '0', minute = '0', second = '0'] = brazil;
    const timestamp = Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour) - 3, Number(minute), Number(second));
    return Number.isFinite(timestamp) ? timestamp : 0;
  }
  const timestamp = Date.parse(clean);
  return Number.isFinite(timestamp) ? timestamp : 0;
}


export async function buscarHistorico(query: string): Promise<{
  records: MaintenanceHistoryRecord[];
  totalFound: number;
  warnings: string[];
}> {
  const rows = await readGoogleSheetTab('Historico', 'A1:ZZ');
  if (!rows.length) return { records: [], totalFound: 0, warnings: ['A aba Historico está vazia.'] };
  const headers = rows[0].map((header) => header.trim());
  const requiredHeaders = [
    ['Nome da maquina novo', 'Nome maquina novo', 'Maquina nova', 'Maquina'],
    ['Nome da maquina antigo', 'Nome maquina antigo', 'Maquina antiga'],
    ['Codigo da peça', 'Codigo da peca', 'Codigo', 'Codigo peca'],
    ['Nome da peça', 'Nome da peca', 'Peça', 'Peca', 'Item'],
    ['Data de utilização', 'Data de utilizacao', 'Data', 'Data uso'],
    ['Descrição da O.S', 'Descricao da O.S', 'Descricao da OS', 'Descricao', 'O.S', 'OS']
  ];
  const missing = requiredHeaders.flatMap((aliases) =>
    headerValue(headers, [], aliases) === '' && !headers.some((header) =>
      aliases.map((alias) => normalize(alias).replace(/[^a-z0-9]/g, '')).includes(normalize(header).replace(/[^a-z0-9]/g, ''))
    ) ? [aliases[0]] : []
  );
  if (missing.length) {
    throw new Error(`A aba Historico não contém os cabeçalhos necessários: ${missing.join(', ')}.`);
  }

  const terms = maintenanceSearchTerms(query);
  const records: MaintenanceHistoryRecord[] = [];
  for (let index = 1; index < rows.length; index++) {
    const row = rows[index];
    if (!row?.some((value) => value?.trim())) continue;
    const machineNew = headerValue(headers, row, requiredHeaders[0]);
    const machineOld = headerValue(headers, row, requiredHeaders[1]);
    const pieceCode = headerValue(headers, row, requiredHeaders[2]);
    const pieceName = headerValue(headers, row, requiredHeaders[3]);
    const usedAt = headerValue(headers, row, requiredHeaders[4]);
    const workOrder = headerValue(headers, row, requiredHeaders[5]);
    if (!machineNew && !machineOld && !pieceCode && !pieceName && !workOrder) continue;
    const machine = machineNew || machineOld;
    const text = normalize([machineNew, machineOld, pieceCode, pieceName, usedAt, workOrder].join(' '));
    let score = 0;
    for (const term of terms) {
      if (text.includes(term)) score += 2;
      if (machineNew && normalize(machineNew).includes(term)) score += 3;
      if (pieceCode && normalize(pieceCode).includes(term)) score += 5;
    }
    if (!terms.length || score > 0) {
      records.push({
        id: `linha-${index + 1}`,
        line: index + 1,
        machineNew,
        machineOld,
        machine,
        pieceCode,
        pieceName,
        usedAt,
        usedAtValue: parseDateValue(usedAt),
        workOrder,
        text,
        score
      });
    }
  }

  const machineTerms = maintenanceMachineTerms(
    query,
    records.flatMap((record) => [record.machineNew, record.machineOld])
  );
  const matchingRecords = machineTerms.length >= 2
    ? records.filter((record) =>
        matchesMaintenanceMachineTerms(record.machineNew, record.machineOld, machineTerms)
      )
    : records;

  matchingRecords.sort((left, right) =>
    right.usedAtValue - left.usedAtValue ||
    right.score - left.score ||
    left.line - right.line
  );
  return { records: matchingRecords.slice(0, 100), totalFound: matchingRecords.length, warnings: [] };
}
