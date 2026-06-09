import * as fs from 'fs';
import * as path from 'path';

const DB_PATH = path.join(process.cwd(), 'todos.json');

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export function readTodos(): Todo[] {
  try {
    const data = fs.readFileSync(DB_PATH, { encoding: 'utf-8' });
    return JSON.parse(data) as Todo[];
  } catch (err: any) {
    if (err.code === 'ENOENT' || (err.message && err.message.includes('ENOENT'))) {
      return [];
    }
    throw err;
  }
}

export function writeTodos(todos: Todo[]): void {
  const data = JSON.stringify(todos, null, 2);
  fs.writeFileSync(DB_PATH, data);
}

export function addTodo(title: string): Todo {
  const todos = readTodos();
  const id = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1;
  const todo: Todo = { id, title, completed: false };
  todos.push(todo);
  writeTodos(todos);
  return todo;
}

export function listTodos(): Todo[] {
  return readTodos();
}

export function completeTodo(id: number): Todo | null {
  const todos = readTodos();
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    return null;
  }
  todo.completed = true;
  writeTodos(todos);
  return todo;
}

export function deleteTodo(id: number): boolean {
  const todos = readTodos();
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    return false;
  }
  todos.splice(index, 1);
  writeTodos(todos);
  return true;
}
