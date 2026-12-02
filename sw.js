// Service worker: makes the app (and the Python engine, after first use) work offline.
const APP = "pocket-python-app-v1";
const PY = "pocket-python-engine-v1"; // never deleted automatically: it is big
const SHELL = [
  "./", "index.html", "style.css", "app.js", "worker.js", "py/boot.py",
  "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png",
  "content/meta.js", "content/foundations.js", "content/stdlib.js", "content/data.js",
  "content/viz.js", "content/office.js", "content/web.js", "content/infra.js", "content/choose.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(APP).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("pocket-python-app-") && k !== APP).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Python engine + packages from the CDN: cache-first, saved forever once fetched.
  if (url.hostname === "cdn.jsdelivr.net" && url.pathname.startsWith("/pyodide/")) {
    e.respondWith((async () => {
      const cache = await caches.open(PY);
      const hit = await cache.match(url.href);
      if (hit) return hit;
      const res = await fetch(new Request(url.href, { mode: "cors", credentials: "omit" }));
      if (res.ok) cache.put(url.href, res.clone());
      return res;
    })());
    return;
  }

  // The app itself: show the saved copy instantly, refresh it quietly when online.
  if (url.origin === location.origin) {
    e.respondWith((async () => {
      const cache = await caches.open(APP);
      const hit = await cache.match(req, { ignoreSearch: true });
      const net = fetch(req).then((res) => {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      const res = await net;
      if (res) return res;
      if (req.mode === "navigate") return (await cache.match("index.html")) || Response.error();
      return Response.error();
    })());
  }
});
