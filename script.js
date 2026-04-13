 window.onload = function () {
  loadTasks();
};

function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  
  
  saveTask(taskText);

  let li = document.createElement("li");

  let span = document.createElement("span");
  span.innerText = taskText;

  span.onclick = function () {
    span.classList.toggle("completed");
  };

  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "X";

  deleteBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}




function saveTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}




function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {
    createTask(task);
  });
}




function createTask(taskText) {
  let li = document.createElement("li");

  let span = document.createElement("span");
  span.innerText = taskText;

  span.onclick = function () {
    span.classList.toggle("completed");
  };

  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "X";

  deleteBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
}