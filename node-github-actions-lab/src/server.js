const http = require('node:http');
const { getTasks, getSummary, getHealth } = require('./app');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/health' && req.method === 'GET') {
    res.writeHead(200);
    return res.end(JSON.stringify(getHealth()));
  }

  if (req.url === '/tasks' && req.method === 'GET') {
    const tasks = getTasks();
    res.writeHead(200);
    return res.end(JSON.stringify({
      tasks,
      summary: getSummary(tasks)
    }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Route not found' }));
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
