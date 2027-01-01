// Netwerk eerst, cache als het netwerk wegvalt (supermarkt).
const C = 'planner-v2';
const FILES = ['./', 'index.html', 'style.css', 'lib.js', 'app.js', 'icon.svg', 'manifest.webmanifest', 'fonts/fraunces.woff2', 'fonts/karla.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
