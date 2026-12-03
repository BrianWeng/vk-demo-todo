const STORAGE_KEY = 'vk-demo-tasks';
const THEME_KEY = 'vk-demo-theme';

const defaultTasks = [
  { id: 1, text: 'Read the Vibe Kanban docs', done: true },
  { id: 2, text: 'Record the demo video', done: false },
  { id: 3, text: 'Print the poster', done: false },
  { id: 4, text: 'Practice the presentation', done: false },
];

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : defaultTasks;
  } catch {
    return defaultTasks;
  }
}

let tasks = load();

const list = document.getElementById('list');
const count = document.getElementById('count');
const form = document.getElementById('add-form');
const input = document.getElementById('new-task');
const themeToggle = document.getElementById('theme-toggle');
const clearCompleted = document.getElementById('clear-completed');
const search = document.getElementById('search');

let query = '';

function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '☀' : '☾';
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
  );
}

applyTheme(currentTheme());

themeToggle.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    /* storage unavailable: theme resets on reload */
  }
});

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    /* storage unavailable: keep tasks in memory */
  }
}

function render() {
  list.innerHTML = '';
  const q = query.toLowerCase();
  const visible = q ? tasks.filter((t) => t.text.toLowerCase().includes(q)) : tasks;
  for (const task of visible) {
    const li = document.createElement('li');
    li.className = task.done ? 'item done' : 'item';

    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = task.done;
    box.addEventListener('change', () => {
      task.done = box.checked;
      save();
      render();
    });

    const text = document.createElement('span');
    text.textContent = task.text;
    label.append(box, text);

    const del = document.createElement('button');
    del.className = 'delete';
    del.setAttribute('aria-label', `Delete "${task.text}"`);
    del.textContent = '×';
    del.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      save();
      render();
    });

    li.append(label, del);
    list.append(li);
  }

  const left = tasks.filter((t) => !t.done).length;
  count.textContent = `${left} of ${tasks.length} left`;
  clearCompleted.hidden = left === tasks.length;
}

clearCompleted.addEventListener('click', () => {
  tasks = tasks.filter((t) => !t.done);
  save();
  render();
});

search.addEventListener('input', () => {
  query = search.value;
  render();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, done: false });
  input.value = '';
  save();
  render();
});

render();
