const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let tasks = [
  { id: 1, title: 'Set up Express server', completed: true },
  { id: 2, title: 'Build CRUD routes', completed: false }
];
let nextId = 3;

// Root route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'REST API is running. Use /api/tasks to interact.' });
});

// GET all tasks
app.get('/api/tasks', (req, res) => {
  res.status(200).json(tasks);
});

// GET a single task by ID
app.get('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: `Task with ID ${id} not found` });
  }

  res.status(200).json(task);
});

// POST create a new task
app.post('/api/tasks', (req, res) => {
  const { title, completed = false } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: Boolean(completed)
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT update an existing task by ID
app.put('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: `Task with ID ${id} not found` });
  }

  const { title, completed } = req.body;

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Title must be a non-empty string' });
    }
    task.title = title.trim();
  }

  if (completed !== undefined) {
    task.completed = Boolean(completed);
  }

  res.status(200).json(task);
});

// DELETE a task by ID
app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Task with ID ${id} not found` });
  }

  const deletedTask = tasks.splice(index, 1)[0];
  res.status(200).json({ message: 'Task deleted', task: deletedTask });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});