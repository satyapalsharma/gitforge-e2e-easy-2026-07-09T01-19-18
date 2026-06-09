import { Item } from '../models/Item';

export function addItem(item: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>): Item {
  return {
    id: 0,
    title: item.title,
    description: item.description,
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
