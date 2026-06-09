import { TodoItem } from '../models/todo';

export class TodoService {
  private todos: TodoItem[] = [];
  private nextId = 1;

  getAll(): TodoItem[] {
    return this.todos;
  }

  getById(id: number): TodoItem | undefined {
    return this.todos.find(todo => todo.id === id);
  }

  create(title: string, description?: string): TodoItem {
    const now = new Date();
    const todo: TodoItem = {
      id: this.nextId++,
      title,
      description,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    this.todos.push(todo);
    return todo;
  }

  update(id: number, updates: Partial<Pick<TodoItem, 'title' | 'description' | 'completed'>>): TodoItem | undefined {
    const todo = this.getById(id);
    if (!todo) return undefined;

    if (updates.title !== undefined) todo.title = updates.title;
    if (updates.description !== undefined) todo.description = updates.description;
    if (updates.completed !== undefined) todo.completed = updates.completed;
    todo.updatedAt = new Date();
    return todo;
  }

  delete(id: number): boolean {
    const index = this.todos.findIndex(todo => todo.id === id);
    if (index === -1) return false;
    this.todos.splice(index, 1);
    return true;
  }

  // NEW: Search by title substring (case-insensitive)
  search(query: string): TodoItem[] {
    if (!query) return this.todos; // empty query returns all, but typical behavior maybe empty array? We'll return all.
    const lowerQuery = query.toLowerCase();
    return this.todos.filter(todo =>
      todo.title.toLowerCase().includes(lowerQuery)
    );
  }
}
