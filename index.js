const taskBtn = document.getElementById('add-task-btn');
const priorityInput = document.getElementById('priority-input');
const priorityTasks = document.getElementById('priority-tasks');
const regularTasks = document.getElementById('regular-tasks');
const completedTasks = document.getElementById('completed-tasks');
const clearCompleted = document.getElementById('clear-completed');


taskBtn.addEventListener('click', addTask);

function addTask() {
  const taskInput = document.getElementById('task-input');
  const timeInput = document.getElementById('time-input');
  const text = taskInput.value.trim();
  if (!text) {
    alert('Please enter a task description.');
    return;
  }

  const taskEl = document.createElement('div');
  taskEl.className = 'task-item';

  const doneCheckbox = document.createElement('input');
  doneCheckbox.type = 'checkbox';
  doneCheckbox.className = 'task-done';

  const label = document.createElement('span');
  label.className = 'task-text';
  label.textContent = text + (timeInput.value ? ' — ' + timeInput.value : '');

  const isPriority = priorityInput.checked;
  taskEl.dataset.priority = isPriority ? '1' : '0';

  doneCheckbox.addEventListener('change', () => {
    if (doneCheckbox.checked) completedTasks.appendChild(taskEl);
    else {
      if (taskEl.dataset.priority === '1') priorityTasks.appendChild(taskEl);
      else regularTasks.appendChild(taskEl);
    }
  });

  taskEl.appendChild(doneCheckbox);
  taskEl.appendChild(label);

  if (isPriority) priorityTasks.appendChild(taskEl);
  else regularTasks.appendChild(taskEl);

  taskInput.value = '';
  timeInput.value = '';
  priorityInput.checked = false;

  clearCompleted.addEventListener('click', () => {
    priorityTasks.innerHTML = '';
    regularTasks.innerHTML = '';
    completedTasks.innerHTML = '';
  });
}
