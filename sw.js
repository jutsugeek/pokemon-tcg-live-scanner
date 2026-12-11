// Service worker desativado temporariamente
self.addEventListener('install', () => {});
self.addEventListener('fetch', event => {
  event.respondWith(fetch(event.request));
});