// Minimal CI test for logic.js — runs in Node without DOM.
import { createTask, updateTask, deleteTask, clearAll, filterByStatus, searchByTitle } from '../logic.js';

function expect(cond, msg) { if (!cond) throw new Error(msg); }

let list = [];
list = createTask(list, { title: 'Write docs' });
list = createTask(list, { title: 'Fix bug', status: 'in-progress' });
expect(list.length === 2, 'should create two tasks');

const first = list[0];
list = updateTask(list, first.id, { status: 'done' });
expect(list.find(t => t.id === first.id).status === 'done', 'should update status to done');

const filtered = filterByStatus(list, 'in-progress');
expect(filtered.length === 1 && filtered[0].title === 'Fix bug', 'filter by status works');

const searched = searchByTitle(list, 'docs');
expect(searched.length === 1 && searched[0].title === 'Write docs', 'search works');

const afterDelete = deleteTask(list, first.id);
expect(afterDelete.length === 1, 'delete works');

const cleared = clearAll();
expect(cleared.length === 0, 'clearAll works');

console.log('All tests passed');
