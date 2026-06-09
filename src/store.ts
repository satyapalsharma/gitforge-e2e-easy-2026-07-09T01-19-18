import { promises as fs } from 'fs';
import path from 'path';
import { Todo } from './types';

const DATA_DIR = path.join(__dirname, '..', 'data');
const FILE_PATH = path.join(DATA_DIR, 'todos.json');

/**
 * In‑memory store of todos. Automatically loaded from / saved to JSON file.
 */
export class TodoStore {
  private todos: Todo[] = [];

  constructor() {
    this.loadFromFile();
  }

  /**
   * Load todos from the JSON file.
   */
  async loadFromFile(): Promise<void> {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      const data = await fs.readFile(FILE_PATH, 'utf-8');
      this.todos = JSON.parse(data) as Todo[];
    } catch (error: unknown) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        this.todos = [];
      } else {
        throw error;
      }
    }
  }

  /**
   * Save the current todos to the JSON file.
   */
  async saveToFile(): Promise<void> {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const json = JSON.stringify(this.todos, null, 2);
    await fs.writeFile(FILE_PATH, json, 'utf-8');
  }

  getAll(): Todo[] {
    return this.todos;
  }

  getById(id: string): Todo | undefined {
    return this.todos.find(t => t.id === id);
  }

  add(title: string): Todo {
    const newTodo: Todo = {
      id: this.generateId(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    this.todos.push(newTodo);
    // Save asynchronously (fire and forget)
    this.saveToFile().catch(console.error);
    return newTodo;
  }

  update(id: string, partial: Partial<Todo>): Todo | null {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      return null;
    }
    Object.assign(todo, partial);
    this.saveToFile().catch(console.error);
    return todo;
  }

  remove(id: string): boolean {
    const index = this.todos.findIndex(t => t.id === id);
    if (index === -1) {
      return false;
    }
    this.todos.splice(index, 1);
    this.saveToFile().catch(console.error);
    return true;
  }

  private generateId(): string {
    return (Math.random() + 1).toString(36).substring(2, 10);
  }
}

// Singleton store instance
const store = new TodoStore();

/**
 * Create a new todo with the given title.
 */
export function createTodo(title: string): Todo {
  return store.add(title);
}

/**
 * Update the title of a todo identified by id.
 * Returns the updated todo, or null if not found.
 */
export function updateTodoTitle(id: string, title: string): Todo | null {
  return store.update(id, { title });
}

/**
 * Get all todos.
 */
export function getAllTodos(): Todo[] {
  return store.getAll();
}
