const CACHE = 'sprachreise-v30';
const FILES = ['./', 'index.html', 'style.css', 'data.js', 'langs.js', 'advanced.js', 'levels.js', 'nordic.js', 'play.js', 'cloud.js', 'mascot.js', 'journey.js', 'study.js', 'scenery.js', 'de-day.jpg', 'de-night.jpg', 'privacidad.html', 'app.js', 'manifest.webmanifest', 'logo-180.png', 'logo-192.png', 'logo-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));

// Primero la copia guardada (abre al instante); si no está, la red.
// Para publicar mejoras hay que subir el número de CACHE.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.searchParams.has('code')) return;
  e.respondWith(caches.match(e.request, {cacheName: CACHE, ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
