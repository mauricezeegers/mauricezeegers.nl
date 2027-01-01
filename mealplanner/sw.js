// Netwerk eerst, cache als het netwerk wegvalt (supermarkt).
const C = 'planner-v15';
const FILES = ['./', 'index.html', 'style.css', 'lib.js', 'app.js', 'icon.svg', 'manifest.webmanifest', 'fonts/fraunces.woff2', 'fonts/karla.woff2', 'img/day-nl-0.jpg', 'img/day-0.jpg', 'img/day-nl-1.jpg', 'img/day-1.jpg', 'img/day-nl-2.jpg', 'img/day-2.jpg', 'img/day-nl-3.jpg', 'img/day-3.jpg', 'img/day-nl-4.jpg', 'img/day-4.jpg', 'img/day-nl-5.jpg', 'img/day-5.jpg', 'img/day-nl-6.jpg', 'img/day-6.jpg', 'img/geen.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
