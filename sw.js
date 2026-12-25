/* ТММ: сервис-воркер. Работа без сети + заготовка под пуш-напоминания. */
const CACHE = 'tmm-464';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Страница: сначала сеть (свежая версия). Нет ответа 3 секунды или нет сети — открываем копию, свежая докачается в фоне.
  if (r.mode === 'navigate') {
    const own = u.origin === location.origin && /^\/(index\.html)?$/.test(u.pathname), key = own ? './' : r;
    const net = fetch(r, { cache: 'no-cache' }).then(res => { if (!res.ok) return res; const c = res.clone(); return caches.open(CACHE).then(x => x.put(key, c)).catch(() => {}).then(() => res); });
    const copy = () => caches.match(key).then(m => m || (own ? undefined : caches.match('./')));
    e.waitUntil(net.catch(() => {}));
    e.respondWith(new Promise((ok, no) => {
      const t = setTimeout(() => copy().then(m => { if (m) ok(m); }), 3000);
      net.then(res => { clearTimeout(t); ok(res); }, err => { clearTimeout(t); copy().then(m => (m ? ok(m) : no(err))); });
    }));
    return;
  }
  // Свои файлы и шрифты: из кэша, в фоне обновляем.
  if (u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(r).then(m => {
      const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; }).catch(() => m);
      return m || net;
    }));
  }
});

// Пуш-напоминания (заработают, когда сервер начнёт их отправлять).
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Твой музыкальный менеджер', {
    body: d.body || 'Загляни в задачи на сегодня',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: d.tag || 'tmm',
    data: { url: d.url || './' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) { if ('focus' in w) return w.focus(); }
    return self.clients.openWindow(url);
  }));
});
