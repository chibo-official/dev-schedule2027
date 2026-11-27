// インストール可能にするための最小のService Worker（キャッシュはしない＝常に最新の画面を表示）
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method === 'GET' && u.origin === location.origin) e.respondWith(fetch(e.request));
});
