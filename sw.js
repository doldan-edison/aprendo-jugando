// Funciona sin internet: guarda todo y lo actualiza en segundo plano.
const CACHE = 'aprendo-v8';
const ARCHIVOS = ['./', 'index.html', 'app.js?v=8', 'estilo.css?v=8', 'manifest.webmanifest',
  'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/icono-maskable.png', 'iconos/apple-touch.png'].concat(["emoji/1f30a.svg","emoji/1f319.svg","emoji/1f31e.svg","emoji/1f31f.svg","emoji/1f338.svg","emoji/1f33d.svg","emoji/1f347.svg","emoji/1f349.svg","emoji/1f34a.svg","emoji/1f34b.svg","emoji/1f34c.svg","emoji/1f34d.svg","emoji/1f34e.svg","emoji/1f350.svg","emoji/1f351.svg","emoji/1f352.svg","emoji/1f353.svg","emoji/1f355.svg","emoji/1f357.svg","emoji/1f35a.svg","emoji/1f35e.svg","emoji/1f366.svg","emoji/1f36a.svg","emoji/1f381.svg","emoji/1f382.svg","emoji/1f388.svg","emoji/1f392.svg","emoji/1f3b8.svg","emoji/1f3b9.svg","emoji/1f3cd.svg","emoji/1f3e0.svg","emoji/1f40a.svg","emoji/1f40d.svg","emoji/1f410.svg","emoji/1f411.svg","emoji/1f414.svg","emoji/1f418.svg","emoji/1f419.svg","emoji/1f41c.svg","emoji/1f41d.svg","emoji/1f41e.svg","emoji/1f41f.svg","emoji/1f422.svg","emoji/1f424.svg","emoji/1f426.svg","emoji/1f427.svg","emoji/1f428.svg","emoji/1f42c.svg","emoji/1f42d.svg","emoji/1f42e.svg","emoji/1f42f.svg","emoji/1f430.svg","emoji/1f431.svg","emoji/1f433.svg","emoji/1f434.svg","emoji/1f435.svg","emoji/1f436.svg","emoji/1f437.svg","emoji/1f438.svg","emoji/1f43b.svg","emoji/1f43c.svg","emoji/1f43f.svg","emoji/1f440.svg","emoji/1f452.svg","emoji/1f455.svg","emoji/1f45f.svg","emoji/1f468.svg","emoji/1f469.svg","emoji/1f49b.svg","emoji/1f4a7.svg","emoji/1f4d6.svg","emoji/1f4f1.svg","emoji/1f4fa.svg","emoji/1f501.svg","emoji/1f50a.svg","emoji/1f50d.svg","emoji/1f511.svg","emoji/1f514.svg","emoji/1f680.svg","emoji/1f681.svg","emoji/1f682.svg","emoji/1f68c.svg","emoji/1f691.svg","emoji/1f692.svg","emoji/1f693.svg","emoji/1f697.svg","emoji/1f69a.svg","emoji/1f69c.svg","emoji/1f6a2.svg","emoji/1f6aa.svg","emoji/1f6b2.svg","emoji/1f6cf.svg","emoji/1f6f6.svg","emoji/1f941.svg","emoji/1f944.svg","emoji/1f955.svg","emoji/1f95a.svg","emoji/1f95b.svg","emoji/1f96d.svg","emoji/1f980.svg","emoji/1f981.svg","emoji/1f983.svg","emoji/1f984.svg","emoji/1f986.svg","emoji/1f989.svg","emoji/1f98a.svg","emoji/1f98b.svg","emoji/1f98d.svg","emoji/1f98e.svg","emoji/1f992.svg","emoji/1f993.svg","emoji/1f995.svg","emoji/1f996.svg","emoji/1f99b.svg","emoji/1f99c.svg","emoji/1f9c0.svg","emoji/1f9c7.svg","emoji/1f9f8.svg","emoji/1f9fc.svg","emoji/1fa80.svg","emoji/1fa81.svg","emoji/1fa91.svg","emoji/1faa5.svg","emoji/23f0.svg","emoji/25b6.svg","emoji/25c0.svg","emoji/2600.svg","emoji/2601.svg","emoji/2602.svg","emoji/2615.svg","emoji/2699.svg","emoji/26bd.svg","emoji/2708.svg","emoji/270f.svg","emoji/2716.svg","emoji/2728.svg","emoji/2764.svg","emoji/2795.svg","emoji/2b05.svg","emoji/2b50.svg"]);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(guardado => {
    const red = fetch(e.request).then(resp => {
      if (resp && (resp.ok || resp.type === 'opaque')) {
        const copia = resp.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
      }
      return resp;
    }).catch(() => guardado);
    return guardado || red;
  }));
});
