const CACHE = 'pamuk-v16';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // hava durumu gibi dış istekler doğrudan ağdan gelir

  if (e.request.mode === 'navigate') {
    // Sayfa önce ağdan (güncel kalsın), yoksa önbellekten
    e.respondWith(
      fetch(e.request)
        .then(res => {
          // Kopya hemen alınmalı: yanıt sayfaya verildikten sonra klonlanamaz
          if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./index.html', copy))); }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Diğer dosyalar önce önbellekten
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      caches.open(CACHE).then(c => c.put(e.request, res.clone()));
      return res;
    }))
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(cs => cs.length ? cs[0].focus() : self.clients.openWindow('./'))
  );
});
