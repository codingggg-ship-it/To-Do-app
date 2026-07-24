const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");

function updateCounters() {
  const tasks = taskList.querySelectorAll(".task");
  const completed = taskList.querySelectorAll("input:checked");

  totalTasks.textContent = tasks.length;
  completedTasks.textContent = completed.length;
}

function createTask(taskText) {
  const newTask = document.createElement("li");
  newTask.classList.add("task");
  newTask.innerHTML = `
    <div class="task-left">
        <input type="checkbox">
        <span>${taskText}</span>
    </div>
    <button class="delete-btn">🗑</button>`;

  const deleteBtn = newTask.querySelector(".delete-btn");
  const checkbox = newTask.querySelector("input");
  const taskTextSpan = newTask.querySelector("span");

  deleteBtn.addEventListener("click", function () {
    newTask.remove();
    updateCounters();
  });

  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      taskTextSpan.style.textDecoration = "line-through";
      taskList.appendChild(newTask);
    } else {
      taskTextSpan.style.textDecoration = "none";
      taskList.prepend(newTask);
    }

    updateCounters();
  });

  taskList.appendChild(newTask);

  updateCounters();
}
addBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }
  createTask(taskText);

  taskInput.value = "";
  taskInput.focus();
});

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addBtn.click();
  }
});
createTask("Learn JavaScript");
createTask("Build Portfolio");
createTask("Finish To-Do App");
updateCounters();
