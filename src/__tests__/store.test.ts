import { createTodo, updateTodoTitle, getAllTodos } from '../store';

beforeEach(() => {
  // Clear the in-memory store before each test
  // Since the store is module-level, we need to reset it.
  // We can do this by calling getAllTodos and removing each.
  // But the store doesn't expose a clear function.
  // Instead, we can rely on the fact that each test creates its own data.
  // However, tests may interfere if they share state.
  // For simplicity, we'll just test updateTodoTitle on a fresh todo.
  // We'll create a new todo in each test.
});

describe('updateTodoTitle', () => {
  it('should update the title of an existing todo', () => {
    const todo = createTodo('Original title');
    const updated = updateTodoTitle(todo.id, 'New title');
    expect(updated).not.toBeNull();
    expect(updated!.title).toBe('New title');
    expect(updated!.id).toBe(todo.id);
  });

  it('should return null for a non-existent id', () => {
    const result = updateTodoTitle('nonexistent-id', 'Any title');
    expect(result).toBeNull();
  });

  it('should actually modify the stored todo', () => {
    const todo = createTodo('Before');
    updateTodoTitle(todo.id, 'After');
    const allTodos = getAllTodos();
    const found = allTodos.find(t => t.id === todo.id);
    expect(found).toBeDefined();
    expect(found!.title).toBe('After');
  });
});
