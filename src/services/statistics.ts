import { Item } from '../models/Item';

export interface Statistics {
  total: number;
  completed: number;
  incomplete: number;
}

export function getStatistics(items: Item[]): Statistics {
  return {
    total: 0,
    completed: 0,
    incomplete: 0,
  };
}
