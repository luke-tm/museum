// Caches the app shell so the PWA opens instantly; network-first so new deploys show up right away.
const V = '1.2.0'; // keep in sync with VER in index.html
const C = 'art-fetcher-' + V;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (new URL(e.request.url).origin !== location.origin) return; // APIs/CDN go straight to network
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
