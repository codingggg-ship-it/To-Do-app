const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const clearCompletedBtn = document.getElementById("clear-completed-btn");
const allBtn = document.getElementById("all-btn");
const activeBtn = document.getElementById("active-btn");
const completedBtn = document.getElementById("completed-btn");

function updateCounters() {
  const tasks = taskList.querySelectorAll(".task");
  const completed = taskList.querySelectorAll("input:checked");

  totalTasks.textContent = tasks.length;
  completedTasks.textContent = completed.length;
}

function createTask(taskText, isCompleted = false) {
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
  taskTextSpan.addEventListener("dblclick", function () {
    const input = document.createElement("input");
    input.value = taskTextSpan.textContent;

    taskTextSpan.replaceWith(input);

    input.focus();
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        if (input.value.trim() === "") {
          return;
        }

        taskTextSpan.textContent = input.value.trim();
        input.replaceWith(taskTextSpan);

        saveTasks();
      }
    });
  });
  if (isCompleted) {
    checkbox.checked = true;
    taskTextSpan.style.textDecoration = "line-through";
  }

  deleteBtn.addEventListener("click", function () {
    newTask.remove();
    updateCounters();
    saveTasks();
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
    saveTasks();
  });

  taskList.appendChild(newTask);

  updateCounters();
  saveTasks();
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
function saveTasks() {
  const tasks = taskList.querySelectorAll(".task");
  const taskArray = [];
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const text = task.querySelector("span").textContent;
    const completed = task.querySelector("input").checked;

    taskArray.push({
      text: text,
      completed: completed,
    });
  }
  localStorage.setItem("tasks", JSON.stringify(taskArray));
}
function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks === null) {
    return;
  }

  const taskArray = JSON.parse(savedTasks);

  for (let i = 0; i < taskArray.length; i++) {
    createTask(taskArray[i].text, taskArray[i].completed);
  }
}
clearCompletedBtn.addEventListener("click", function () {
  const completedTasks = taskList.querySelectorAll("input:checked");

  for (let i = 0; i < completedTasks.length; i++) {
    completedTasks[i].parentElement.parentElement.remove();
  }

  updateCounters();
  saveTasks();
});
function filterTasks(filter) {
  const tasks = taskList.querySelectorAll(".task");

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const checked = task.querySelector("input").checked;

    if (filter === "all") {
      task.style.display = "flex";
    } else if (filter === "active") {
      if (checked) {
        task.style.display = "none";
      } else {
        task.style.display = "flex";
      }
    } else if (filter === "completed") {
      if (checked) {
        task.style.display = "flex";
      } else {
        task.style.display = "none";
      }
    }
  }
}
allBtn.addEventListener("click", function () {
  filterTasks("all");
});

activeBtn.addEventListener("click", function () {
  filterTasks("active");
});

completedBtn.addEventListener("click", function () {
  filterTasks("completed");
});
loadTasks();
updateCounters();
