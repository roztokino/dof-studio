/* Depth of Field Studio — Offline Service Worker (© 2027 György László)
 * Bump CACHE_VERSION whenever you update index.html, manifest.json, or assets
 * so returning PWA users refresh their offline copy automatically.
 */
const CACHE_VERSION = 'dof-studio-v43';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './vendor/tailwindcss.min.js',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './assets/hero_female.webp',
  './assets/hero_male.webp',
  './assets/bg_figure.webp',
  './assets/hero_bust.webp',
  './assets/fg_clapper.webp',
  './assets/fg_lightbulb.webp',
  './assets/fg_candle.webp',
  './assets/bg_avenue_day.jpg',
  './assets/bg_avenue_night.jpg',
  './assets/bg_avenue_night_360.jpg',
  './assets/bg_avenue_night_depth.png',
  './assets/inf_sky_clouds.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Only cache same-origin requests; let external links (CML, AUB, etc.) go straight to network
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first so updates land quickly, falling back to cached shell offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then((m) => m || caches.match('./')))
    );
    return;
  }

  // Static app assets: cache-first with background refresh
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
