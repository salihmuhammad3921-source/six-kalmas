const CACHE = "kalimay-v3";

const FILES = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./icon-180.png",
    "./icon-192.png",
    "./icon-512.png"
];

// Install
self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE).then(cache => {
            return cache.addAll(FILES);
        })
    );

    self.skipWaiting();
});

// Activate
self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(keys => {

            return Promise.all(
                keys
                    .filter(key => key !== CACHE)
                    .map(key => caches.delete(key))
            );

        })
    );

    self.clients.claim();
});

// Offline Support
self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") return;

    event.respondWith(

        fetch(event.request)
            .then(response => {

                if (response.ok) {

                    const copy = response.clone();

                    caches.open(CACHE).then(cache => {
                        cache.put(event.request, copy);
                    });

                }

                return response;

            })
            .catch(async () => {

                const cached = await caches.match(event.request);

                if (cached) return cached;

                return new Response("Internet connection required", {
                    status: 503
                });

            })

    );

});