// Offline-Betrieb. Bei Änderungen an der App die Versionsnummer erhöhen.
const V = 'doppelkopf-1.2.6';
const D = ['./', 'index.html', 'app.js', 'engine.js', 'bots.js', 'karten.js', 'tipp.js', 'figuren.js', 'statistik.js', 'ereignisse.js', 'berater.js', 'gegner.js', 'uebung.js', 'regelkunde.js', 'lehrtexte.js', 'alegreya-sans-400.woff2', 'alegreya-sans-500.woff2', 'alegreya-sans-700.woff2', 'alegreya-sans-800.woff2', 'grenze-gotisch-700.woff2', 'manifest.webmanifest', 'icon-tab.png', 'icon-192.png', 'icon-512.png'];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(D.map(x => new Request(x, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('doppelkopf-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => {
    const kopie = n.clone();
    if (n.ok) caches.open(V).then(c => c.put(e.request, kopie));
    return n;
  })));
});
