import http from 'http';
import { PORT } from './config.js';
import renderPage from './renderPage.js';

const server = http.createServer(async (req, res) => {
  if (req.url === '/' || req.url.startsWith('/?')) {
    try {
      const page = await renderPage();
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(page);
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<h1>Crossword app error</h1><pre>${escapeHtml(String(error))}</pre>`);
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});

server.listen(PORT, () => {
  console.log(`Crossword app running at http://localhost:${PORT}`);
});

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
