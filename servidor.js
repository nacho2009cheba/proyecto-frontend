// Servidor ultra-simple - sin problemas de rutas
const http = require('http');
const fs = require('fs');

const PORT = 3000;
let juegos = [];
let id = 1;

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // API
  if (req.url === '/api/juegos' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(juegos));
    return;
  }

  if (req.url === '/api/juegos' && req.method === 'POST') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      const j = JSON.parse(body);
      const n = { id: id++, ...j, fechaAgregado: new Date().toLocaleDateString('es-ES') };
      juegos.push(n);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(n));
    });
    return;
  }

  if (req.url.startsWith('/api/juegos/') && req.method === 'DELETE') {
    const idx = parseInt(req.url.split('/')[3]);
    juegos = juegos.filter(j => j.id !== idx);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  // Servir HTML
  if (req.url === '/' || req.url === '/index.html') {
    fs.readFile(__dirname + '/index.html', (e, d) => {
      if (e) {
        res.writeHead(500);
        res.end('Error leyendo archivo');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(d);
      }
    });
    return;
  }

  res.writeHead(404);
  res.end('No encontrado');

}).listen(PORT, () => console.log(`\n🎮 Servidor en http://localhost:${PORT}\n`));
