const CACHE = 'sprachreise-v42';
const FILES = ['./', 'index.html', 'style.css', 'data.js', 'langs.js', 'advanced.js', 'levels.js', 'nordic.js', 'play.js', 'cloud.js', 'mascot.js', 'face-happy.jpg', 'face-angry.jpg', 'face-furious.jpg', 'journey.js', 'study.js', 'scenery.js', 'hero.js', 'lesson.js', 'voice.js', 'teacher.js', 'missions.js', 'mic.js', 'sfx.js', 'hero-1.png', 'hero-2.png', 'hero-3.png', 'hero-4.png', 'face-1.webp', 'face-2.webp', 'face-3.webp', 'face-4.webp', 'privacidad.html', 'app.js', 'manifest.webmanifest', 'logo-180.png', 'logo-192.png', 'logo-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'sr-img').map(k => caches.delete(k))))
  .then(() => self.clients.claim())));

// Primero la copia guardada (abre al instante); si no está, la red.
// Para publicar mejoras hay que subir el número de CACHE.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.searchParams.has('code')) return;
  if (url.pathname.endsWith('.jpg')) return e.respondWith(caches.open('sr-img').then(async c => {
    const hit = await c.match(e.request);
    if (hit) return hit;
    const r = await fetch(e.request);
    if (r.ok) c.put(e.request, r.clone());
    return r;
  }));
  e.respondWith(caches.match(e.request, {cacheName: CACHE, ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
