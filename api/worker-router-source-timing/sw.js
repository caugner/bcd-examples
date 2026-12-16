self.addEventListener("install", function (event) {
  self.skipWaiting();
  if (event.addRoutes) {
    event.waitUntil(
      event.addRoutes([
        {
          condition: {
            urlPattern: {
              pathname: "/api/worker-router-source-timing/routed.txt",
            },
          },
          source: "network",
        },
      ])
    );
  }
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
  if (new URL(event.request.url).pathname.endsWith("/handled.txt")) {
    event.respondWith(fetch(event.request));
  }
});
