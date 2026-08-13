const CACHE_NAME = "v1";
const ASSETS = [
  "./",
  "./index.html",
  "./src/styles/styles.css",
  "./src/scripts/state.js",
  "./src/scripts/data.js",
  "./src/scripts/actions.js",
  "./src/scripts/render.js",
  "./src/scripts/script.js",
  "./assets/images/favicon.png",
  "./assets/images/favicon.svg",
  "./manifest.json",
  "./assets/data/architecture_gamedev.json",
  "./assets/data/colonist_stack.json",
  "./assets/data/devops_process.json",
  "./assets/data/javascript.json",
  "./assets/data/nodejs_backend.json",
  "./assets/data/pixijs_rendering.json",
  "./assets/data/postgresql.json",
  "./assets/data/redis.json",
  "./assets/data/typescript.json",
  "./assets/data/websockets_realtime.json",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request)),
  );
});
