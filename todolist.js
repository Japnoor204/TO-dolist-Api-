

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let todos = [
  { id: 1, task: 'Learn Node', done: false }
];
let nextId = 2;


app.get('/todos', (req, res) => {
  res.json(todos);
});

// POST /todos -> add a new task
// Body example: { "task": "Practice Express" }
app.post('/todos', (req, res) => {
  const { task } = req.body;
  if (!task || typeof task !== 'string' || task.trim() === '') {
    return res.status(400).json({ message: 'Invalid request: "task" is required.' });
  }

  const todo = { id: nextId++, task: task.trim(), done: false };
  todos.push(todo);

  // respond with 201 (created) and the created todo
  res.status(201).json({ message: 'Task created', todo });
});

// PATCH /todos/:id -> update done to true
app.patch('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: 'Invalid id' });

  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ message: 'Task not found' });

  // As required: Update done to true
  todo.done = true;

  res.json({ message: 'Task updated', todo });
});

// Generic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`To-Do API listening on http://localhost:${PORT}`);
});
