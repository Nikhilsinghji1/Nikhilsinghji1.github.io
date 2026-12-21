// Minimal service worker: needed so browsers/app makers treat the site as installable.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { /* pass-through: always load from the network */ });
