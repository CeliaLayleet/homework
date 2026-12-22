import { getTodosFromLocalStorage } from "./storage.js";
import { renderTodos, initTodoHanlers } from "./dom.js";

const todos = getTodosFromLocalStorage() || [];

document.addEventListener("DOMContentLoaded", () => {
  renderTodos(todos);
  initTodoHanlers(todos);
});
