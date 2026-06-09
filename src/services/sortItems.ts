import { Item } from '../models/Item';

export function sortItems(items: Item[], sortBy: keyof Item, order: 'asc' | 'desc'): Item[] {
  return items;
}
