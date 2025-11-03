window.initAgenda = function() {
  // WEEKLY TASKS ONLY (periods removed)
  const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const TASKS_KEY = 'oasis-agenda-tasks-v1';
  const weekGrid = document.getElementById('agenda-weekly-grid');
  const taskInput = document.getElementById('agenda-task-input');
  const taskDay = document.getElementById('agenda-task-day');
  const addTaskBtn = document.getElementById('agenda-add-task');

  function loadTasks() {
    try {
      return JSON.parse(localStorage.getItem(TASKS_KEY)) || [[],[],[],[],[],[],[]]; // arrays by day
    } catch(e) { return [[],[],[],[],[],[],[]]; }
  }
  function saveTasks(tasks) {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }
  function renderWeekGrid() {
    weekGrid.innerHTML = "";
    let tasks = loadTasks();
    for (let d = 0; d < WEEK.length; ++d) {
      let col = document.createElement('div');
      col.className = 'agenda-week-day';
      col.innerHTML = `<h4>${WEEK[d]}</h4><ul class="agenda-tasks-list"></ul>`;
      let ul = col.querySelector('ul');
      (tasks[d] || []).forEach((task, i) => {
        let li = document.createElement('li');
        li.className = 'agenda-task';
        li.textContent = task;
        let del = document.createElement('button');
        del.className = 'remove-task-btn';
        del.title = 'Delete';
        del.innerHTML = '🗑️';
        del.onclick = () => {
          tasks[d].splice(i, 1);
          saveTasks(tasks);
          renderWeekGrid();
        };
        li.appendChild(del);
        ul.appendChild(li);
      });
      weekGrid.appendChild(col);
    }
  }
  addTaskBtn.onclick = () => {
    let txt = taskInput.value.trim();
    let d = parseInt(taskDay.value, 10);
    if (txt && !isNaN(d)) {
      let tasks = loadTasks();
      tasks[d].push(txt);
      saveTasks(tasks);
      taskInput.value = "";
      renderWeekGrid();
    }
  };
  renderWeekGrid();
};