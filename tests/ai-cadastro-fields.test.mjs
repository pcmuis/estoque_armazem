import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeDimensionLabel } from '../api/ai/cadastro-fields.ts';

test('uses the explicit dimension axis as the label for generic dimension labels', () => {
  assert.equal(normalizeDimensionLabel('Medidas', 'X: 40mm'), 'X');
  assert.equal(normalizeDimensionLabel('Dimensão', ' y = 20 mm'), 'Y');
});

test('keeps non-generic labels and generic labels without an explicit axis', () => {
  assert.equal(normalizeDimensionLabel('Comprimento', 'X: 40mm'), 'Comprimento');
  assert.equal(normalizeDimensionLabel('Medida', '40mm'), 'Medida');
});
