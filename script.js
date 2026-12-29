const KEY = "priya-todo-tasks";
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const empty = document.getElementById("empty-state");
const count = document.getElementById("task-count");
let tasks = JSON.parse(localStorage.getItem(KEY)) || [];

function saveTasks(){ localStorage.setItem(KEY, JSON.stringify(tasks)); }
function renderTasks(){
  list.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    const check = document.createElement("input");
    check.type = "checkbox"; check.checked = task.completed;
    check.setAttribute("aria-label","Mark task complete");
    check.addEventListener("change", () => { task.completed = check.checked; saveTasks(); renderTasks(); });
    const label = document.createElement("span"); label.textContent = task.text;
    const del = document.createElement("button"); del.className = "delete"; del.textContent = "Delete"; del.type = "button";
    del.addEventListener("click", () => { tasks = tasks.filter(t => t.id !== task.id); saveTasks(); renderTasks(); });
    li.append(check,label,del); list.appendChild(li);
  });
  const remaining = tasks.filter(t => !t.completed).length;
  count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  empty.hidden = tasks.length > 0;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim(); if(!text) return;
  tasks.push({id: Date.now(), text, completed:false});
  saveTasks(); renderTasks(); form.reset(); input.focus();
});
document.getElementById("clear-completed").addEventListener("click", () => {
  tasks = tasks.filter(t => !t.completed); saveTasks(); renderTasks();
});
renderTasks();