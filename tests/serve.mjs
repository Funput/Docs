// Serve production files with the same extensionless routes as nginx.conf.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';
import {gzipSync} from 'node:zlib';

const root = resolve(process.env.DOCS_BUILD || 'build');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(
      new URL(req.url, 'http://localhost').pathname,
    );
    const file = resolve(root, '.' + path, extname(path) ? '' : 'index.html');
    if (!file.startsWith(root + sep)) throw Error();
    const data = await readFile(file);
    const type = types[extname(file)] || 'application/octet-stream';
    res.setHeader('Content-Type', type);
    if (
      /gzip/.test(req.headers['accept-encoding']) &&
      /text|svg|json|xml/.test(type) &&
      data.length >= 256
    ) {
      res.setHeader('Content-Encoding', 'gzip');
      res.end(gzipSync(data));
    } else res.end(data);
  } catch {
    res.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(
      await readFile(
        resolve(root, req.url.startsWith('/en/') ? 'en/404.html' : '404.html'),
      ).catch(() => 'Not found'),
    );
  }
}).listen(4395, '127.0.0.1');
