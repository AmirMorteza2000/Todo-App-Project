// select elements start
const taskInput = document.getElementById("add-todo");
const dateInput = document.getElementById("add-date");
const addButton = document.getElementById("add-button");
const alertMessage = document.getElementById("alert-message");
const tbody = document.querySelector("tbody");
const deleteAll = document.getElementById("deleteAll");
const editButton = document.getElementById("edit-button");
const filterButtons = document.querySelectorAll(".filter-todo");
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// select elements end

// functions start
const saveToLocalStorage = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const generateID = () => {
  const id = Math.round(
    Math.random() * Math.random() * Math.pow(10, 15)
  ).toString();
  return id;
};

const showAlert = (message, type) => {
  alertMessage.innerHTML = "";
  const alert = document.createElement("p");
  alert.innerText = message;
  alert.classList.add("alert");
  alert.classList.add(`alert-${type}`);
  alertMessage.appendChild(alert);

  setTimeout(() => {
    alert.style.display = "none";
  }, 2000);
};

const addHandler = () => {
  const task = taskInput.value;
  const date = dateInput.value;
  const todo = {
    id: generateID(),
    task: task,
    date: date,
    completed: false,
  };

  if (task) {
    todos.push(todo);
    taskInput.value = "";
    dateInput.value = "";
    showAlert("task added successfully", "success");
    displayTodos();
    saveToLocalStorage();
  } else {
    showAlert("please enter a task", "error");
  }
  console.log(todos);
};

const displayTodos = (data) => {
  const todoList = data || todos;
  tbody.innerHTML = "";
  if (!todoList.length) {
    tbody.innerHTML = "<td colspan='4'>No Task Found!</td>";
  }

  todoList.forEach((todo) => {
    tbody.innerHTML += `<td>${todo.task}</td>
    <td>${todo.date || "No Date"}</td>
    <td>${todo.completed ? "completed" : "pending"}</td>
    <td>
            <button onclick="editHandler('${todo.id}')">Edit</button>
            <button onclick="toggleHandler('${todo.id}')">${
      todo.completed ? "Do" : "Undo"
    }</button>
            <button onclick="deleteHandler('${todo.id}')">Delete</button>
    </td>`;
  });
};

const deleteAllHandler = () => {
  if (todos.length) {
    todos.splice(0);
    saveToLocalStorage();
    displayTodos();
    showAlert("all todos deleted successfully", "success");
  } else {
    showAlert("There is no todo to delete", "error");
  }
};

const deleteHandler = (id) => {
  const newTodos = todos.filter((todo) => !(todo.id === id));
  todos = newTodos;
  saveToLocalStorage();
  displayTodos();
  showAlert("Todo deleted successfully", "success");
};

const toggleHandler = (id) => {
  console.log(typeof id);
  const todo = todos.find((todo) => todo.id == id);
  console.log(typeof todo.id);
  todo.completed = !todo.completed;
  saveToLocalStorage();
  displayTodos();
  showAlert("status changed successfully", "success");
};

const editHandler = (id) => {
  const todo = todos.find((todo) => todo.id === id);
  taskInput.value = todo.task;
  dateInput.value = todo.date;
  addButton.style.display = "none";
  editButton.style.display = "inline-block";
  editButton.dataset.id = id;
};

const applyEditHandler = (event) => {
  const id = event.target.dataset.id;
  const todo = todos.find((todo) => todo.id === id);
  todo.task = taskInput.value;
  todo.date = dateInput.value;
  taskInput.value = "";
  dateInput.value = "";
  addButton.display = "inline-block";
  editButton.display = "none";
  saveToLocalStorage();
  displayTodos();
  showAlert("task edited successfully", "success");
};

const filterHandler = (event) => {
  let filteredtodos = null;
  const filter = event.target.dataset.filter;
  todos.filter((todo) => todo.fitler === filter);
  switch (filter) {
    case "pending":
      filteredtodos = todos.filter((todo) => todo.completed === false);
      console.log(filteredtodos);
      break;
    case "completed":
      filteredtodos = todos.filter((todo) => todo.completed === true);
      console.log(filteredtodos);
      break;

    default:
      filteredtodos = todos;
      break;
  }

  displayTodos(filteredtodos);
  showAlert("filter has done successfully", "success");
};
//functions end

// event start
window.addEventListener("load", () => displayTodos());
addButton.addEventListener("click", addHandler);
deleteAll.addEventListener("click", deleteAllHandler);
editButton.addEventListener("click", applyEditHandler);
filterButtons.forEach((button) => {
  button.addEventListener("click", filterHandler);
});
// event end
