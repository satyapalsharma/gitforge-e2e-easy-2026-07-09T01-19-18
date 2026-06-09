import { promises as fs } from 'fs';
import path from 'path';
import { Todo } from './types';

const DATA_DIR = path.join(__dirname, '..', 'data');
const FILE_PATH = path.join(DATA_DIR, 'todos.json');

/**
 * Save the provided list of todos to the JSON file.
 */
export async function saveTodos(todos: Todo[]): Promise<void> {
  // Ensure the directory exists (creates it if necessary)
  await fs.mkdir(DATA_DIR, { recursive: true });
  const json = JSON.stringify(todos, null, 2);
  await fs.writeFile(FILE_PATH, json, 'utf-8');
}

/**
 * Load todos from the JSON file. If the file does not exist, return an empty array.
 */
export async function loadTodos(): Promise<Todo[]> {
  try {
    const data = await fs.readFile(FILE_PATH, 'utf-8');
    return JSON.parse(data) as Todo[];
  } catch (error) {
    // If the file does not exist, return an empty list
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}
