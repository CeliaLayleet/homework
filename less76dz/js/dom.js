import { todoKeys } from "./constants.js";
import { createTodo, completeTodoById, deleteTodoById } from "./service.js";
import { setTodosToLocalStorage } from "./storage.js";

const formElement = document.querySelector(".form");
const InputElement = document.querySelector(".input");
const todosContainer = document.querySelector(".todos");

const createTodoElement = todo => {
  const todoItem = document.createElement("li");
  todoItem.classList.add("todo");
  todoItem.dataset.id = todo[todoKeys.id];
  todoItem.innerHTML = ` <div class="todo-text">${todo[todoKeys.text]}</div>
           <div class="todo-actions">
             <button class="button-complete button">&#10004;</button>
             <button class="button-delete button">&#10006;</button>
           </div>`;

  return todoItem;
};

export const renderTodos = todos => {
  todosContainer.innerHTML = "";
  todos.forEach(todo => {
    const todoElement = createTodoElement(todo);

    if (todo[todoKeys.is_completed]) {
      todoElement.classList.add("completed");
    }

    todosContainer.prepend(todoElement);
  });
};

const handleCreateTodo = (todos, text) => {
  const todo = createTodo(todos, text);
  const todoElement = createTodoElement(todo);
  setTodosToLocalStorage(todos);
  todosContainer.prepend(todoElement);
};

export const initTodoHanlers = todos => {
  formElement.addEventListener("submit", event => {
    event.preventDefault();

    const text = InputElement.value.trim();
    if (!text) return;

    handleCreateTodo(todos, text);
    InputElement.value = "";
  });

  todosContainer.addEventListener("click", ({ target }) => {
    const todo = target.closest(".todo");
    const todoId = Number(todo.dataset.id);

    if (!todo) return;

    if (target.matches(".button-complete")) {
      completeTodoById(todos, todoId);
      setTodosToLocalStorage(todos);
      todo.classList.toggle("completed");
    }

    if (target.matches(".button-delete")) {
      deleteTodoById(todos, todoId);
      setTodosToLocalStorage(todos);
      todo.remove();
    }
  });
};
