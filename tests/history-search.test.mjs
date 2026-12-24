import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  createMaintenanceQueryMatcher,
  maintenanceTokens,
  searchMaintenanceHistoryRows
} from '../api/_lib/history-query.ts';
import {
  historicoCompleto,
  historicoTrecho,
  historicoHeaders,
  linhaElevador3
} from '../test/fixtures/historico.ts';

test('normalizes leading zeroes, ignored words, plurals and short valid numbers', () => {
  const bearing = searchMaintenanceHistoryRows(historicoTrecho, 'rolamento resfriador 1');
  const result = searchMaintenanceHistoryRows(historicoTrecho, 'resfriador esteira 01');

  assert.equal(bearing.totalFound, 1);
  assert.equal(bearing.records[0].pieceName, 'ROLAMENTO 6205 ZZ C3 SKF FAG NSK');
  assert.equal(result.totalFound, 6);
  assert.deepEqual(result.termsUsed, ['resfriador', 'esteira', '1']);
  assert.equal(result.records[0].usedAt, '19/11/2026');
});

test('requires every search term while matching across all history fields', () => {
  const result = searchMaintenanceHistoryRows(historicoTrecho, 'rolamento resfriador de esteira 1');

  assert.equal(result.totalFound, 1);
  assert.equal(result.records[0].pieceName, 'ROLAMENTO 6205 ZZ C3 SKF FAG NSK');
  assert.deepEqual(result.termsUsed, ['rolamento', 'resfriador', 'esteira', '1']);
  assert.deepEqual(result.partials.map(({ missingTerm }) => missingTerm), Array(5).fill('rolamento'));
});

test('uses the requested abbreviations on query and row tokens', () => {
  const bolts = searchMaintenanceHistoryRows(historicoTrecho, 'parafuso resfriador');
  const nut = searchMaintenanceHistoryRows(historicoTrecho, 'porca resfriador');
  const bearing = searchMaintenanceHistoryRows(historicoTrecho, 'rolamento 6205');

  assert.equal(bolts.totalFound, 2);
  assert.deepEqual(bolts.records.map(({ pieceName }) => pieceName), [
    'PARAF SEXT 5/16',
    'PARAF SEXT GALV 3/8'
  ]);
  assert.equal(nut.totalFound, 1);
  assert.equal(nut.records[0].pieceName, 'PORCA SEXT GALV 5/16');
  assert.equal(bearing.totalFound, 1);
  assert.equal(bearing.records[0].pieceName, 'ROLAMENTO 6205 ZZ C3 SKF FAG NSK');
});

test('normalizes every configured abbreviation consistently and expands plural forms', () => {
  const matcher = createMaintenanceQueryMatcher('paraf sext galv rolam acionac mot rolamentos');
  const rowTokens = maintenanceTokens('parafuso sextavado galvanizado rolamento acionamento motor');

  assert.deepEqual(matcher.termsUsed, [
    'parafuso', 'sextavado', 'galvanizado', 'rolamento', 'acionamento', 'motor'
  ]);
  assert.ok(matcher.terms.every((term) => matcher.matches(term, rowTokens)));
});

test('uses synonyms from the optional Sinonimos sheet', () => {
  const result = searchMaintenanceHistoryRows(historicoTrecho, 'bearing 6205', [
    ['Digitado', 'Use este termo'],
    ['bearing', 'rolamento']
  ]);

  assert.equal(result.totalFound, 1);
  assert.equal(result.records[0].pieceName, 'ROLAMENTO 6205 ZZ C3 SKF FAG NSK');
});

test('reports absent terms and does not match a one-digit term inside a larger number', () => {
  const noMatch = searchMaintenanceHistoryRows(historicoTrecho, 'resfriador 2');
  const onlyLargeNumber = searchMaintenanceHistoryRows([
    historicoHeaders,
    ['ELEVADOR 152', '', 'ELEV-152', 'CORREIA', '19/11/2026', 'Inspeção']
  ], 'elevador 1');

  assert.equal(noMatch.totalFound, 0);
  assert.deepEqual(noMatch.termsNotFound, ['2']);
  assert.equal(noMatch.partials[0].missingTerm, '2');
  assert.equal(onlyLargeNumber.totalFound, 0);
  assert.deepEqual(onlyLargeNumber.termsNotFound, ['1']);
});

test('keeps machine terms in searches and returns no terms for stopword-only input', () => {
  const machineResult = searchMaintenanceHistoryRows(
    [historicoHeaders, linhaElevador3],
    'elevador 3'
  );
  const empty = searchMaintenanceHistoryRows(historicoTrecho, 'de do');

  assert.equal(machineResult.totalFound, 1);
  assert.equal(machineResult.records[0].machineNew, 'ELEVADOR 3');
  assert.deepEqual(empty.termsUsed, []);
  assert.deepEqual(empty.records, []);
  assert.deepEqual(empty.warnings, ['Digite o nome da peça ou da máquina']);
});

test('filters requested pieces within the matching machine, not by work-order text', () => {
  const rows = [
    historicoHeaders,
    ['ELEVADOR PRATA', '', 'CAN-1', 'CANECA DO ELEVADOR', '19/11/2026', 'Troca da caneca'],
    ['ELEVADOR PRATA', '', 'ROL-1', 'ROLAMENTO', '18/11/2026', 'Revisão após troca da caneca'],
    ['ELEVADOR PRATA', '', 'CAN-2', 'CANECA GUIA', '17/11/2026', 'Troca da caneca'],
    ['ELEVADOR AZUL', '', 'CAN-3', 'CANECA DO ELEVADOR', '16/11/2026', 'Troca da caneca']
  ];

  const pieceSearch = searchMaintenanceHistoryRows(rows, 'CANECA DO ELEVADOR PRATA');
  const machineSearch = searchMaintenanceHistoryRows(rows, 'ELEVADOR PRATA');

  assert.deepEqual(pieceSearch.records.map(({ pieceCode }) => pieceCode), ['CAN-1', 'CAN-2']);
  assert.equal(machineSearch.totalFound, 3);
});

test('returns every matching fixture row in date order and gives precise partials', () => {
  const result = searchMaintenanceHistoryRows(historicoCompleto, 'rolamento resfriador de esteira 1');

  assert.equal(result.totalFound, 3);
  assert.deepEqual(result.records.map(({ usedAt }) => usedAt), [
    '19/11/2026',
    '12/11/2026',
    '11/11/2026'
  ]);
});

test('returns at most 500 records while preserving the full match count', () => {
  const rows = [
    historicoHeaders,
    ...Array.from({ length: 501 }, (_, index) => [
      'ELEVADOR 3', '', `CODE-${index}`, 'ROLAMENTO', '19/11/2026', 'Manutenção'
    ])
  ];
  const result = searchMaintenanceHistoryRows(rows, 'elevador rolamento 3');

  assert.equal(result.records.length, 500);
  assert.equal(result.totalFound, 501);
});

test('rewrites the public history GET path to the authenticated existing function', () => {
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

  assert.ok(config.rewrites.some(({ source, destination }) =>
    source === '/api/historico/buscar' && destination === '/api/ai/buscar'
  ));
});

test('rewrites image and employee deletion paths to the shared deletion function', () => {
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

  for (const source of ['/api/images/delete', '/api/employees/delete']) {
    assert.ok(config.rewrites.some((rewrite) =>
      rewrite.source === source && rewrite.destination === '/api/delete'
    ));
  }
});
