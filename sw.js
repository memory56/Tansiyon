// Uygulama dosyalarını saklar: çevrimdışı açılır, yeni sürüm arka planda iner ve sonraki açılışta görünür.
const CACHE = 'tansiyon-3';
const SHELL = ['./', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))));
});
self.addEventListener('activate', e => {
  // Aynı adreste (memory56.github.io) başka uygulamalar da var: yalnızca kendi önbelleğimizi temizle.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tansiyon-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(key);
    const net = fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
