let todos = [];
let id = 1;

module.exports = {
  getTodos: async () => {
    return todos;
  },

  addTodo: async (title) => {
    const todo = { id: id++, title, completed: false };
    todos.push(todo);
    return todo;
  },

  deleteTodo: async (todoId) => {
    todos = todos.filter(t => t.id !== Number(todoId));
  }
};
