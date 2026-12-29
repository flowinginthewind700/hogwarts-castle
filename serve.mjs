import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] ?? 'site');
const port = Number(process.argv[3] ?? 5173);
const rawBase = process.argv[4] ?? '/hogwarts-castle/';
const base = `/${rawBase.replace(/^\/+|\/+$/g, '')}/`;
const basePath = base.slice(0, -1);

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

function fail(response, status, message) {
  response.writeHead(status, {
    'content-type': 'text/plain; charset=utf-8',
  });
  response.end(message);
}

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(
      new URL(request.url ?? '/', 'http://localhost').pathname,
    );

    if (pathname === '/' || pathname === basePath) {
      response.writeHead(302, { location: base });
      response.end();
      return;
    }
    if (!pathname.startsWith(base)) {
      fail(response, 404, 'not found');
      return;
    }

    const relativePath = pathname.slice(base.length);
    if (relativePath.includes('\0')) {
      fail(response, 400, 'bad request');
      return;
    }

    let filePath = resolve(root, relativePath || 'index.html');
    if (filePath !== root && !filePath.startsWith(root + sep)) {
      fail(response, 403, 'forbidden');
      return;
    }

    let info = await stat(filePath);
    if (info.isDirectory()) {
      filePath = resolve(filePath, 'index.html');
      info = await stat(filePath);
    }
    if (!info.isFile()) {
      throw new Error('not a file');
    }

    response.writeHead(200, {
      'cache-control': 'no-store',
      'content-length': info.size,
      'content-type':
        mimeTypes[extname(filePath).toLowerCase()] ??
        'application/octet-stream',
    });

    if (request.method === 'HEAD') {
      response.end();
    } else {
      createReadStream(filePath).pipe(response);
    }
  } catch {
    fail(response, 404, 'not found');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`serving ${root} at http://127.0.0.1:${port}${base}`);
});
