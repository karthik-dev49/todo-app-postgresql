
const express = require("express");
const cors = require("cors");
const USE_DB = "memory"; // <-- MUST be memory

console.log("🚀 SERVER DB MODE:", USE_DB);

const db =
  USE_DB === "postgres"
    ? require("./db/postgresDb")
    : require("./db/memoryDb");

const app = express();
app.use(cors());
app.use(express.json());



// TEST API
app.get("/", (req, res) => {
  res.send("Server is running");
});
// ADD TODO
app.post("/todos", async (req, res) => {
  const todo = await db.addTodo(req.body.title);
  res.json(todo);
});

// GET TODOS
app.get("/todos", async (req, res) => {
  const todos = await db.getTodos();
  res.json(todos);
});

// DELETE TODO
app.delete("/todos/:id", async (req, res) => {
  await db.deleteTodo(req.params.id);
  res.json({ message: "Deleted" });
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
