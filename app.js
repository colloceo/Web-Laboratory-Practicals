import { createTask, updateTask, deleteTask, clearAll, filterByStatus, searchByTitle } from './logic.js';

const STORAGE_KEY = 'task-manager.v1';
const form = document.getElementById('task-form');
const idInput = document.getElementById('task-id');
const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
const statusInput = document.getElementById('status');
const listEl = document.getElementById('task-list');
const emptyEl = document.getElementById('empty');
const searchEl = document.getElementById('search');
const filterEl = document.getElementById('filter-status');
const exportBtn = document.getElementById('export-json');
const importInput = document.getElementById('import-json');
const clearAllBtn = document.getElementById('clear-all');

let tasks = load();

render();

form.addEventListener('submit', (e) => {
  e.preventDefault();
  try {
    const data = { title: titleInput.value, description: descInput.value, status: statusInput.value };
    if (idInput.value) {
      tasks = updateTask(tasks, idInput.value, data);
    } else {
      tasks = createTask(tasks, data);
    }
    save(tasks);
    form.reset();
    idInput.value = '';
    render();
  } catch (err) {
    alert(err.message);
  }
});

listEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const id = btn.getAttribute('data-id');
  const action = btn.getAttribute('data-action');
  try {
    if (action === 'edit') {
      const t = tasks.find(t => t.id === id);
      if (!t) throw new Error('Task not found');
      idInput.value = t.id;
      titleInput.value = t.title;
      descInput.value = t.description;
      statusInput.value = t.status;
      titleInput.focus();
    } else if (action === 'delete') {
      if (confirm('Delete this task?')) {
        tasks = deleteTask(tasks, id);
        save(tasks);
        render();
      }
    }
  } catch (err) {
    alert(err.message);
  }
});

searchEl.addEventListener('input', render);
filterEl.addEventListener('change', render);

exportBtn.addEventListener('click', () => {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(tasks, null, 2));
  const a = document.createElement('a');
  a.href = dataStr;
  a.download = 'tasks-export.json';
  a.click();
});

importInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const text = await file.text();
  try {
    const imported = JSON.parse(text);
    if (!Array.isArray(imported)) throw new Error('Invalid JSON format');
    // Basic validation
    imported.forEach(t => { if (!t.title) throw new Error('Invalid task: missing title'); });
    tasks = imported;
    save(tasks);
    render();
  } catch (err) {
    alert('Import failed: ' + err.message);
  } finally {
    importInput.value = '';
  }
});

clearAllBtn.addEventListener('click', () => {
  if (confirm('This will delete ALL tasks. Continue?')) {
    tasks = clearAll();
    save(tasks);
    render();
  }
});

function render() {
  const q = searchEl.value;
  const f = filterEl.value;
  const filtered = searchByTitle(filterByStatus(tasks, f), q);

  listEl.innerHTML = '';
  if (filtered.length === 0) {
    emptyEl.style.display = 'block';
    return;
  }
  emptyEl.style.display = 'none';

  for (const t of filtered) {
    const li = document.createElement('li');
    li.className = 'item';
    li.innerHTML = `
      <div class="item-head">
        <strong>${escapeHtml(t.title)}</strong>
        <div class="actions">
          <button class="btn" data-action="edit" data-id="${t.id}">Edit</button>
          <button class="btn danger" data-action="delete" data-id="${t.id}">Delete</button>
        </div>
      </div>
      <div class="item-tags">
        <span class="tag">#${t.id.slice(0,6)}</span>
        <span class="tag">${t.status}</span>
      </div>
      ${t.description ? `<p class="muted">${escapeHtml(t.description)}</p>` : ''}
    `;
    listEl.appendChild(li);
  }
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function save(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function escapeHtml(str='') {
  return str.replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}
