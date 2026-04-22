function randomTask() {
  let now = new Date();

  return {
    name: "Task_" + Math.floor(Math.random() * 100),
    hours: Math.floor(Math.random() * 10) + 1,
    anxiety: Math.floor(Math.random() * 100),
    deadline: new Date(now.getTime() + (Math.random() * 24 + 1) * 3600000)
  };
}

function runTests() {
  let output = [];

  // Generar 3 tareas random
  let newTasks = [randomTask(), randomTask(), randomTask()];

  // Guardarlas en localStorage (importante)
  let current = JSON.parse(localStorage.getItem("tasks")) || [];
  current.push(...newTasks);
  localStorage.setItem("tasks", JSON.stringify(current));

  output.push("🧪 Se agregaron 3 tareas random");

  // Validar plan
  let plan = calculatePlan(newTasks, 4);

  output.push(plan.length > 0 ? "✅ Plan generado" : "❌ Plan vacío");

  document.getElementById("testOutput").textContent = output.join("\n");

  // refrescar UI
  if (typeof renderTasks === "function") {
    tasks = current;
    renderTasks();
  }
}
