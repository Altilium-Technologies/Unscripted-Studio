import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

function githubPagesSpaFallback(): Plugin {
  let base = '/';

  return {
    name: 'github-pages-spa-fallback',
    configResolved(config) {
      base = config.base.endsWith('/') ? config.base : `${config.base}/`;
    },
    generateBundle() {
      const serializedBase = JSON.stringify(base);
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting…</title>
    <script>
      (function (l) {
        if (new URLSearchParams(l.search).has('p')) return;
        var base = ${serializedBase};
        var basePrefix = base.replace(/\\/+$/, '');
        var path = l.pathname;
        if (
          basePrefix &&
          (path === basePrefix || path.indexOf(basePrefix + '/') === 0)
        ) {
          path = path.slice(basePrefix.length) || '/';
        }
        if (path.charAt(0) !== '/') {
          path = '/' + path;
        }
        var target =
          l.protocol +
          '//' +
          l.hostname +
          (l.port ? ':' + l.port : '') +
          base +
          '?p=' +
          encodeURIComponent(path + l.search) +
          l.hash;
        l.replace(target);
      })(window.location);
    </script>
  </head>
  <body></body>
</html>
`,
      });
    },
  };
}

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwind(), githubPagesSpaFallback()],
  base: command === 'build' ? '/Unscripted-Studio/' : '/',
  server: {
    host: '0.0.0.0',
    allowedHosts: ['surpass-diary-hypnotism.ngrok-free.dev'],
  },
  build: {
    outDir: 'dist/client',
  },
}));