// MSP Musician offline cache. Bump VERSION whenever you push a new index.html.
const VERSION = 'musician-v60';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png', 'icons/icon-maskable-512.png', 'brand/msp-logo.png', 'brand/msp-letters.png', 'lib/pdf.min.js', 'lib/pdf.worker.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // Only drop old copies of this app: MSP Vocalist and the stem engine keep their own caches on the same site.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('musician-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts: keep a copy so charts look right offline.
  if (url.origin !== location.origin) {
    if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(cacheFirst(req));
    return;
  }
  // Stem engine: served from the copy saved by the Stems tab (msp-stems-engine-v1), never added to the app cache.
  if (url.pathname.includes('/stems/')) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
    return;
  }
  // The page itself and the band library: try the network first so updates arrive, fall back to the saved copy.
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html') || url.pathname.endsWith('library.json') || url.pathname.endsWith('contact.json')) {
    e.respondWith(networkFirst(req));
    return;
  }
  // Everything else (libraries, icons, scan reader data): saved copy first.
  e.respondWith(cacheFirst(req));
});
async function networkFirst(req) {
  const c = await caches.open(VERSION);
  try {
    const res = await fetch(req, { cache: 'no-cache' });
    if (res.ok) c.put(req, res.clone());
    return res;
  } catch (err) {
    return (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await c.match('index.html') : Response.error());
  }
}
async function cacheFirst(req) {
  const c = await caches.open(VERSION);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') c.put(req, res.clone());
  return res;
}
