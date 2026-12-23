import assert from 'node:assert/strict';
import test from 'node:test';
import { canUndoMovement, inverseMovementType } from '../src/lib/movement-undo.ts';

test('stock movements can be reversed with the opposite operation', () => {
  assert.equal(inverseMovementType('entry'), 'withdrawal');
  assert.equal(inverseMovementType('withdrawal'), 'entry');
  assert.equal(canUndoMovement({ movementType: 'entry' }), true);
  assert.equal(canUndoMovement({ movementType: 'withdrawal' }), true);
});

test('item creation and deletion require a saved snapshot to be reversible', () => {
  assert.equal(canUndoMovement({ movementType: 'item_created' }), false);
  assert.equal(canUndoMovement({ movementType: 'item_deleted' }), false);
  assert.equal(canUndoMovement({ movementType: 'item_created', itemSnapshot: { name: 'Peça' } }), false);
  assert.equal(canUndoMovement({ movementType: 'item_created', itemSnapshot: { name: 'Peça', code: 'P-01' } }), true);
  assert.equal(canUndoMovement({ movementType: 'item_deleted', itemSnapshot: { name: 'Peça', code: 'P-01' } }), true);
  assert.equal(canUndoMovement({ movementType: 'item_restored', itemSnapshot: {} }), false);
});

test('a reversal event cannot itself be reversed', () => {
  assert.equal(canUndoMovement({
    movementType: 'entry',
    reversesMovementId: 'original-movement'
  }), false);
});
