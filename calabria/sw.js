// Tiene l'app sul dispositivo: dopo la prima apertura funziona senza rete.
// Con la rete controlla se sul sito c'è una versione nuova e la usa dalla volta dopo.
const DEPOSITO = 'fungifind-calabria';
self.addEventListener('install', e => e.waitUntil(caches.open(DEPOSITO).then(c => c.addAll(['./', 'app.webmanifest', 'icona-192.png', 'icona-512.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const k = u.pathname.replace(/index\.html$/, '');
  e.respondWith(caches.open(DEPOSITO).then(async c => {
    const salvata = await c.match(k);
    const nuova = fetch(u.href, {cache: 'no-cache'}).then(async r => {
      if (r.ok && (!salvata || r.headers.get('etag') !== salvata.headers.get('etag') || r.headers.get('last-modified') !== salvata.headers.get('last-modified'))) await c.put(k, r.clone());
      return r;
    });
    if (!salvata) return nuova;
    e.waitUntil(nuova.catch(() => {})); return salvata;
  }));
});
