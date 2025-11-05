const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Test server works!\n');
});

server.listen(3005, () => {
  console.log('Test server running on http://localhost:3005');
});
