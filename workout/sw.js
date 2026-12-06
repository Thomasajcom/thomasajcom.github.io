// Keeps the workout page opening where the gym has no signal.
// The network is asked first, so a new version of the page shows at once.
// The copy saved here is used only when the network is slow or away.
const CACHE = 'workout-1';
const HOME = new URL('./', location).pathname;   // "/workout/"
const SHELL = ['./', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('workout-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(HOME)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? HOME : req;   // every way of opening the page is the one page
    const net = fetch(req).then(res => { if (res.ok) cache.put(key, res.clone()); return res; });
    net.catch(() => {});
    try {
      const first = await Promise.race([net, new Promise(done => setTimeout(done, 3000, null))]);
      if (first) return first;
    } catch (err) { /* no network: the saved copy below */ }
    return (await cache.match(key, { ignoreSearch: true })) || net.catch(() => Response.error());
  })());
});
