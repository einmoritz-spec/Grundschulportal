/* Grundschulportal – Offline-Cache: erst Netz, sonst Cache */
const CACHE = "gsp-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const kopie = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, kopie));
    return r;
  }).catch(() => caches.match(e.request)));
});
