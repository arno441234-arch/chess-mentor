// Работа без интернета. Номер версии приходит из app.js (sw.js?v=N), отдельно менять ничего не нужно.
// Страница: сначала сеть, без сети — сохранённая копия. Файлы с ?v= и шрифты: сразу из копии, они не меняются внутри версии.
const V = new URL(self.location).searchParams.get('v') || '0', NAME = 'chess-' + V, LOCAL = /^(localhost|127\.0\.0\.1)$/.test(self.location.hostname);
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'fonts/nunito-cyrillic.woff2', 'fonts/nunito-latin.woff2', 'fonts/pieces.woff2']
  .concat(['config', 'supabase', 'chess', 'content', 'content2', 'engine', 'app', 'puzzles'].map(f => f + '.js?v=' + V));
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('chess-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || /^\/(auth|rest)\//.test(u.pathname)) return; // сервер с прогрессом не трогаем
  const page = e.request.mode === 'navigate', key = page ? './' : e.request;
  const net = () => fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(NAME).then(x => x.put(key, c)); } return r; });
  const fixed = !LOCAL && !page && (u.searchParams.has('v') || u.pathname.includes('/fonts/') || u.pathname.includes('/icons/'));
  e.respondWith(fixed ? caches.match(key).then(r => r || net()) : net().catch(() => caches.match(key).then(r => r || Response.error())));
});
