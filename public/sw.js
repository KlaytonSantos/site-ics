// Guarda as páginas visitadas para leitura sem internet.
// Páginas: rede primeiro, cópia guardada se a rede falhar. Arquivos estáticos: cópia primeiro.
const CACHE = 'aied-folha-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches
      .keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (ev) => {
  const pedido = ev.request;
  if (pedido.method !== 'GET') return;
  const url = new URL(pedido.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;

  const ehPagina = pedido.mode === 'navigate' || pedido.headers.get('accept')?.includes('text/html');
  if (ehPagina) {
    ev.respondWith(
      fetch(pedido)
        .then((resp) => {
          const copia = resp.clone();
          caches.open(CACHE).then((c) => c.put(pedido, copia));
          return resp;
        })
        .catch(() => caches.match(pedido).then((r) => r || caches.match(self.registration.scope))),
    );
    return;
  }
  ev.respondWith(
    caches.match(pedido).then(
      (guardado) =>
        guardado ||
        fetch(pedido).then((resp) => {
          if (resp.ok) {
            const copia = resp.clone();
            caches.open(CACHE).then((c) => c.put(pedido, copia));
          }
          return resp;
        }),
    ),
  );
});
