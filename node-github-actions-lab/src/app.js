function getTasks() {
  return [
    { id: 1, title: 'Learn Git commands', completed: true },
    { id: 2, title: 'Create a Node.js project', completed: true },
    { id: 3, title: 'Create a GitHub Actions workflow', completed: false },
    { id: 4, title: 'Understand GitHub Actions runners', completed: false }
  ];
}

function getSummary(tasks) {
  const completed = tasks.filter((task) => task.completed).length;

  return {
    total: tasks.length,
    completed,
    pending: tasks.length - completed
  };
}

function getHealth() {
  return {
    status: 'ok',
    application: 'Node GitHub Actions Lab'
  };
}

module.exports = { getTasks, getSummary, getHealth };
