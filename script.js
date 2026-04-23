// Load tasks from localStorage when page loads
document.addEventListener("DOMContentLoaded", loadTasks);

function allowDrop(event) {
  event.preventDefault();
}

function drag(event) {
  event.dataTransfer.setData("text/plain", event.target.id);
}

function drop(event) {
  event.preventDefault();

  const taskId = event.dataTransfer.getData("text/plain");
  const task = document.getElementById(taskId);

  const column = event.target.closest(".column").querySelector(".task-list");
  column.appendChild(task);

  saveTasks();
}

// Add new task
function addTask(inputId, columnId) {
  const input = document.getElementById(inputId);
  const text = input.value.trim();

  if (text === "") return;

  const task = createTaskElement(text);
  document.getElementById(columnId).appendChild(task);

  input.value = "";
  saveTasks();
}

// Create task element
function createTaskElement(text, id = null) {
  const task = document.createElement("div");

  task.className = "task";
  task.draggable = true;
  task.id = id || "task-" + Date.now();
  task.innerText = text;

  task.addEventListener("dragstart", drag);

  return task;
}

// Save tasks to localStorage
function saveTasks() {
  const columns = ["todo", "progress", "done"];
  const data = {};

  columns.forEach(col => {
    const tasks = [];
    document.querySelectorAll(`#${col} .task`).forEach(task => {
      tasks.push({
        id: task.id,
        text: task.innerText
      });
    });
    data[col] = tasks;
  });

  localStorage.setItem("kanbanData", JSON.stringify(data));
}

// Load tasks from localStorage
function loadTasks() {
  const data = JSON.parse(localStorage.getItem("kanbanData"));
  if (!data) return;

  Object.keys(data).forEach(col => {
    const column = document.getElementById(col);

    data[col].forEach(taskData => {
      const task = createTaskElement(taskData.text, taskData.id);
      column.appendChild(task);
    });
  });
}
