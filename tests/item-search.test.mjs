import assert from 'node:assert/strict';
import test from 'node:test';
import { detectAiImageMimeType } from '../api/_lib/ai-image.ts';
import { createWarehouseItems } from '../api/_lib/almox-data.ts';
import {
  maintenanceMachineTerms,
  maintenanceSearchTerms,
  matchesMaintenanceMachineTerms
} from '../api/_lib/history-query.ts';
import { createTimedCache } from '../src/lib/item-cache.ts';
import { filterInventoryItems, getItemSearchText } from '../src/lib/item-search.ts';

function item(overrides = {}) {
  const value = {
    id: 'item',
    name: 'Parafuso M8 Inox',
    code: 'ITEM-000001',
    description: '',
    category: 'Fixadores',
    unit: 'UN',
    rackNumber: '',
    shelfNumber: '',
    locationNote: '',
    customFields: [],
    ...overrides
  };
  return { ...value, searchText: getItemSearchText(value) };
}

test('normalizes accents, uppercase and whitespace while matching every word', () => {
  const results = filterInventoryItems([
    item(),
    item({ id: 'other', name: 'Parafuso M8 zincado' })
  ], '  PARAFUSO   M8 INÓX ');

  assert.deepEqual(results.map(({ id }) => id), ['item']);
});

test('places an exact code match before name matches', () => {
  const results = filterInventoryItems([
    item({ id: 'name-match', name: 'ABC-123 cabo', code: 'OTHER-1' }),
    item({ id: 'code-match', name: 'Conector', code: 'ABC-123' })
  ], 'abc-123');

  assert.deepEqual(results.map(({ id }) => id), ['code-match', 'name-match']);
});

test('orders matches by name prefix, then name containment, then other fields', () => {
  const results = filterInventoryItems([
    item({ id: 'other-field', name: 'Bucha', description: 'parafuso' }),
    item({ id: 'contains', name: 'Kit parafuso' }),
    item({ id: 'prefix-b', name: 'Parafuso B' }),
    item({ id: 'prefix-a', name: 'Parafuso A' })
  ], 'parafuso');

  assert.deepEqual(results.map(({ id }) => id), ['prefix-a', 'prefix-b', 'contains', 'other-field']);
});

test('searches custom-field labels and values', () => {
  const legacyItem = item({ id: 'weg', name: 'Motor elétrico', customFields: [{ id: 'manufacturer', label: 'Fabricante', value: 'WEG' }] });
  delete legacyItem.searchText;
  const results = filterInventoryItems([
    legacyItem,
    item({ id: 'other', name: 'Motor elétrico', customFields: [{ id: 'manufacturer', label: 'Fabricante', value: 'Outra marca' }] })
  ], 'fabricante weg');

  assert.deepEqual(results.map(({ id }) => id), ['weg']);
});

test('finds Redler conveyor current items from name words', () => {
  const inventory = [
    item({ id: 'redler-1', name: 'CORRENTE DE REDLER', code: 'ITEM-000003', rackNumber: 'E-08', shelfNumber: 'P-02' }),
    item({ id: 'redler-2', name: 'CORRENTE DE REDLER', code: 'ITEM-000004', rackNumber: 'E-08', shelfNumber: 'P-01' })
  ];

  assert.deepEqual(filterInventoryItems(inventory, 'corrente').map(({ id }) => id), ['redler-1', 'redler-2']);
  assert.deepEqual(filterInventoryItems(inventory, 'redler').map(({ id }) => id), ['redler-1', 'redler-2']);
});

test('does not cap warehouse matches at 40 results', () => {
  const headers = ['Codigo', 'Nome', 'Quantidade'];
  const rows = Array.from({ length: 52 }, (_, index) => [
    `COR-${String(index + 1).padStart(3, '0')}`,
    `Corrente tipo ${index + 1}`,
    String(index + 1)
  ]);
  const result = createWarehouseItems(
    [['Exportado em', '10/12/2026 10:00'], [], headers, ...rows],
    [['Data do fato', 'Registrado em', 'Codigo', 'Tipo', 'Variacao', 'Motivo', 'Feito por', 'Chave da operacao']],
    [['Digitado', 'Use este termo']],
    'corrente',
    new Date('2026-12-10T13:00:00Z')
  );

  assert.equal(result.itens.length, 52);
  assert.equal(result.totalItens, 52);
});

test('extracts meaningful terms for versatile maintenance history searches', () => {
  assert.deepEqual(
    maintenanceSearchTerms('Qual foi a última caneca usada no elevador de canecas 54'),
    ['caneca', '54']
  );
});

test('keeps maintenance searches for a named machine from matching another machine number', () => {
  const machineTerms = maintenanceMachineTerms(
    'IND-BOMBA 26',
    ['IND-BOMBA 26', 'CALD-BOMBA 57']
  );

  assert.deepEqual(machineTerms, ['ind', 'bomba', '26']);
  assert.equal(matchesMaintenanceMachineTerms('CALD-BOMBA 57', '', machineTerms), false);
  assert.equal(matchesMaintenanceMachineTerms('CALD-BOMBA 57', 'IND-BOMBA 26', machineTerms), true);

  const partialMachineTerms = maintenanceMachineTerms('IND-BOMBA 26', ['CALD-BOMBA 57']);
  assert.deepEqual(partialMachineTerms, ['bomba', '26']);
  assert.equal(matchesMaintenanceMachineTerms('CALD-BOMBA 57', '', partialMachineTerms), false);
});

test('does not cap locally filtered results at 300 items', () => {
  const inventory = Array.from({ length: 325 }, (_, index) =>
    item({ id: `item-${index}`, name: `Parafuso M8 ${index}` })
  );

  assert.equal(filterInventoryItems(inventory, 'parafuso m8').length, 325);
});

test('reuses the in-memory page result for successive searches and reloads after invalidation', async () => {
  const cache = createTimedCache(120_000);
  let reads = 0;
  const loadPages = async () => {
    reads++;
    return [item()];
  };

  await Promise.all(['parafuso', 'm8', 'inox'].map(() => cache.get(loadPages)));
  assert.equal(reads, 1);
  cache.invalidate();
  await cache.get(loadPages);
  assert.equal(reads, 2);
});

test('accepts only JPEG, PNG and WebP image signatures', () => {
  assert.equal(detectAiImageMimeType(Uint8Array.from([0xff, 0xd8, 0xff, 0x00])), 'image/jpeg');
  assert.equal(detectAiImageMimeType(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), 'image/png');
  assert.equal(detectAiImageMimeType(new TextEncoder().encode('RIFFxxxxWEBP')), 'image/webp');
  assert.equal(detectAiImageMimeType(new TextEncoder().encode('GIF89a')), null);
});
