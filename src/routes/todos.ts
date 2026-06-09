import { Router, Request, Response } from 'express';
import { getAllTodos, getTodoById, createTodo, updateTodoTitle } from '../store';

const router = Router();

// GET /todos
router.get('/', (_req: Request, res: Response) => {
  const todos = getAllTodos();
  res.json(todos);
});

// POST /todos
router.post('/', (req: Request, res: Response) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'Title is required' });
  }
  const todo = createTodo(title);
  res.status(201).json(todo);
});

// PUT /todos/:id – Edit the title of an existing todo
router.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'Title is required' });
  }
  const updated = updateTodoTitle(id, title);
  if (!updated) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  res.json(updated);
});

export default router;
