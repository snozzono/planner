let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function updateSlider(type) {
  const val = document.getElementById(type).value;
  document.getElementById(type + "Val").textContent = val;
}

function addTask() {
  const name = document.getElementById("name").value;
  const hours = parseFloat(document.getElementById("hours").value);
  const anxiety = parseFloat(document.getElementById("anxiety").value);
  const deadline = new Date(document.getElementById("deadline").value);

  if (!name || !deadline) {
    alert("Faltan datos");
    return;
  }

  tasks.push({ name, hours, anxiety, deadline });
  save();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  save();
}

function renderTasks() {
  const container = document.getElementById("taskList");
  container.innerHTML = "";

  tasks.forEach((t, i) => {
    const div = document.createElement("div");
    div.style.display = "flex";
    div.style.justifyContent = "space-between";

    const text = document.createElement("span");
    text.textContent = `${t.name} | ${t.hours}h | A:${t.anxiety}`;

    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.style.width = "40px";
    btn.onclick = () => deleteTask(i);

    div.appendChild(text);
    div.appendChild(btn);
    container.appendChild(div);
  });
}

function calculate() {
  let available = parseFloat(document.getElementById("available").value);

  if (!available) {
    alert("Ingresa horas");
    return;
  }

  const plan = calculatePlan(tasks, available);

  const ul = document.getElementById("result");
  ul.innerHTML = "";

  plan.forEach(t => {
    const li = document.createElement("li");
    li.textContent =
      `${t.name} → ${t.minutes} min | prioridad: ${t.priority} | ansiedad: ${t.anxiety} | horas: ${t.hours} | tiempo restante: ${t.timeLeft}h`;
    ul.appendChild(li);
  });
}

function updateSlider(type) {
  const val = document.getElementById(type).value;
  document.getElementById(type + "Val").textContent = val;
}

renderTasks();
