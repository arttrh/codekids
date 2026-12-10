/* =========================================================
   Service worker do CodeKids
   - Deixa o app abrir mesmo sem internet.
   - "Rede primeiro": com internet, sempre pega a versão nova;
     sem internet, usa a cópia guardada.
   - NÃO mexe no progresso (ele fica no localStorage/IndexedDB).
   ========================================================= */
const CACHE = 'codekids-app-v4';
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

  const fromCache = () => caches.match(req, { ignoreSearch: true })
    .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined));

  const network = fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') return res;
    throw new Error('HTTP ' + res.status); // erro do servidor: tenta a cópia guardada
  });

  // guarda a versão nova no cache; o worker espera essa gravação terminar
  e.waitUntil(network
    .then(res => caches.open(CACHE).then(c => c.put(req, res.clone())))
    .catch(() => {}));

  e.respondWith(network.then(
    res => res.clone(),
    err => fromCache().then(hit => hit || fetch(req).catch(() => Response.error()))
  ));
});
