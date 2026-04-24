// =======================
// SELECT ELEMENTS
// =======================
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("theme-toggle");

// =======================
// LOAD TASKS FROM STORAGE
// =======================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// =======================
// SAVE TO LOCAL STORAGE
// =======================
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// =======================
// RENDER TASKS
// =======================
function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>
            <div>
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

    taskList.appendChild(li);
  });
}

// =======================
// ADD TASK
// =======================
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();

  if (text === "") return alert("Enter a task!");

  tasks.push({
    text: text,
    completed: false,
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
});

// =======================
// DELETE TASK
// =======================
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// =======================
// TOGGLE COMPLETE
// =======================
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// =======================
// FILTER TASKS
// =======================
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    renderTasks(filter);
  });
});

// =======================
// DARK MODE
// =======================
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// =======================
// LOAD THEME
// =======================
function loadTheme() {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark");
  }
}

// =======================
// INIT
// =======================
loadTheme();
renderTasks();
