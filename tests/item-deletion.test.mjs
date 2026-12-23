import assert from 'node:assert/strict';
import test from 'node:test';
import { createItemDeletionEventId } from '../src/lib/item-deletion.ts';

test('deletion event IDs match the current version and remain unique after restoration', () => {
  assert.equal(createItemDeletionEventId('item-1'), 'item_deleted_item-1_0');
  assert.equal(createItemDeletionEventId('item-1', '1'), 'item_deleted_item-1_1');
  assert.notEqual(createItemDeletionEventId('item-1'), createItemDeletionEventId('item-1', '1'));
});
