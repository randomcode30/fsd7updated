const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");
const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(cors());
app.use(express.json());

const readTodos = () => JSON.parse(fs.readFileSync(DATA_FILE));
const writeTodos = (todos) => fs.writeFileSync(DATA_FILE, JSON.stringify(todos));

app.get("/todos", (req, res) => {
  try {
    res.json(readTodos());
  } catch {
    res.status(500).json({ error: "Failed to read todos." });
  }
});

app.post("/todos", (req, res) => {
  try {
    const todos = readTodos();
    const newTodo = { id: Date.now(), text: req.body.text };
    writeTodos([...todos, newTodo]);
    res.json(newTodo);
  } catch {
    res.status(500).json({ error: "Failed to add todo." });
  }
});

app.delete("/todos/:id", (req, res) => {
  try {
    const updatedTodos = readTodos().filter((t) => t.id !== +req.params.id);
    writeTodos(updatedTodos);
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: "Failed to delete todo." });
  }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

