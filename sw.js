// HAIN – Zwischenspeicher für den App-Betrieb
// Seite: erst aus dem Netz (neue Versionen kommen sofort an), ohne Netz aus dem Speicher.
const CACHE = 'hain-2';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => { })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('hain-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url);
  const start = !u.pathname.endsWith('.html') || u.pathname.endsWith('/index.html');
  if (r.mode === 'navigate' || (u.origin === location.origin && u.pathname.endsWith('.html'))) { e.respondWith(fetch(r).then((a) => { if (a.ok) { const k = a.clone(); caches.open(CACHE).then((c) => c.put(start ? './index.html' : r, k)); } return a; }).catch(() => caches.match(start ? './index.html' : r).then((h) => h || caches.match('./index.html')))); return; }
  if (u.hostname === 'cdn.jsdelivr.net' || u.origin === location.origin) e.respondWith(caches.match(r).then((h) => h || fetch(r).then((a) => { if (a.ok) { const k = a.clone(); caches.open(CACHE).then((c) => c.put(r, k)); } return a; })));
});
