// Brassband Oefenmaatje – service worker
// Verhoog VERSIE bij iedere release, gelijk met APP_V in app.js.
const VERSIE = 'oefenmaatje-v33';
const BESTANDEN = ['./', './index.html', './styles.css', './app.js', './theory.js', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png', './icon-512-maskable.png', './NOTO-MUSIC-LICENSE.txt', './icon.svg', './photos/sop.jpg', './photos/cor.png', './photos/bug.jpg', './photos/alt.jpg', './photos/bar.jpg', './photos/tbn.png', './photos/btb.jpg', './photos/eup.jpg', './photos/bbb.jpg', './photos/ebb.jpg'];
const SCOPE = self.registration.scope;
const CACHE = VERSIE + ':' + SCOPE;
const EIGEN_PADEN = new Set(BESTANDEN.map(p => new URL(p, SCOPE).pathname));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE &&
        (/^oefenmaatje-v\d+$/.test(k) || /^oefenmaatje-v\d+:/.test(k) && k.endsWith(':'+SCOPE)))
        .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Alleen eigen appbestanden cachen; nooit foutpagina's of andere GitHub Pages-projecten.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin ||
      !url.href.startsWith(SCOPE) || !EIGEN_PADEN.has(url.pathname)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request, {cache:'no-cache'});
      if (!res.ok) {
        if (res.status >= 500) return await cache.match(e.request) || res;
        return res;
      }
      try { await cache.put(e.request, res.clone()); } catch (_) {}
      return res;
    } catch (_) {
      const cached = await cache.match(e.request, {ignoreSearch:true});
      if (cached) return cached;
      if (e.request.mode === 'navigate') return await cache.match('./index.html') || Response.error();
      return Response.error();
    }
  })());
});
