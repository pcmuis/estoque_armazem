import assert from 'node:assert/strict';
import test from 'node:test';
import { detectAiImageMimeType } from '../api/_lib/ai-image.ts';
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
