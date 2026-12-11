const CACHE_NAME = 'nutriflow-v32-2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './favicon-32.png',
  './data/storage.js',
  './data/ingredients.js',
  './data/recipes.js',
  './assets/dishes/plateMain.webp',
  './assets/dishes/pantryFresh.webp'
];
const CDN_ASSETS = [
  'https://cdn.tailwindcss.com/3.4.17',
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',
  'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      await cache.addAll(CORE_ASSETS);
      await Promise.allSettled(
        CDN_ASSETS.map(url =>
          fetch(new Request(url, { mode: 'cors' }))
            .then(resp => { if (resp && (resp.ok || resp.type === 'opaque')) return cache.put(url, resp); })
            .catch(() => {})
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  if (url.pathname.includes('/assets/dishes/')) {
    e.respondWith(
      caches.match(e.request).then(cached => {
        if (cached) return cached;
        return fetch(e.request).then(resp => {
          if (resp && resp.status === 200) {
            const cl = resp.clone();
            caches.open(CACHE_NAME).then(c => c.put(e.request, cl)).catch(() => {});
          }
          return resp;
        }).catch(() => Response.error());
      })
    );
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then(resp => {
        if (resp && (resp.status === 200 || resp.type === 'opaque')) {
          const cl = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, cl)).catch(() => {});
        }
        return resp;
      })
      .catch(async () => {
        const cached = await caches.match(e.request);
        if (cached) return cached;
        if (e.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return Response.error();
      })
  );
});
