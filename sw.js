// Offline shell for dMAT Practice Room.
// Bump CACHE when index.html changes so phones pick the new version up.
const CACHE = 'dmat-v5';
const SHELL = [
  './',
  './apple-touch-icon.png',
  './css/app.css',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './index.html',
  './js/app.js',
  './js/core/equations.js',
  './js/core/figures.js',
  './js/core/latin.js',
  './js/core/rng.js',
  './js/formulas.js',
  './js/ga-core.js',
  './js/ga-legacy.js',
  './js/ga/accounting.js',
  './js/ga/algorithms.js',
  './js/ga/argument.js',
  './js/ga/breakeven.js',
  './js/ga/chemistry.js',
  './js/ga/circuits.js',
  './js/ga/decay.js',
  './js/ga/elasticity.js',
  './js/ga/energy.js',
  './js/ga/eoq.js',
  './js/ga/ethics.js',
  './js/ga/finance.js',
  './js/ga/flowchart.js',
  './js/ga/genetics.js',
  './js/ga/history.js',
  './js/ga/hydro.js',
  './js/ga/kinematics.js',
  './js/ga/linreg.js',
  './js/ga/market.js',
  './js/ga/network.js',
  './js/ga/probability.js',
  './js/ga/research.js',
  './js/ga/sets.js',
  './js/ga/statistics.js',
  './js/ga/vectors.js',
  './manifest.webmanifest'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: cache whatever we get, serve it from cache next time (works offline).
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(CACHE).then(c =>
        c.match(req).then(hit =>
          hit || fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit)
        )
      )
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // Opening the app: try the network first, so a push shows up on the next open
  // rather than one open later. Fall back to the cached page when offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) caches.open(CACHE).then(c => c.put('./index.html', res.clone()));
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Everything else: serve the cached copy first so the app opens with no
  // network, and refresh it in the background.
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res && res.ok) caches.open(CACHE).then(c => c.put(req, res.clone()));
        return res;
      }).catch(() => hit || caches.match('./index.html'));
      return hit || net;
    })
  );
});
