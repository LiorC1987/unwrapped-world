/* Unwrapped World service worker: makes the site installable and quicker to reopen.
   Pages always come from the network first (so updates show at once), with the last
   copy as a fallback offline. The site's own data files are served from cache and
   refreshed in the background. Other sites (map tiles, sign-in, database) are never touched. */
const CACHE = 'uw-v3';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        /* no-cache: always ask GitHub whether the page changed, instead of reusing a copy for up to 10 minutes */
        const res = await fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' });
        if (res.ok) (await caches.open(CACHE)).put('/', res.clone());
        return res;
      } catch (err) {
        return (await caches.match('/')) || Response.error();
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    const fresh = fetch(req, { cache: 'no-cache' }).then((res) => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => hit);
    return hit || fresh;
  })());
});
