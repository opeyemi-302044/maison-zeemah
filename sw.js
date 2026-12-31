const CACHE_NAME = "maison-zeemah-ng-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./privacy.html",
  "./style.css",
  "./manifest.json",
  "./image.jpeg",
  "./perfume.jpeg",
  "./perfume1.jpeg",
  "./perfume4.jpeg",
  "./clive-dorris.jpeg",
  "./perfume6.jpeg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
