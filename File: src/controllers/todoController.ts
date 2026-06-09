import { Request, Response } from 'express';
import { TodoService } from '../services/todoService';

const todoService = new TodoService();

export function getAllTodos(req: Request, res: Response): void {
  const todos = todoService.getAll();
  res.json(todos);
}

export function getTodoById(req: Request, res: Response): void {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: 'Invalid id' });
    return;
  }
  const todo = todoService.getById(id);
  if (!todo) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.json(todo);
}

export function createTodo(req: Request, res: Response): void {
  const { title, description } = req.body;
  if (!title || typeof title !== 'string') {
    res.status(400).json({ error: 'Title is required and must be a string' });
    return;
  }
  const todo = todoService.create(title, description);
  res.status(201).json(todo);
}

export function updateTodo(req: Request, res: Response): void {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: 'Invalid id' });
    return;
  }
  const updates = req.body;
  if (typeof updates !== 'object' || Array.isArray(updates)) {
    res.status(400).json({ error: 'Invalid updates' });
    return;
  }
  const updated = todoService.update(id, updates);
  if (!updated) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.json(updated);
}

export function deleteTodo(req: Request, res: Response): void {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: 'Invalid id' });
    return;
  }
  const deleted = todoService.delete(id);
  if (!deleted) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.status(204).send();
}

// NEW: Search todos by title substring
export function searchTodos(req: Request, res: Response): void {
  const query = req.query.q as string | undefined;
  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    // If no query provided, maybe return all or empty; we'll return all.
    // For clarity, we'll treat empty as all (matches service.search behavior)
    // But we'll just call the method with an empty string, which returns all.
  }
  const results = todoService.search(query || '');
  res.json(results);
}
