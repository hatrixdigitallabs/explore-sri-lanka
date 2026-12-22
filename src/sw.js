/*
 * Offline copy of the app. The plugin in vite.config.ts fills in VERSION and FILES.
 * A new version takes over once every open tab is closed, so a page never mixes
 * files from two builds. Photos, fonts and map tiles are not stored.
 */
const VERSION = '__VERSION__';
const FILES = __FILES__;
const PREFIX = 'esl-app-';
const CACHE = PREFIX + VERSION;
const PAGE_TIMEOUT_MS = 4000;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))),
  );
});

/** Latest page from the network; the stored one if offline or the signal is too weak. */
async function page(request) {
  const cache = await caches.open(CACHE);
  try {
    return await fetch(request, { signal: AbortSignal.timeout(PAGE_TIMEOUT_MS) });
  } catch {
    return (await cache.match('./', { ignoreVary: true })) ?? Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(page(request));
    return;
  }
  // ignoreVary: servers send "Vary: Origin", which would stop page scripts matching the stored copy.
  event.respondWith(
    caches.open(CACHE).then(async (c) => (await c.match(request, { ignoreVary: true })) ?? fetch(request)),
  );
});
