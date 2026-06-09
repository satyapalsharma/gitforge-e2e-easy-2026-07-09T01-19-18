import express from 'express';
import todosRouter from './routes/todos';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/todos', todosRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
