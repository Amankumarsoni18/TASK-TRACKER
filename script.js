const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const emptyMessage = document.getElementById("empty-message");

const STORAGE_KEY = "todoTasks";

// Load saved tasks safely. Invalid or corrupted data starts with an empty list.
function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (!savedTasks) return [];

    const parsedTasks = JSON.parse(savedTasks);
    if (!Array.isArray(parsedTasks)) {
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }

    // Keep only valid task records and ensure every task has a unique ID.
    const usedIds = new Set();
    return parsedTasks
      .filter((task) => task && typeof task === "object" && typeof task.text === "string")
      .map((task) => {
        let id = task.id;
        if (id == null || usedIds.has(String(id))) {
          id = createTaskId();
        }
        usedIds.add(String(id));

        return {
          id,
          text: task.text,
          completed: task.completed === true
        };
      });
  } catch (error) {
    // JSON may be malformed, or browser storage may be unavailable.
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {
      // Ignore storage errors and continue with an empty in-memory list.
    }
    return [];
  }
}

function createTaskId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

let tasks = loadTasks();

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Unable to save tasks to Local Storage:", error);
  }
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item" + (task.completed ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task as completed");
    checkbox.addEventListener("change", () => {
      const currentTask = tasks.find((savedTask) => savedTask.id === task.id);
      if (!currentTask) return;
      currentTask.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((savedTask) => savedTask.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, text, deleteButton);
    taskList.appendChild(item);
  });

  const count = tasks.length;
  taskCount.textContent = count + (count === 1 ? " task" : " tasks");
  emptyMessage.hidden = count !== 0;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    id: createTaskId(),
    text,
    completed: false
  });
  saveTasks();
  taskInput.value = "";
  taskInput.focus();
  renderTasks();
});

// Show any tasks restored from Local Storage when the page opens.
renderTasks();
