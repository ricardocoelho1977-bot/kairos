/* Cálculo de Cabos: guarda a app no aparelho para abrir sem rede.
   Abre sempre da cópia guardada e atualiza-a em segundo plano. */
const CACHE = 'cabos-v10';
const APP = ['./', 'index.html', 'manifest.json', 'cabos-192.png', 'cabos-512.png', 'cabos-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('cabos-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const BASE = new URL('./', self.location).pathname;

// a própria app abre logo da cópia guardada (rápido, mesmo com rede fraca);
// em segundo plano vai buscar a versão nova e, se mudou, avisa a página
function appShell(e, key) {
  const net = fetch(e.request, { cache: 'no-cache' }).then(async r => {
    if (!r.ok) return r;
    const c = await caches.open(CACHE), old = await c.match(key), txt = await r.clone().text();
    await c.put(key, r.clone());
    if (old && (await old.text()) !== txt) (await self.clients.matchAll()).forEach(cl => cl.postMessage('nova-versao'));
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(caches.match(key).then(hit => hit || net));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (!url.pathname.startsWith(BASE)) return;
    if (req.mode === 'navigate' || url.pathname === BASE || url.pathname === BASE + 'index.html') return appShell(e, BASE + 'index.html');
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
    return;
  }
  // tipos de letra: cópia guardada primeiro
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    })));
  }
});
