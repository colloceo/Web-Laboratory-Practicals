// Pure task logic (CRUD) that can be unit-tested in Node.
// A task has: { id: string, title: string, description: string, status: 'todo'|'in-progress'|'done' }
export function createTask(list, data) {
  const id = data.id ?? cryptoRandomId();
  const task = {
    id,
    title: (data.title ?? '').trim(),
    description: (data.description ?? '').trim(),
    status: data.status ?? 'todo'
  };
  if (!task.title) throw new Error('Title is required');
  return [...list, task];
}
export function updateTask(list, id, updates) {
  let found = false;
  const next = list.map(t => {
    if (t.id === id) {
      found = true;
      const updated = { ...t, ...updates };
      if (!updated.title?.trim()) throw new Error('Title is required');
      return updated;
    }
    return t;
  });
  if (!found) throw new Error('Task not found');
  return next;
}
export function deleteTask(list, id) {
  const next = list.filter(t => t.id !== id);
  if (next.length === list.length) throw new Error('Task not found');
  return next;
}
export function clearAll() { return []; }
export function filterByStatus(list, status) {
  if (status === 'all') return list;
  return list.filter(t => t.status === status);
}
export function searchByTitle(list, query) {
  if (!query) return list;
  const q = query.toLowerCase();
  return list.filter(t => t.title.toLowerCase().includes(q));
}
// Simple crypto-random ID with fallback
export function cryptoRandomId() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint32Array(2);
    crypto.getRandomValues(arr);
    return [...arr].map(n => n.toString(16)).join('');
  }
  return Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2);
}
