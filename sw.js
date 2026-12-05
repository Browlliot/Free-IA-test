const CACHE = "mon-ia-v4";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "index.html"]))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  const utile = u.origin === location.origin || ["esm.run", "cdn.jsdelivr.net"].includes(u.hostname);
  if (e.request.method !== "GET" || !utile) return;
  const reseau = () => fetch(e.request).then(r => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); }
    return r;
  });
  // Page du site : version en ligne d'abord. Bibliothèque : cache d'abord.
  e.respondWith(u.origin === location.origin
    ? reseau().catch(() => caches.match(e.request))
    : caches.match(e.request).then(h => h || reseau()));
});
