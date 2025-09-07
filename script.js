const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleTask(this)">${taskText}</span>
    <button onclick="deleteTask(this)">X</button>
  `;
  taskList.appendChild(li);

  taskInput.value = "";
}

function toggleTask(taskElement) {
  taskElement.parentElement.classList.toggle("completed");
}

function deleteTask(button) {
  button.parentElement.remove();
}