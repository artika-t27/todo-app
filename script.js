let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let visible = false;

// ➕ Add Task
function addTask() {
  const input = document.getElementById("taskInput");

  if (input.value.trim() === "") return;

  tasks.push({
    text: input.value,
    completed: false
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";

  renderTasks();
}

// 🎨 Render Tasks
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.completed) li.classList.add("completed");

    // LEFT SIDE (circle + text)
    const leftDiv = document.createElement("div");
    leftDiv.style.display = "flex";
    leftDiv.style.alignItems = "center";
    leftDiv.style.gap = "10px";

    const circle = document.createElement("div");
    circle.className = "circle";

    circle.onclick = (e) => {
      e.stopPropagation();
      toggleComplete(index);
    };

    const span = document.createElement("span");
    span.textContent = task.text;

    leftDiv.appendChild(circle);
    leftDiv.appendChild(span);

    // ❌ DELETE BUTTON
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.style.background = "transparent";
    deleteBtn.style.border = "none";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.style.fontSize = "16px";

    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      deleteTask(index);
    };

    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });

  checkAllCompleted(); // 🎉 check after rendering
}

// ✔ Toggle Complete
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// ❌ Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// 👀 Toggle View
function toggleView() {
  const list = document.getElementById("taskList");
  visible = !visible;
  list.classList.toggle("hidden");

  if (visible) renderTasks();
}

// 🎉 Reward Logic
function checkAllCompleted() {
  const reward = document.getElementById("reward");

  if (tasks.length > 0 && tasks.every(task => task.completed)) {
    reward.classList.remove("hidden");
  } else {
    reward.classList.add("hidden");
  }
}

// 🚀 Initial Load
renderTasks();