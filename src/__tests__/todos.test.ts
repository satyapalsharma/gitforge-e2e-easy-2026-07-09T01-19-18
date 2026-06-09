import { addTodo, getAllTodos, completeTodo } from '../models/todo';

beforeEach(() => {
  // Clear the in-memory store between tests
  const todos = getAllTodos();
  todos.length = 0;
});

describe('Todo model', () => {
  test('addTodo creates a todo with completed set to false', () => {
    const todo = addTodo('Test');
    expect(todo.title).toBe('Test');
    expect(todo.completed).toBe(false);
    expect(todo.id).toBeDefined();
  });

  test('getAllTodos returns all added todos', () => {
    addTodo('First');
    addTodo('Second');
    const todos = getAllTodos();
    expect(todos).toHaveLength(2);
  });

  test('completeTodo marks a todo as completed', () => {
    const todo = addTodo('Task');
    const completed = completeTodo(todo.id);
    expect(completed).not.toBeNull();
    expect(completed!.completed).toBe(true);
  });

  test('completeTodo returns null for a non‑existent id', () => {
    const result = completeTodo('nonexistent');
    expect(result).toBeNull();
  });
});
