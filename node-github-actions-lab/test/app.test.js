const test = require('node:test');
const assert = require('node:assert/strict');
const { getTasks, getSummary, getHealth } = require('../src/app');

test('returns the initial task list', () => {
  const tasks = getTasks();

  assert.equal(tasks.length, 4);
  assert.equal(tasks[0].title, 'Learn Git commands');
});

test('calculates completed and pending task counts', () => {
  const summary = getSummary([
    { id: 1, completed: true },
    { id: 2, completed: false },
    { id: 3, completed: true }
  ]);

  assert.deepEqual(summary, {
    total: 3,
    completed: 2,
    pending: 1
  });
});

test('returns a healthy application status', () => {
  assert.deepEqual(getHealth(), {
    status: 'ok',
    application: 'Node GitHub Actions Lab'
  });
});

test('handles an empty task list', () => {
  assert.deepEqual(getSummary([]), {
    total: 0,
    completed: 0,
    pending: 0
  });
});
