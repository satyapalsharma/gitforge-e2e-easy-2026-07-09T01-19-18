import { addTodo, listTodos, completeTodo, deleteTodo } from './todoStore';

function printHelp(): void {
  console.log(`
Usage:
  todo add <title>          Add a new todo
  todo list                 List all todos
  todo complete <id>        Mark a todo as completed
  todo delete <id>          Delete a todo
  todo help                 Show this help
`);
}

function main(): void {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    printHelp();
    return;
  }

  const command = args[0].toLowerCase();

  switch (command) {
    case 'add': {
      const title = args.slice(1).join(' ');
      if (!title) {
        console.error('Error: Title is required for add command.');
        process.exit(1);
      }
      const todo = addTodo(title);
      console.log(`Added todo: "${todo.title}" (id: ${todo.id})`);
      break;
    }
    case 'list': {
      const todos = listTodos();
      if (todos.length === 0) {
        console.log('No todos found.');
      } else {
        console.log('Todos:');
        todos.forEach(t => {
          const status = t.completed ? '[x]' : '[ ]';
          console.log(`  ${status} ${t.id}: ${t.title} (created: ${t.createdAt})`);
        });
      }
      break;
    }
    case 'complete': {
      const idStr = args[1];
      if (!idStr) {
        console.error('Error: ID is required for complete command.');
        process.exit(1);
      }
      const id = parseInt(idStr, 10);
      if (isNaN(id)) {
        console.error('Error: ID must be a number.');
        process.exit(1);
      }
      const todo = completeTodo(id);
      if (!todo) {
        console.error(`Error: Todo with id ${id} not found.`);
        process.exit(1);
      }
      console.log(`Completed todo: "${todo.title}" (id: ${todo.id})`);
      break;
    }
    case 'delete': {
      const idStr = args[1];
      if (!idStr) {
        console.error('Error: ID is required for delete command.');
        process.exit(1);
      }
      const id = parseInt(idStr, 10);
      if (isNaN(id)) {
        console.error('Error: ID must be a number.');
        process.exit(1);
      }
      const deleted = deleteTodo(id);
      if (!deleted) {
        console.error(`Error: Todo with id ${id} not found.`);
        process.exit(1);
      }
      console.log(`Deleted todo with id ${id}.`);
      break;
    }
    case 'help':
    default:
      printHelp();
      break;
  }
}

main();
