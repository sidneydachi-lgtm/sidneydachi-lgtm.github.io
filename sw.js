// Service worker da tela inicial. Só cuida dos arquivos da própria tela inicial;
// todo o resto (os apps em /SmartClinicAI/, /NeuroClinic/ etc.) passa direto, sem interferência.
const V = 'hub-v1';
const FILES = ['/', '/index.html', '/manifest.webmanifest', '/icons/smart.png', '/icons/nefro.png', '/icons/neuro.png', '/icons/emerg.png', '/icon-192.png', '/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !FILES.includes(u.pathname)) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match('/'))));
});
