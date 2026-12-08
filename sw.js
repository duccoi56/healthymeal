const CACHE_NAME = 'nutriflow-v25-1-hotfix';
const CORE_ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE_ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(cached => fetch(e.request).then(resp => {
    if (resp && resp.status === 200) { const cl = resp.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, cl)); }
    return resp;
  }).catch(() => cached) || cached));
});
