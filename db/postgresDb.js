const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "todo_db",
  password: "YOUR_POSTGRES_PASSWORD",
  port: 5432,
});

module.exports = {
  getTodos: async () => {
    const result = await pool.query(
      "SELECT * FROM todos ORDER BY id DESC"
    );
    return result.rows;
  },

  addTodo: async (title) => {
    const result = await pool.query(
      "INSERT INTO todos (title) VALUES ($1) RETURNING *",
      [title]
    );
    return result.rows[0];
  },

  deleteTodo: async (todoId) => {
    await pool.query(
      "DELETE FROM todos WHERE id = $1",
      [todoId]
    );
  }
};
