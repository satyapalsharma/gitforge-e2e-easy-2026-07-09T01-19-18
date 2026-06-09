import { Item } from '../models/Item';
import * as fs from 'fs';
import * as path from 'path';

const DATA_FILE = path.join(__dirname, '../../data/todos.json');

export function readItems(): Item[] {
  return [];
}

export function writeItems(items: Item[]): void {
  // placeholder
}
