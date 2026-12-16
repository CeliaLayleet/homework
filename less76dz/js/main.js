"use strict";

const todoKeys = {
  id: "id",
  text: "text",
  is_completed: "is_completed",
};

const body = document.body;
const formElement = document.querySelector(".form");
const InputElement = document.querySelector(".input");
const todosContainer = document.querySelector(".todos");

const todos = [];

const errTodoNotFound = todoId => `Todo with id ${todoId} not found`;

const getNewTodoId = todos =>
  todos.reduce((maxId, todo) => Math.max(maxId, todo[todoKeys.id]), 0) + 1;

const createTodo = (todos, text) => {
  const newTodo = {
    [todoKeys.id]: getNewTodoId(todos),
    [todoKeys.text]: text,
    [todoKeys.is_completed]: false,
  };

  todos.push(newTodo);
  return newTodo;
};

const completeTodoById = (todos, todoId) => {
  const todo = todos.find(todo => todo[todoKeys.id] === todoId);

  if (!todo) {
    console.error(errTodoNotFound(todoId));
    return null;
  }

  todo[todoKeys.is_completed] = !todo[todoKeys.is_completed];
  return todo;
};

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

const handleCreateTodo = (todos, text) => {
  const todo = createTodo(todos, text);
  const todoElement = createTodoElement(todo);

  todosContainer.prepend(todoElement);
};

formElement.addEventListener("submit", event => {
  event.preventDefault();

  const text = InputElement.value.trim();
  if (!text) return;

  handleCreateTodo(todos, text);
  InputElement.value = "";
});

const deleteTodoById = (todos, todoId) => {
  const todoIndex = todos.findIndex(todo => todo[todoKeys.id] === todoId);
  if (todoIndex === -1) {
    console.error(errTodoNotFound(todoId));
    return todos;
  }
  todos.splice(todoIndex, 1);
  return todos;
};

todosContainer.addEventListener("click", ({target}) => {
  const todo = target.closest(".todo");
  const todoId = Number(todo.dataset.id);

  if (!todo) return;

  if (target.matches(".button-complete")) {
    completeTodoById(todos, todoId);
    todo.classList.toggle("completed");
  }

  if (target.matches(".button-delete")) {
    deleteTodoById(todos, todoId);
    todo.remove();
  }
});
