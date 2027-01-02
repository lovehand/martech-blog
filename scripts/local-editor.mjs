import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const files = resolve(root, 'local-editor');
const assets = resolve(root, 'node_modules', '@sveltia', 'cms', 'dist');
const icons = resolve(root, 'node_modules', '@fontsource-variable', 'material-symbols-outlined', 'files');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.yml': 'text/yaml; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png'
};

export default function localEditor() {
  return {
    name: 'local-content-editor',
    configureServer(server) {
      server.middlewares.use('/__local-editor', async (request, response, next) => {
        if (request.method !== 'GET' && request.method !== 'HEAD') {
          response.writeHead(405, { Allow: 'GET, HEAD' }).end();
          return;
        }
        let pathname;
        try {
          pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
        } catch (error) {
          if (!(error instanceof URIError)) return next(error);
          response.writeHead(400).end('Invalid URL');
          return;
        }
        if (pathname === '/') {
          response.writeHead(302, { Location: '/__local-editor/index.html' }).end();
          return;
        }
        const base = pathname.startsWith('/dist/') ? assets : pathname === '/icons.woff2' ? icons : files;
        const relative = base === assets ? pathname.slice(6) : base === icons
          ? 'material-symbols-outlined-icons-wght-normal.woff2'
          : pathname.slice(1);
        if (base === files && !['index.html', 'config.yml', 'editor.css'].includes(relative)) {
          response.writeHead(404).end('Not found');
          return;
        }
        const path = resolve(base, relative);
        const type = types[extname(path)];
        if (!type || !path.startsWith(base + sep)) {
          response.writeHead(404).end('Not found');
          return;
        }
        try {
          const actual = await realpath(path);
          if (!actual.startsWith((await realpath(base)) + sep) || !(await stat(actual)).isFile()) {
            response.writeHead(404).end('Not found');
            return;
          }
          response.writeHead(200, {
            'Content-Type': type,
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'no-store',
            'Content-Security-Policy': "default-src 'self'; connect-src 'self' data: blob:; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self' blob:; frame-src 'self' blob:; form-action 'none'; base-uri 'none'; object-src 'none'"
          });
          if (request.method === 'HEAD') response.end();
          else createReadStream(actual).on('error', next).pipe(response);
        } catch (error) {
          if (error.code === 'ENOENT' || error.code === 'ENOTDIR') response.writeHead(404).end('Not found');
          else next(error);
        }
      });
    }
  };
}
