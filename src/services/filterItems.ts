import { Item } from '../models/Item';

export function filterItems(items: Item[], predicate: (item: Item) => boolean): Item[] {
  return items;
}
