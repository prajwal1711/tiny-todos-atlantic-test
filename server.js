const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const files = { '/': 'index.html', '/app.js': 'app.js', '/todos.js': 'todos.js' };
const types = { '.html': 'text/html', '.js': 'text/javascript' };

http.createServer((req, res) => {
  if (req.url === '/health') return res.end('ok');
  const name = files[req.url];
  if (!name) { res.statusCode = 404; return res.end('not found'); }
  res.setHeader('content-type', types[path.extname(name)]);
  fs.createReadStream(path.join(__dirname, 'public', name)).pipe(res);
}).listen(PORT, () => console.log(`tiny-todos on http://localhost:${PORT}`));
