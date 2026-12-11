import assert from 'node:assert/strict';
import test from 'node:test';
import {
  normalizeExpandedTerms,
  shouldExpandQuery,
  shouldReturnAllWarehouseMatches
} from '../api/_lib/ai-query.ts';

test('expands empty and weak matches, but keeps exact, strong, and status-only searches direct', () => {
  assert.equal(shouldExpandQuery(['bomba', 'agua'], []), true);
  assert.equal(shouldExpandQuery(['bomba', 'agua'], [{ pontuacao: 1 }]), true);
  assert.equal(shouldExpandQuery(['bomba', 'agua'], [{ pontuacao: 2 }]), false);
  assert.equal(shouldExpandQuery(['codigo'], [], true), false);
  assert.equal(shouldExpandQuery(['zerado'], []), false);
});

test('lists all warehouse matches for short consultation searches, not for stock actions', () => {
  assert.equal(shouldReturnAllWarehouseMatches('corrente', 'consultar'), true);
  assert.equal(shouldReturnAllWarehouseMatches('corrente de redler', 'consultar'), true);
  assert.equal(shouldReturnAllWarehouseMatches('qual foi a última corrente usada', 'consultar'), false);
  assert.equal(shouldReturnAllWarehouseMatches('corrente', 'retirar'), false);
});

test('normalizes and bounds Gemini terms without duplicating query or generic words', () => {
  assert.deepEqual(normalizeExpandedTerms({
    termos: ['rolamento', 'ÓLEO hidráulico', 'rolamento', 'estoque', 'item', 'x', 42]
  }, 'Bomba óleo'), ['rolamento', 'hidraulico']);
});

test('rejects malformed expansion responses', () => {
  assert.equal(normalizeExpandedTerms({ terms: ['rolamento'] }, 'bomba'), null);
});
