/* Depth of Field Studio — Redirect Service Worker
 * Clears old offline caches and unregisters itself so returning users
 * are forwarded cleanly to https://roztokino.github.io/cine-studio/tools/dof-studio/
 */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => {
        clients.forEach((client) => {
          client.navigate('https://roztokino.github.io/cine-studio/tools/dof-studio/');
        });
      })
  );
});
