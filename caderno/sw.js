/* Caderno: guarda a app no aparelho para abrir sem rede.
   A página vem da rede quando há ligação (assim recebe as correções) e,
   sem rede ou com rede muito fraca, da cópia guardada. */
const CACHE = 'caderno-v1';
const APP = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];
// bibliotecas para exportar e importar PDF (guardadas para funcionarem sem rede)
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(APP);
    await Promise.all(LIBS.map(u => fetch(u, { mode: 'cors' }).then(r => r.ok && c.put(u, r)).catch(() => {})));
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('caderno-') && k !== CACHE).map(k => caches.delete(k))))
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
    if (!url.pathname.startsWith(BASE)) return;
    // a própria app: rede primeiro (até 4 s), depois a cópia guardada
    if (req.mode === 'navigate' || url.pathname === BASE || url.pathname === BASE + 'index.html') {
      e.respondWith(fromNetwork(req, BASE + 'index.html', 4000).catch(() => caches.match(BASE + 'index.html')));
      return;
    }
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
    return;
  }
  // bibliotecas de PDF e tipos de letra: cópia guardada primeiro
  if (url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    })));
  }
  // Google Drive e início de sessão Google: nunca passam pela cópia
});
