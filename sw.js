// Erst Netz, sonst Speicher: online immer aktuell, offline spielbar. Kiwi-Anfragen werden nie gespeichert.
const CACHE = 'wohin-2';
const DATEIEN = ['./', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'fonts/overpass-latin-wght-normal.woff2', 'fonts/overpass-latin-ext-wght-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('wohin-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(a => {
    if (a.ok) { const k = a.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, k))); }
    return a;
  }).catch(async () => (await caches.match(r, { ignoreSearch: true })) || (r.mode === 'navigate' && await caches.match('./')) || Response.error()));
});
