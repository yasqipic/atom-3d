// Service worker Salesman Cash Assistant: aplikasi tetap terbuka tanpa internet.
// Strategi: tampilkan dari cache dulu (cepat di lapangan), lalu ambil versi baru di belakang layar.
// Pembaruan aktif saat aplikasi dibuka berikutnya. Data pengguna (localStorage) tidak disentuh.
const CACHE = 'sca-app-252db58b3f';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('sca-app-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = isPage
      ? (await cache.match(req, { ignoreSearch: true })) || (await cache.match('./index.html'))
      : await cache.match(req);
    const fresh = fetch(req).then(res => {
      if (res && res.ok) cache.put(isPage ? './index.html' : req, res.clone());
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(fresh); return cached; }
    return (await fresh) || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
  }));
});
