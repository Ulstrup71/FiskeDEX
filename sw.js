// Gør appen tilgængelig offline (f.eks. ude ved vandet uden dækning).
const CACHE = "fiskedex-v17";
const ASSETS = [
  "./", "index.html", "css/styles.css", "js/app.js", "js/db.js", "js/species.js", "js/illustrations.js", "js/map.js", "js/icons.js", "js/regler.js", "js/storrelse.js", "vendor/fonts/fonts.css",
  "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css",
  "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png",
  "icons/maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-64.png", "icons/logo-96.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Netværk først (så opdateringer kommer med), cache som fallback offline.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
