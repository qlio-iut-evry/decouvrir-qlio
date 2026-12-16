'use strict';
// Fichier genere par outils/hors-ligne.py : ne pas modifier a la main.
const CACHE = 'qlio-tel-a581b8903a';
const FICHIERS = ['./', 'css/fonts.css', 'css/style.css', 'fonts/barlow-condensed-latin-500-normal.woff2', 'fonts/barlow-condensed-latin-600-normal.woff2', 'fonts/barlow-condensed-latin-700-normal.woff2', 'fonts/barlow-condensed-latin-800-normal.woff2', 'fonts/inter-latin-400-normal.woff2', 'fonts/inter-latin-500-normal.woff2', 'fonts/inter-latin-600-normal.woff2', 'fonts/inter-latin-700-normal.woff2', 'fonts/inter-latin-800-normal.woff2', 'img/apple-touch-icon.png', 'img/halle-3-4.jpg', 'img/icone-192.png', 'img/icone-512.png', 'img/icone-masque-512.png', 'img/lean-lab.jpg', 'img/lignes-karting.jpg', 'img/logo-qlio.png', 'img/photo-atelier.jpg', 'img/photo-audit.jpg', 'img/photo-digital.jpg', 'img/photo-diplome.jpg', 'img/photo-entrepot.jpg', 'img/photo-equipe.jpg', 'img/photo-erp.jpg', 'img/photo-formation.jpg', 'img/photo-hse.jpg', 'img/photo-lean.jpg', 'img/photo-planning.jpg', 'img/photo-port.jpg', 'img/photo-qualite.jpg', 'img/photo-robot.jpg', 'img/photo-supply.jpg', 'img/photo-tablette.jpg', 'img/photo-usine.jpg', 'img/u-assemblage.jpg', 'img/u-entrepot.jpg', 'img/u-machines.jpg', 'img/u-omron.jpg', 'img/u-supervision.jpg', 'img/up-ligne.jpg', 'js/app.js', 'js/contenu.js', 'js/defis.js', 'js/icones.js', 'js/noyau.js', 'js/outils.js', 'js/presentation.js', 'js/visite.js', 'manifest.webmanifest', 'son/clic.wav', 'son/etape.wav', 'son/fin.wav', 'son/ko.wav', 'son/ok.wav', 'son/tic.wav'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('qlio-tel-') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || new URL(e.request.url).pathname.includes('/complet/')) return;
  if (new URL(e.request.url).pathname.includes('/usine3d/')) {
    e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request.url, { cache: 'no-cache' }).catch(() => fetch(e.request)).then((n) => { if (n.ok) e.waitUntil(c.put(e.request, n.clone())); return n; }))));
    return;
  }
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then((c) => c.match(page ? './' : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
