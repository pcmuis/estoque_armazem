import type { StockMovement } from './types';

export function inverseMovementType(
  movementType: StockMovement['movementType']
): 'entry' | 'withdrawal' | null {
  if (movementType === 'entry') return 'withdrawal';
  if (movementType === 'withdrawal') return 'entry';
  return null;
}

export function canUndoMovement(
  movement: Pick<StockMovement, 'movementType' | 'itemSnapshot' | 'reversesMovementId'>
) {
  if (movement.reversesMovementId) return false;
  if (inverseMovementType(movement.movementType)) return true;
  const hasItemSnapshot = typeof movement.itemSnapshot?.name === 'string' &&
    typeof movement.itemSnapshot.code === 'string';
  return (movement.movementType === 'item_created' || movement.movementType === 'item_deleted') &&
    hasItemSnapshot;
}
