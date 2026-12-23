// CardIQ service worker — offline app shell, fresh HTML when online
const VERSION = 'cardiq-v14-2026-12-23';
const SHELL = ['./', './index.html', './data.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;                       // never touch API POSTs
  const url = new URL(req.url);
  if (url.hostname === 'api.anthropic.com' || url.hostname.endsWith('googleapis.com') && url.pathname.includes('/gmail')) return;

  // HTML + data.js: network-first so updates land immediately, cache fallback offline
  const isData = url.origin === location.origin && url.pathname.endsWith('/data.js');
  if (isData) {
    e.respondWith(fetch(req, {cache:'no-cache'}).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./data.js', copy)); return res; })
      .catch(() => caches.match('./data.js')));
    return;
  }
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('.html'))) {
    e.respondWith(fetch(req, {cache:'no-cache'}).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Same-origin assets + Google Fonts: stale-while-revalidate
  if (url.origin === location.origin || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    }));
  }
});
