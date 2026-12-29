const http = require('http'); const fs = require('fs'); const path = require('path');
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf', '.wasm': 'application/wasm' };
module.exports = (dir) => new Promise((ready) => { const server = http.createServer((q, r) => { const f = path.join(dir, path.normalize(q.url.split('?')[0]).replace(/^(\.\.[/\\])+/, '').replace(/^\//, '') || 'index.html'); fs.readFile(f, (e, data) => { r.writeHead(e ? 404 : 200, { 'content-type': types[path.extname(f)] ?? 'text/plain' }); r.end(data); }); });
  server.listen(0, () => ready({ url: `http://127.0.0.1:${server.address().port}/index.html`, close: () => server.close() })); });
