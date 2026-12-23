// Internet nélküli működés: telepítéskor mindent eltesz, utána a tárolt példányból fut.
// Ha bármelyik fájl változik, a VERSION értékét is át kell írni.
const VERSION = 'erdei-suli-3';
importScripts('js/content.js?' + VERSION); // a változatszám miatt sosem a régi hanglistát olvassa
const AUDIO = [...Object.values(LINES).flatMap(o => Object.keys(o)), ...STORIES.map(s => s.id)];
const FILES = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'js/content.js', 'js/engine.js', 'js/art.js', 'js/space.js', 'js/app.js',
  'icons/icon-192.png', 'icons/icon-512.png', ...AUDIO.map(a => `audio/${a}.mp3`)];
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('erdei-suli') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const hit = await caches.match(e.request, { ignoreSearch: true });
    if (!hit) return fetch(e.request);
    // a hanglejátszó részleteket (Range) is kérhet
    const range = /bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range') || '');
    if (!range) return hit;
    const buf = await hit.arrayBuffer(), a = +range[1], b = range[2] ? Math.min(+range[2], buf.byteLength - 1) : buf.byteLength - 1;
    return new Response(buf.slice(a, b + 1), {
      status: 206,
      headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${b}/${buf.byteLength}`, 'Content-Length': String(b - a + 1) }
    });
  })());
});
