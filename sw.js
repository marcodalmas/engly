// Service worker: rende l'app utilizzabile offline e gestisce gli aggiornamenti.
// A ogni nuova versione cambia VERSION (e APP_VERSION in app.js): l'app la scarica
// in background e la installa quando premi "Aggiorna ora" in Profilo → Aggiornamenti.
const VERSION = 'engly-1.2.5';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'content.js', 'more-1.js', 'more-2.js', 'more-3.js', 'a1-1.js', 'a1-2.js', 'a2-1.js', 'a2-2.js', 'b1-1.js', 'b1-2.js', 'b2-1.js', 'b2-2.js', 'c1.js', 'c2.js', 'work2.js', 'junior2.js', 'school2.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/icon-maskable.png', 'icons/favicon-32.png'];

self.addEventListener('install', e => {
  // scarica sempre i file freschi dal server, senza passare dalla cache del browser
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Prima la cache della versione installata (veloce e offline), poi la rete.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin, fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !fonts) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: same });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (fonts && res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return (await cache.match('index.html')) || Response.error();
    }
  }));
});
