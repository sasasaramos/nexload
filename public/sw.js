// Minimal no-op service worker — required so Chrome enables the install prompt.
// Intentionally does NOT cache anything to avoid serving stale content.
self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {
  // Pass-through: let the network handle everything.
});
