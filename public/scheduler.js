function hoursUntil(deadline) {
  return (new Date(deadline) - new Date()) / (1000 * 60 * 60);
}

function calculatePriority(task) {
  const T = hoursUntil(task.deadline);
  if (T <= 0) return Infinity;
  return (task.anxiety * task.hours) / T * Math.log(task.hours + 1);
}

function roundMinutes(minutes) {
  if (minutes < 15) return 0;
  return Math.round(minutes / 5) * 5;
}

function calculatePlan(taskList, availableHours) {
  let weighted = taskList.map(t => ({
    ...t,
    priority: calculatePriority(t)
  }));

  let total = weighted.reduce((s, t) => s + t.priority, 0);
  let remaining = availableHours * 60;

  let result = [];

  weighted
    .sort((a, b) => b.priority - a.priority)
    .forEach(t => {
      if (remaining <= 0) return;

      let share = (t.priority / total) * (availableHours * 60);
      let minutes = Math.min(share, t.hours * 60);
      minutes = roundMinutes(minutes);

      if (minutes > 0) {
        result.push({ name: t.name, minutes });
        remaining -= minutes;
      }
    });

  return result;
}

function runTests() {
  let now = new Date();

  let newTasks = [
    {
      name: "Examen",
      hours: 5,
      anxiety: 90,
      deadline: new Date(now.getTime() + 2 * 3600000)
    },
    {
      name: "Tarea",
      hours: 3,
      anxiety: 60,
      deadline: new Date(now.getTime() + 10 * 3600000)
    },
    {
      name: "Lectura",
      hours: 2,
      anxiety: 30,
      deadline: new Date(now.getTime() + 24 * 3600000)
    }
  ];

  localStorage.setItem("tasks", JSON.stringify(newTasks));

  document.getElementById("testOutput").textContent =
    "✅ Se cargaron 3 tareas de prueba";

  location.reload(); // 👈 clave
}
