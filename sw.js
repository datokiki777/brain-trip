// ინტერნეტის გარეშე მუშაობა: ჯერ ქსელი (რომ განახლება მაშინვე ჩანდეს), თუ არ არის, შენახული ასლი
const CACHE = 'brain-trip-2';
const FILES = ['./', 'index.html', 'manifest.json', 'css/style.css', 'js/config.js', 'js/i18n.js', 'lang/ka.js', 'js/puzzles.js', 'js/art.js', 'js/app.js',
  'fonts/ka.woff2', 'fonts/latin.woff2', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('brain-trip-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
