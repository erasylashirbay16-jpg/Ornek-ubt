/* Cache only the public homepage. Accounts, deep links, and APIs use the network. */
const cacheName = 'ornek-public-home-v1';
const home = new URL('/', self.location.origin).href;
const revalidateAfter = 30 * 1000;
const maxAge = 24 * 60 * 60 * 1000;

async function refreshHome(cache) {
  const response = await fetch(home, {cache: 'no-cache', credentials: 'omit'});
  if (response.ok && !response.redirected &&
      response.headers.get('Content-Type')?.includes('text/html')) {
    await cache.put(home, response.clone()).catch(() => {});
  }
  return response;
}

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    if (!(await cache.match(home))) {
      await refreshHome(cache).catch(() => {});
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.mode !== 'navigate' || request.method !== 'GET' || request.url !== home) return;

  const cached = caches.match(home, {cacheName}).catch(() => undefined);
  const state = cached.then(response => ({
    response,
    age: Date.now() - Date.parse(response?.headers.get('Date') || '')
  }));
  const refresh = state.then(({age}) => {
    if (age >= 0 && age < revalidateAfter) return;
    return caches.open(cacheName).then(refreshHome);
  });
  event.waitUntil(refresh.catch(() => {}));
  event.respondWith(state.then(({response, age}) => {
    if (response && age >= 0 && age < maxAge) return response;
    return refresh.catch(() => response || fetch(request));
  }));
});
