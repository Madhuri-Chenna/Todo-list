const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage when page loads
loadTasks();

// Add task event
addTaskBtn.addEventListener("click", addTaskFromInput);
taskInput.addEventListener("keypress", function(e){
  if(e.key === "Enter") addTaskFromInput();
});

// Function to add task from input
function addTaskFromInput() {
  const task = taskInput.value.trim();
  if(task === "") {
    alert("Please enter a task");
    return;
  }

  addTaskToUI(task);
  saveTaskToStorage(task);
  taskInput.value = "";
}

// Function to add task to UI
function addTaskToUI(task) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.innerText = task;
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "❌";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateStorage();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

// Save task to localStorage
function saveTaskToStorage(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToUI(task));
}

// Update storage after delete
function updateStorage() {
  let tasks = [];
  document.querySelectorAll("li span").forEach(span => {
    tasks.push(span.innerText);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

