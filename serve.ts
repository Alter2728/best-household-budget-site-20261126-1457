// Local preview server: node serve.ts serves app/ on port 8080
// (--port N for another port). Development convenience only.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = join(fileURLToPath(new URL('.', import.meta.url)), 'app');
const portFlag = process.argv.indexOf('--port');
const chosenPort = portFlag >= 0 ? Number(process.argv[portFlag + 1]) : 8080;
const port = Number.isInteger(chosenPort) && chosenPort > 0 && chosenPort < 65536 ? chosenPort : 8080;

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};

createServer(async (request, response) => {
  const pathname = decodeURIComponent((request.url || '/').split('?')[0]);
  const relative = normalize(pathname === '/' ? 'index.html' : pathname.replace(/^\//, ''));
  if (relative.startsWith('..')) {
    response.writeHead(403).end('Forbidden');
    return;
  }
  try {
    const body = await readFile(join(appRoot, relative));
    response.writeHead(200, { 'Content-Type': CONTENT_TYPES[extname(relative)] || 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
  }
}).listen(port, '127.0.0.1', () => {
  console.log('Pantry & Pocket at http://localhost:' + port + '/');
});
