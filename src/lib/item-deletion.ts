export function createItemDeletionEventId(itemId: string, deletionVersion = '0') {
  return `item_deleted_${itemId}_${deletionVersion}`;
}
