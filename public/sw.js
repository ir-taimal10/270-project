const CACHE_NAME = 'dulce-espera-v13';
const URLS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './month-fetus-svgs.js',
  './month-3-fetus.svg',
  './month-9-fetus.svg',
  './svg-diagrams.js',
  './data/days-t1.js',
  './data/days-t2.js',
  './data/days-t3.js',
  './data/fichas-280.js',
  './data/fichas-280.json',
  './data/gestation.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE))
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
