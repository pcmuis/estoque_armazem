import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  buildLiveStockResults,
  geminiHistoryLiveSetup,
  geminiLiveSetup,
  geminiLiveModels,
  geminiLiveSetupForModel,
  geminiLiveReserveModel
} from '../api/_lib/gemini-live.ts';
import { shouldFailOverGemini, textModelCandidates } from '../api/_lib/gemini-models.ts';

test('limits the Live session to a single read-only stock search tool', () => {
  const declarations = geminiLiveSetup.tools.flatMap(({ functionDeclarations }) => functionDeclarations);

  assert.equal(geminiLiveSetup.model, 'models/gemini-4-live');
  assert.deepEqual(declarations.map(({ name }) => name), ['buscar_estoque']);
  assert.match(geminiLiveSetup.systemInstruction.parts[0].text, /somente.*estoque/i);
  assert.match(geminiLiveSetup.systemInstruction.parts[0].text, /Não faça nem afirme.*alterações/i);
  assert.equal(geminiLiveReserveModel, 'gemini-3.8-live');
  assert.equal(geminiLiveSetupForModel(geminiLiveReserveModel).model, 'models/gemini-3.8-live');
  assert.deepEqual(geminiLiveModels(), ['gemini-4-live', 'gemini-3.8-live']);
  assert.deepEqual(geminiLiveModels(true), ['gemini-3.8-live']);
});

test('the history Live setup uses the deterministic history search and sheet synonyms', () => {
  const declarations = geminiHistoryLiveSetup.tools.flatMap(({ functionDeclarations }) => functionDeclarations);

  assert.deepEqual(declarations.map(({ name }) => name), ['buscar_historico']);
  assert.match(geminiHistoryLiveSetup.systemInstruction.parts[0].text, /sinônimos e abreviações da planilha/i);
  assert.match(geminiHistoryLiveSetup.systemInstruction.parts[0].text, /somente os registros retornados/i);
});

test('normal warehouse consultations do not render duplicate AI stock sections', () => {
  const app = readFileSync(new URL('../src/App.svelte', import.meta.url), 'utf8');

  assert.doesNotMatch(app, /<h2>Resultados completos do almoxarifado<\/h2>/);
  assert.doesNotMatch(app, /Os resultados completos do almoxarifado aparecem abaixo/);
  assert.doesNotMatch(app, /Consultando IA|Preparando busca com Gemini|Não encontrei itens correspondentes/);
  assert.match(app, /\{#if warehouseAiSearch\?\.mode === 'ai' && \(warehouseAiSearch\.intencao === 'retirar' \|\| warehouseAiSearch\.intencao === 'entrada'\)\}/);
});

test('selects Gemini text and Live reserves only after provider failures', () => {
  assert.deepEqual(textModelCandidates('models/gemini-3.5-flash-lite'), [
    'gemini-3.5-flash-lite',
    'gemini-3.1-flash-lite'
  ]);
  assert.deepEqual(textModelCandidates('gemini-3.1-flash-lite'), ['gemini-3.1-flash-lite']);
  assert.equal(shouldFailOverGemini(Object.assign(new Error('quota'), { status: 429 })), true);
  assert.equal(shouldFailOverGemini(Object.assign(new Error('unavailable'), { status: 503 })), true);
  assert.equal(shouldFailOverGemini(new Error('network failure')), true);
  assert.equal(shouldFailOverGemini(Object.assign(new Error('unsupported model'), { status: 403 })), true);
  assert.equal(shouldFailOverGemini(Object.assign(new Error('bad request'), { status: 400 })), true);
  assert.equal(shouldFailOverGemini(Object.assign(new Error('invalid key'), { status: 401 })), false);
});

test('returns only bounded stock fields and never includes photo URLs or private metadata', () => {
  const results = buildLiveStockResults(
    [{
      codigo: 'A-1',
      nome: 'Parafuso M8',
      quantidadeExportada: 5,
      variacao: 0,
      quantidadeAtual: 5,
      situacao: 'Disponível',
      duplicado: false,
      colunas: [
        { nome: 'Nome', valor: 'Parafuso M8' },
        { nome: 'Estante', valor: 'A2' },
        { nome: 'Unidade', valor: 'UN' },
        { nome: 'Descrição', valor: 'Inox' }
      ],
      pontuacao: 2
    }],
    [{
      fonte: 'site',
      id: 'item-1',
      codigo: 'B-1',
      nome: 'Porca M8',
      descricao: 'Inox',
      categoria: 'Fixadores',
      camposPersonalizados: [{ rotulo: 'Fabricante', valor: 'Marca' }],
      estante: 'B1',
      prateleira: '2',
      localizacaoComplementar: '',
      quantidade: 3,
      unidade: 'UN',
      estoqueMinimo: 1,
      situacao: 'Disponível',
      fotos: [{ indice: 0, chave: 'items/item-1/foto.webp', url: 'https://private.example/foto.webp', especificacoes: null, lidoEm: null }],
      camposModelo: { nome: 'Porca M8', createdByUid: 'private-user' },
      pontuacao: 4
    }]
  );

  assert.deepEqual(results.map(({ codigo }) => codigo), ['B-1', 'A-1']);
  assert.equal(results[0].localizacao, 'B1 · 2');
  assert.equal(results[1].localizacao, 'A2');
  assert.equal(JSON.stringify(results).includes('private.example'), false);
  assert.equal(JSON.stringify(results).includes('private-user'), false);
  assert.equal(JSON.stringify(results).includes('fotos'), false);
});

test('caps the number of stock candidates returned to Live', () => {
  const candidates = Array.from({ length: 12 }, (_, index) => ({
    codigo: `A-${index}`,
    nome: `Item ${index}`,
    quantidadeExportada: index,
    variacao: 0,
    quantidadeAtual: index,
    situacao: 'Disponível',
    duplicado: false,
    colunas: [{ nome: 'Nome', valor: `Item ${index}` }],
    pontuacao: index
  }));

  const results = buildLiveStockResults(candidates, []);

  assert.equal(results.length, 10);
  assert.equal(results[0].codigo, 'A-11');
  assert.equal('pontuacao' in results[0], false);
});

test('keeps deployable Vercel API functions within the Hobby plan limit', () => {
  function countFunctions(directory) {
    return readdirSync(directory, { withFileTypes: true }).reduce((total, entry) => {
      if (entry.isDirectory()) {
        return total + (entry.name.startsWith('_') ? 0 : countFunctions(new URL(`${entry.name}/`, directory)));
      }
      return total + Number(entry.isFile() && entry.name.endsWith('.ts'));
    }, 0);
  }

  assert.ok(countFunctions(new URL('../api/', import.meta.url)) <= 12);
});
