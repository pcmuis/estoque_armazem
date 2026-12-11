import { listGoogleSheetTabs, readGoogleSheetTab } from './google.js';
import {
  createMaintenanceQueryMatcher,
  searchMaintenanceHistoryRows,
  type MaintenanceHistoryResult
} from './history-query.js';

export type {
  MaintenanceHistoryPartial,
  MaintenanceHistoryRecord,
  MaintenanceHistoryResult
} from './history-query.js';

let cachedTabNames: { names: string[]; expiresAt: number } | null = null;

export async function buscarHistorico(query: string): Promise<MaintenanceHistoryResult> {
  if (!createMaintenanceQueryMatcher(query).terms.length) {
    return searchMaintenanceHistoryRows([], query);
  }

  const [rows, tabs] = await Promise.all([
    readGoogleSheetTab('Historico', 'A1:ZZ'),
    (async () => {
      if (cachedTabNames && cachedTabNames.expiresAt > Date.now()) return cachedTabNames.names;
      const names = await listGoogleSheetTabs();
      cachedTabNames = { names, expiresAt: Date.now() + 60_000 };
      return names;
    })()
  ]);
  const synonyms = tabs.includes('Sinonimos')
    ? await readGoogleSheetTab('Sinonimos', 'A1:B')
    : [];

  return searchMaintenanceHistoryRows(rows, query, synonyms);
}
