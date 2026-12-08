import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates a self-contained offline Service Worker (dist/sw.js) that pre-caches
 * all built HTML, JS, CSS, manifest, and icon files relative to the deployed subpath.
 */
function pwaOfflineServiceWorker(): Plugin {
  return {
    name: 'pwa-offline-sw',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;

      const files: string[] = ['./', './index.html'];
      const walk = (dir: string, relBase = '') => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
          if (entry.isDirectory()) {
            walk(path.join(dir, entry.name), rel);
          } else if (entry.name !== 'sw.js' && !entry.name.startsWith('.')) {
            files.push(`./${rel}`);
          }
        }
      };
      walk(distDir);

      const uniqueAssets = Array.from(new Set(files));
      const version = `puff-phonics-${Date.now()}`;
      const swCode = `const CACHE_NAME = '${version}';
const PRECACHE_ASSETS = ${JSON.stringify(uniqueAssets, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
`;
      fs.writeFileSync(path.join(distDir, 'sw.js'), swCode, 'utf8');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), pwaOfflineServiceWorker()],
  server: {
    port: 5173,
  },
});
