// Offline: hashed assets are immutable, so cache-first; the page shell is served
// from cache at once and refreshed in the background (fast on a bad network).
const CACHE = "eg-v1"; // must match src/main.tsx

self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.add("./"))); });
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return;
  const save = (key) => (res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); }
    return res;
  };
  if (r.mode === "navigate") {
    const net = fetch(r).then(save("./")); // every route is the same SPA shell
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match("./").then((hit) => hit || net));
    return;
  }
  e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then(save(r))));
});
