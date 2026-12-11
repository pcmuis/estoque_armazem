import assert from 'node:assert/strict';
import test from 'node:test';
import { createWarehouseItems } from '../api/_lib/almox-data.ts';
import { matchWarehouseItems } from '../api/_lib/search-match.ts';

const headers = [
  'Codigo', 'Nome', 'Descricao', 'Categoria', 'Especificacoes',
  'Quantidade', 'Estante', 'Prateleira', 'Unidade'
];

const rows = [
  ['ALM-0001', 'ROLAMENTO 6205 ZZ C3 SKF FAG NSK', '', 'Rolamentos', '', '3', '2', '1', 'UN'],
  ['ALM-0002', 'PARAFUSO SEXTAVADO 5/16 X 4 GALVANIZADO', '', 'Fixadores', '', '0', '1', '3', 'UN'],
  ['ALM-0003', 'MOTOR ELETRICO 2 CV 220V 4 POLOS', '', 'Motor', '', '2', '3', '2', 'UN'],
  ['ALM-0004', 'TELA P/ RESFRIADOR 152,6 CM', '', 'Telas', '', '1', '2', '4', 'UN'],
  ['ALM-0005', 'ROLAMENTO 6204 2RS', '', 'Rolamentos', '', '10', '2', '1', 'UN'],
  ['ALM-0012', 'CORREIA TRANSPORTADORA 1200 MM', '', 'Correias', '', '4', '1', '1', 'UN'],
  ['ALM-0101', 'ROLAMENTO 6205 ZZ', '', 'Rolamentos', '', '6', '1', '2', 'UN']
];

const synonyms = [['Digitado', 'Use este termo']];
const exportRows = (items = rows, columns = headers) => [
  ['Exportado em', '10/12/2026 10:00'],
  [],
  columns,
  ...items
];
const adjustmentHeader = [['Data do fato', 'Registrado em', 'Codigo', 'Tipo', 'Variacao', 'Motivo']];
const exportDate = new Date('2026-12-10T13:00:00.000Z');

function search(query, adjustments = adjustmentHeader, items = rows, columns = headers, synonymRows = synonyms) {
  return createWarehouseItems(exportRows(items, columns), adjustments, synonymRows, query, exportDate);
}

function codes(result) {
  return result.itens.map(({ codigo }) => codigo);
}

test('matches column qualifiers only against their respective column', () => {
  assert.deepEqual(codes(search('estante 2')), ['ALM-0001', 'ALM-0004', 'ALM-0005']);
  assert.deepEqual(codes(search('prateleira 3')), ['ALM-0002']);
  assert.deepEqual(codes(search('rolamento estante 1')), ['ALM-0101']);
});

test('matches all item terms with normalized plurals and numeric tokens', () => {
  assert.deepEqual(codes(search('rolamento 6205')), ['ALM-0001', 'ALM-0101']);
  assert.deepEqual(codes(search('rolamentos')), ['ALM-0001', 'ALM-0005', 'ALM-0101']);
  assert.deepEqual(codes(search('parafusos')), ['ALM-0002']);
  assert.deepEqual(codes(search('1')), [
    'ALM-0001', 'ALM-0002', 'ALM-0004', 'ALM-0005', 'ALM-0012', 'ALM-0101'
  ]);
});

test('matches dimensions and compact number-unit forms', () => {
  assert.deepEqual(codes(search('5/16')), ['ALM-0002']);
  assert.deepEqual(codes(search('220v')), ['ALM-0003']);
  assert.deepEqual(codes(search('220 v')), ['ALM-0003']);
  const dimensionRows = [['ALM-0008', 'MANGUEIRA 3/8 X 3/4', '', 'Hidraulica', '', '2', '4', '3', 'UN']];
  assert.deepEqual(codes(search('3/8x3/4', adjustmentHeader, dimensionRows)), ['ALM-0008']);
  const specificationHeaders = [...headers];
  const specificationRows = [['ALM-0009', 'MANGUEIRA', '', 'Hidraulica', '3/8 X 3/4', '2', '4', '3', 'UN']];
  assert.deepEqual(codes(search('especificações 3/8x3/4', adjustmentHeader, specificationRows, specificationHeaders)), ['ALM-0009']);
});

test('matches current stock situation and applies adjustments after export date', () => {
  assert.deepEqual(codes(search('zerado')), ['ALM-0002']);
  assert.deepEqual(codes(search('negativo')), []);
  const adjustments = [
    ...adjustmentHeader,
    ['2026-12-11T00:00:00Z', '', 'ALM-0001', 'retirada', '-3', ''],
    ['2026-12-11T00:00:00Z', '', 'ALM-0002', 'entrada', '2', '']
  ];
  assert.deepEqual(codes(search('zerado', adjustments)), ['ALM-0001']);
  assert.deepEqual(codes(search('rolamento zerado', adjustments)), ['ALM-0001']);
});

test('returns typo suggestions and reports terms with no matching item', () => {
  const typo = search('rolamnto');
  assert.deepEqual(codes(typo), []);
  assert.deepEqual(typo.termosNaoEncontrados, ['rolamnto']);
  assert.deepEqual(typo.sugestoes, ['rolamento']);
  const missing = search('esteira 1');
  assert.deepEqual(codes(missing), []);
  assert.deepEqual(missing.termosNaoEncontrados, ['esteira']);
});

test('recognizes exact codes without matching a one-digit query against codes', () => {
  assert.deepEqual(codes(search('ALM-0001')), ['ALM-0001']);
  assert.equal(search('ALM-0001').itens[0].encontradoEm.includes('Código'), true);
  assert.deepEqual(codes(search('ALM-0001 rolamento')), ['ALM-0001']);
  assert.equal(search('1').itens.some(({ codigo }) => codigo === 'ALM-0003'), false);
});

test('returns the recognized terms, total, and fields that matched', () => {
  const result = search('rolamento 6205');
  assert.equal(result.totalEncontrados, 2);
  assert.deepEqual(result.termosUsados, ['rolamento', '6205']);
  assert.deepEqual(result.itens[0].encontradoEm, ['Nome', 'Categoria']);
});

test('returns an instruction when only ignored words were entered', () => {
  const result = search('de do');
  assert.equal(result.totalEncontrados, 0);
  assert.deepEqual(result.termosUsados, []);
  assert.match(result.mensagemSemResultado, /Digite o nome da peça ou da máquina/);
});

test('supports low-stock searches only when a minimum-stock column exists', () => {
  const resultWithoutMinimum = search('baixo');
  assert.equal(resultWithoutMinimum.totalEncontrados, 0);
  assert.match(resultWithoutMinimum.avisos.join(' '), /não tem coluna de estoque mínimo/);

  const minimumHeaders = [...headers, 'Estoque minimo'];
  const minimumRows = rows.map((row) => [...row, row[0] === 'ALM-0001' ? '4' : '0']);
  assert.deepEqual(codes(search('rolamento baixo', adjustmentHeader, minimumRows, minimumHeaders)), ['ALM-0001']);
});

test('applies the Sinonimos sheet to query words and item fields', () => {
  const row = [['ALM-0009', 'ESTEIRA TRANSPORTADORA', '', 'Correias', '', '1', '1', '1', 'UN']];
  const synonymRows = [['Digitado', 'Use este termo'], ['correia', 'esteira']];
  assert.deepEqual(codes(search('correia', adjustmentHeader, row, headers, synonymRows)), ['ALM-0009']);
  const reverseSynonymRows = [['Digitado', 'Use este termo'], ['correia', 'esteira']];
  const reverseItem = [['ALM-0010', 'CORREIA TRANSPORTADORA', '', 'Correias', '', '1', '1', '1', 'UN']];
  assert.deepEqual(codes(search('esteira', adjustmentHeader, reverseItem, headers, reverseSynonymRows)), ['ALM-0010']);
});

test('uses the shared matcher to keep normal and AI candidate filtering identical', () => {
  const normal = search('rolamento estante 1');
  const candidates = rows.map((row) => ({
    codigo: row[0],
    colunas: headers.map((nome, index) => ({ nome, valor: row[index] })),
    quantidadeAtual: Number(row[5])
  }));
  const ai = matchWarehouseItems('rolamento estante 1', candidates, headers, synonyms);
  assert.deepEqual(ai.correspondencias.map(({ item }) => item.codigo), codes(normal));
});
