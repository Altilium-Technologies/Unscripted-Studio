import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, posix, relative, sep } from 'node:path';

const base = 'dist/client';
const files = {};
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;

    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else {
      const assetPath = '/' + relative(base, fullPath).split(sep).join(posix.sep);
      files[assetPath] = {
        type: mime[extname(fullPath)] || 'application/octet-stream',
        data: readFileSync(fullPath).toString('base64'),
      };
    }
  }
}

walk(base);
mkdirSync('dist/server', { recursive: true });
writeFileSync(
  'dist/server/index.js',
  `${readFileSync('server/worker.mjs', 'utf8')}\nconst assets=${JSON.stringify(files)};\nexport default {fetch(request,env){return handle(request,env,assets)}};\n`,
);
mkdirSync('dist/.openai', { recursive: true });
writeFileSync(
  'dist/.openai/hosting.json',
  readFileSync('.openai/hosting.json'),
);
