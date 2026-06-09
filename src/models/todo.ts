import { v4 as uuidv4 } from 'uuid';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

// In-memory store
const todos: Todo[] = [];

export function getAllTodos(): Todo[] {
  return todos;
}

export function addTodo(title: string): Todo {
  const newTodo: Todo = {
    id: uuidv4(),
    title,
    completed: false,
  };
  todos.push(newTodo);
  return newTodo;
}

export function completeTodo(id: string): Todo | null {
  const todo = todos.find(t => t.id === id);
  if (!todo) {
    return null;
  }
  todo.completed = true;
  return todo;
}
