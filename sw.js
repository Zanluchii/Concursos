/* Service worker: guarda o app para funcionar sem internet.
   Ao publicar uma versão nova, aumente o número de VERSAO. */
const VERSAO = 'capi-v1';
importScripts('conteudo/mundos.js');

const ARQUIVOS = [
  './', 'index.html', 'manifest.webmanifest', 'css/estilo.css',
  'conteudo/mundos.js', 'js/util.js', 'js/estado.js', 'js/capi.js', 'js/exercicios.js', 'js/licao.js', 'js/telas.js', 'js/app.js',
  'icones/icone.svg', 'icones/icone-192.png', 'icones/icone-512.png', 'icones/icone-maskable-512.png',
  ...self.CONTEUDO.arquivos().map(a => 'conteudo/' + a)
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO && k !== 'capi-meta').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Responde do cache na hora e atualiza em segundo plano (abre rápido e funciona offline)
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSAO).then(async cache => {
    const salvo = await cache.match(req, { ignoreSearch: true });
    const rede = fetch(req).then(r => { if (r.ok) cache.put(req, r.clone()); return r; }).catch(() => salvo);
    return salvo || rede;
  }));
});

// Lembrete diário (Android/Chrome com o app instalado)
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'lembrete-diario') return;
  e.waitUntil((async () => {
    const c = await caches.open('capi-meta');
    const r = await c.match('ultimo-estudo');
    if (!r) return;
    const { ultimo, lembrete } = await r.json();
    const d = new Date();
    const hojeStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (lembrete && ultimo !== hojeStr && d.getHours() >= 17) {
      await self.registration.showNotification('A Capi está te esperando!', {
        body: '5 minutinhos no feed já mantêm sua sequência!', icon: 'icones/icone-192.png', badge: 'icones/icone-192.png', tag: 'lembrete'
      });
    }
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(ws => ws.length ? ws[0].focus() : self.clients.openWindow('./')));
});
