/* =========================================================
   Service worker do CodeKids
   - Deixa o app abrir mesmo sem internet.
   - "Rede primeiro": com internet, sempre pega a versão nova;
     sem internet, usa a cópia guardada.
   - NÃO mexe no progresso (ele fica no localStorage/IndexedDB).
   ========================================================= */
const CACHE = 'codekids-app-v3';
const FILES = ['./','index.html','style.css','store.js','mascot.js','motion.js','data1.js','data2.js','data3.js','train.js','app.js','vendor/gsap.min.js','manifest.webmanifest','icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('codekids-app-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !isFont) return;

  e.respondWith(
    fetch(req)
      .then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined))
        .then(hit => hit || Response.error()))
  );
});
