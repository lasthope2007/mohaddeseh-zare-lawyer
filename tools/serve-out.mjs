/**
 * Minimal static server for the exported site in out/.
 * Serves the build under the configured basePath, like GitHub Pages does,
 * so `npm run preview` shows the exact production output.
 *
 * Usage: npm run preview   (PORT=4173 by default)
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = path.join(root, 'out');
const settings = JSON.parse(fs.readFileSync(path.join(root, 'src/data/settings.json'), 'utf-8'));
const base = (settings.basePath || '').replace(/\/+$/, '');
const requestedPort = Number(process.env.PREVIEW_PORT ?? process.env.PORT);
const port = Number.isInteger(requestedPort) && requestedPort > 0 ? requestedPort : 4173;
const host = '127.0.0.1';

if (!fs.existsSync(outDir)) {
  console.error('out/ not found. Run "npm run build" first.');
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
  '.pdf': 'application/pdf',
};

function sendFile(res, file) {
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, {
    'Content-Type': types[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
  });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  const rawPath = (req.url || '/').split('?')[0];
  let urlPath;
  try {
    urlPath = decodeURIComponent(rawPath);
  } catch {
    res.writeHead(400);
    return res.end('Bad request');
  }

  if (base && (urlPath === base || urlPath === `${base}/`)) {
    // Directory with trailing slash: resolve relative to out/.
  } else if (base && !urlPath.startsWith(`${base}/`)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }

  let rel = base ? urlPath.slice(base.length) : urlPath;
  rel = rel.replace(/^\/+/, '');
  const target = path.resolve(outDir, rel);
  if (target !== outDir && !target.startsWith(outDir + path.sep)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  let file = target;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    file = path.join(file, 'index.html');
  }
  if (!fs.existsSync(file) && !path.extname(file)) {
    if (fs.existsSync(`${file}.html`)) file = `${file}.html`;
    else if (fs.existsSync(path.join(file, 'index.html'))) file = path.join(file, 'index.html');
  }

  if (!file.startsWith(outDir + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    const notFound = path.join(outDir, '404.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    if (fs.existsSync(notFound)) fs.createReadStream(notFound).pipe(res);
    else res.end('Not found');
    return;
  }

  sendFile(res, file);
});

server.listen(port, host, () => {
  console.log(`Static preview of out/ at http://${host}:${port}${base}/`);
});
