const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
addBtn.addEventListener("click", function () {
  const taskText = taskInput.value;
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }
  const newTask = document.createElement("li");
  newTask.classList.add("task");
  newTask.innerHTML = `
    <div class="task-left">
        <input type="checkbox">
        <span>${taskText}</span>
    </div>
    <button class="delete-btn">🗑</button>`;
  const deleteBtn = newTask.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", function () {
    newTask.remove();
  });
  taskList.appendChild(newTask);
  taskInput.value = "";
  taskInput.focus();
});
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addBtn.click();
  }
});
