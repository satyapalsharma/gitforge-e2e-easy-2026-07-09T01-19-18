import { addTodo, listTodos, completeTodo, deleteTodo } from '../todoStore';
import { Todo } from '../types';

// Mock the 'fs' module used by todoStore
jest.mock('fs');
import fs from 'fs';
const mockedFs = jest.mocked(fs);

// In-memory store for the mock filesystem
let mockData: string | null = null;

beforeEach(() => {
  mockData = null;

  // Mock filesystem functions
  mockedFs.existsSync.mockImplementation((_path: fs.PathLike) => {
    // Always pretend the data directory (and file) exist
    return true;
  });
  mockedFs.mkdirSync.mockImplementation(() => {});
  mockedFs.readFileSync.mockImplementation((_path: fs.PathLike) => {
    if (mockData === null) {
      throw new Error('ENOENT: no such file or directory');
    }
    return mockData as any;
  });
  mockedFs.writeFileSync.mockImplementation((_path: fs.PathLike, data: string) => {
    mockData = data;
  });
});

describe('todoStore', () => {
  it('should return an empty list initially', () => {
    expect(listTodos()).toEqual([]);
  });

  it('should add a todo and return it', () => {
    const todo = addTodo('Buy milk');
    expect(todo).toMatchObject({
      title: 'Buy milk',
      completed: false,
      id: 1,
    });
  });

  it('should list the added todo', () => {
    addTodo('Test item');
    const todos = listTodos();
    expect(todos).toHaveLength(1);
    expect(todos[0].title).toBe('Test item');
  });

  it('should mark a todo as completed', () => {
    const todo = addTodo('Task');
    const completed = completeTodo(todo.id);
    expect(completed).not.toBeNull();
    expect(completed!.completed).toBe(true);
    // Verify the change persists
    const todos = listTodos();
    expect(todos[0].completed).toBe(true);
  });

  it('should return null when completing a non‑existent todo', () => {
    const result = completeTodo(999);
    expect(result).toBeNull();
  });

  it('should delete a todo', () => {
    const todo = addTodo('Delete me');
    const deleted = deleteTodo(todo.id);
    expect(deleted).toBe(true);
    expect(listTodos()).toHaveLength(0);
  });

  it('should return false when deleting a non‑existent todo', () => {
    const result = deleteTodo(999);
    expect(result).toBe(false);
  });
});
