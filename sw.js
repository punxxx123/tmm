/* ТММ: сервис-воркер. Работа без сети + заготовка под пуш-напоминания. */
const CACHE = 'tmm-499b';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

const EXTRA = SHELL.slice(1);
const byKey = k => caches.open(CACHE).then(c => c.match(k)).then(m => m || caches.match(k));

// Новая версия ставится, только если её страница скачалась целиком. Не скачалась — берём прежнюю копию, без копии не остаёмся.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c =>
    c.add(new Request('./', { cache: 'no-cache' })).catch(() => caches.match('./').then(m => m && c.put('./', m)))
      .then(() => Promise.all(EXTRA.map(u => c.add(u).catch(() => caches.match(u).then(m => m && c.put(u, m)).catch(() => {})))))
  ).catch(() => {}).then(() => self.skipWaiting()));
});

// Прежние копии удаляем, только когда новая точно лежит на устройстве.
self.addEventListener('activate', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.match('./')).then(m => m && caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))).catch(() => {}).then(() => self.clients.claim()));
});

// Сеть молчит, а копии нет: вместо чёрного экрана говорим, что происходит, и пробуем снова.
const waitPage = () => new Response('<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0a0b10"><title>ТММ</title><body style="margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;box-sizing:border-box;padding:24px;background:#0a0b10;color:#fff;font:17px/1.45 -apple-system,system-ui,sans-serif;text-align:center"><b style="font-size:20px">Плохая связь</b><span style="max-width:320px">Пробую открыть ТММ ещё раз. Твои данные на месте.</span><button onclick="location.reload()" style="min-height:50px;padding:0 24px;border:0;border-radius:14px;background:#f5c842;color:#111;font:inherit;font-weight:700">Попробовать сейчас</button><script>setTimeout(function(){location.reload()},6000)</scr' + 'ipt></body></html>', { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Страница: сначала сеть (свежая версия). Не скачалась за 3 секунды — открываем копию, свежая докачается в фоне.
  if (r.mode === 'navigate') {
    const own = u.origin === location.origin && /^\/(index\.html)?$/.test(u.pathname), key = own ? './' : r;
    const stop = new AbortController(), kill = setTimeout(() => stop.abort(), 60000);
    let saved = Promise.resolve();
    const net = fetch(r, { cache: 'no-cache', signal: stop.signal }).then(res => {
      if (res.ok) { const c = res.clone(); saved = caches.open(CACHE).then(x => x.put(key, c)).catch(() => {}); }
      return res;
    });
    const copy = () => byKey(key).then(m => m || (own ? undefined : byKey('./'))).catch(() => undefined);
    e.waitUntil(net.then(() => saved).catch(() => {}).then(() => clearTimeout(kill)));
    e.respondWith(copy().then(old => new Promise(ok => {
      // копия есть — ждём свежую целиком, но не дольше 3 секунд; копии нет — отдаём сеть сразу, как ответит
      const t = setTimeout(() => ok(old || waitPage()), old ? 3000 : 12000);
      net.then(res => (old && res.ok ? saved : Promise.resolve()).then(() => { clearTimeout(t); ok(res.ok || !old || res.status < 500 ? res : old); }), () => { clearTimeout(t); ok(old || waitPage()); });
    })));
    return;
  }
  // Свои файлы, в том числе шрифты: из кэша, в фоне обновляем.
  if (u.origin === location.origin) {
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
