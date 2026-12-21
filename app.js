const sampleTasks = [
  { id: 1, title: "Review Chapter 1", subject: "Research", dueDate: "2026-12-23", completed: false },
  { id: 2, title: "Prepare mobile app wireframes", subject: "Mobile Application Development", dueDate: "2026-12-24", completed: false },
  { id: 3, title: "Submit activity worksheet", subject: "Programming", dueDate: "2026-12-19", completed: true }
];

let tasks = [...sampleTasks];
let currentFilter = "all";

const taskForm = document.querySelector("#task-form");
const taskList = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");

function formatDate(dateString) {
  if (!dateString) return "No due date";
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function updateSummary() {
  document.querySelector("#total-count").textContent = tasks.length;
  document.querySelector("#pending-count").textContent = tasks.filter(task => !task.completed).length;
  document.querySelector("#completed-count").textContent = tasks.filter(task => task.completed).length;
}

function getVisibleTasks() {
  if (currentFilter === "pending") return tasks.filter(task => !task.completed);
  if (currentFilter === "done") return tasks.filter(task => task.completed);
  return tasks;
}

function renderTasks() {
  taskList.replaceChildren();
  const visibleTasks = getVisibleTasks();
  emptyState.hidden = visibleTasks.length > 0;

  visibleTasks.forEach(task => {
    const item = document.createElement("article");
    item.className = "task-item" + (task.completed ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.className = "task-check";
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark " + task.title + " as complete");
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      renderTasks();
    });

    const info = document.createElement("div");
    info.className = "task-info";
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    const meta = document.createElement("span");
    meta.className = "task-meta";
    meta.textContent = task.subject;
    info.append(title, meta);

    const due = document.createElement("span");
    due.className = "due-date";
    due.textContent = formatDate(task.dueDate);

    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", "Delete " + task.title);
    remove.addEventListener("click", () => {
      tasks = tasks.filter(item => item.id !== task.id);
      renderTasks();
    });

    item.append(checkbox, info, due, remove);
    taskList.append(item);
  });

  updateSummary();
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(taskForm);
  const title = String(formData.get("title")).trim();
  const subject = String(formData.get("subject")).trim();
  const dueDate = String(formData.get("dueDate"));

  if (!title || !subject || !dueDate) return;

  tasks.unshift({
    id: Date.now(),
    title,
    subject,
    dueDate,
    completed: false
  });

  taskForm.reset();
  renderTasks();
  document.querySelector("#task-title").focus();
});

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach(filterButton => {
      const selected = filterButton === button;
      filterButton.classList.toggle("active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    renderTasks();
  });
});

document.querySelector("#today-date").textContent = new Date().toLocaleDateString(undefined, {
  weekday: "short",
  month: "short",
  day: "numeric"
});

renderTasks();