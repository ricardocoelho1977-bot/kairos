/* Kairos: guarda a app no aparelho para abrir sem rede.
   A página vem da rede quando há ligação (assim recebe as correções) e,
   sem rede ou com rede muito fraca, da cópia guardada. */
const CACHE = 'kairos-v2';
const APP = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('kairos-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const BASE = new URL('./', self.location).pathname;

function fromNetwork(req, key, ms) {
  return new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error('lento')), ms);
    fetch(req).then(r => {
      clearTimeout(t);
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
      res(r);
    }, err => { clearTimeout(t); rej(err); });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (url.pathname.startsWith(BASE + 'caderno/')) return; // o Caderno tem a sua própria cópia
    // a própria app: rede primeiro (até 4 s), depois a cópia guardada
    if (req.mode === 'navigate' || url.pathname === BASE || url.pathname === BASE + 'index.html') {
      e.respondWith(fromNetwork(req, 'index.html', 4000).catch(() => caches.match('index.html')));
      return;
    }
    // ícones e manifesto: cópia guardada primeiro
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
    return;
  }
  // tipos de letra (Google Fonts): usa a cópia e atualiza em segundo plano
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; });
      return hit || net;
    }));
  }
  // Google Drive e início de sessão Google: nunca passam pela cópia
});
