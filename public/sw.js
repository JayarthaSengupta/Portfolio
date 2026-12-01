// Shows custom pages when a page navigation fails. Works from the second page load,
// after this worker has installed. Bump VERSION when you edit the fallback pages.
const VERSION = "fallbacks-v1";
const PAGES = { offline: "/offline.html", timeout: "/408.html", unavailable: "/503.html" };
const TIMEOUT_MS = 15000;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(Object.values(PAGES))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function fallback(page, status) {
  const cached = await caches.match(page);
  if (!cached) return Response.error();
  return new Response(await cached.text(), { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith((async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(event.request, { signal: controller.signal });
      if (response.status === 408) return fallback(PAGES.timeout, 408);
      if (response.status === 503) return fallback(PAGES.unavailable, 503);
      return response;
    } catch {
      return controller.signal.aborted ? fallback(PAGES.timeout, 408) : fallback(PAGES.offline, 503);
    } finally {
      clearTimeout(timer);
    }
  })());
});
