import type { InventoryItem } from './types';

type SearchableItem = Pick<InventoryItem,
  'name' | 'code' | 'description' | 'category' | 'unit' | 'rackNumber' | 'shelfNumber' | 'locationNote' | 'customFields'> &
  Partial<Pick<InventoryItem, 'searchText'>>;

export function normalizeSearchText(value: string) {
  return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
}

export function getItemSearchText(item: SearchableItem) {
  return normalizeSearchText([
    item.name, item.code, item.description, item.category, item.unit,
    item.rackNumber, item.shelfNumber, item.locationNote,
    ...(Array.isArray(item.customFields) ? item.customFields.flatMap((field) => [field.label, field.value]) : [])
  ].join(' '));
}

export function filterInventoryItems<T extends SearchableItem>(source: T[], term: string) {
  const normalized = normalizeSearchText(term);
  const words = normalized.split(/\s+/).filter(Boolean);
  if (!words.length) return [...source];
  const exactCode = normalizeSearchText(term);
  const firstWord = words[0];
  return source
    .filter((item) => {
      const searchText = item.searchText
        ? normalizeSearchText(item.searchText)
        : getItemSearchText(item);
      return words.every((word) => searchText.includes(word));
    })
    .sort((left, right) => {
      const leftExact = normalizeSearchText(left.code) === exactCode;
      const rightExact = normalizeSearchText(right.code) === exactCode;
      if (leftExact !== rightExact) return leftExact ? -1 : 1;
      const leftName = normalizeSearchText(left.name);
      const rightName = normalizeSearchText(right.name);
      const leftRank = leftName.startsWith(firstWord) ? 0 : leftName.includes(firstWord) ? 1 : 2;
      const rightRank = rightName.startsWith(firstWord) ? 0 : rightName.includes(firstWord) ? 1 : 2;
      return leftRank - rightRank || left.name.localeCompare(right.name, 'pt-BR', { numeric: true, sensitivity: 'base' });
    });
}
