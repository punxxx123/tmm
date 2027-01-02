/* ТММ: сервис-воркер. Работа без сети + заготовка под пуш-напоминания. */
const CACHE = 'tmm-522';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

// Страницы сайта из подвала лежат на устройстве: открываются и при плохой связи (v508: раньше через 3 секунды вместо них снова открывалось приложение).
const PAGES = ['oferta.html', 'privacy.html', 'soglasie.html', 'tarify.html', 'o-prilozhenii.html', 'stranicy.css?v=5'];
const EXTRA = SHELL.slice(1).concat(PAGES);
// Зависшее соединение не держим вечно (v509: из-за него новая версия могла не ставиться).
const slow = (req, ms, o) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); setTimeout(() => c.abort(), ms); return fetch(req, Object.assign({ signal: c.signal }, o)).finally(() => clearTimeout(t)); };
const byKey = k => caches.open(CACHE).then(c => c.match(k)).then(m => m || caches.match(k));

// Новая версия ставится, только если её страница скачалась целиком. Не скачалась — берём прежнюю копию, без копии не остаёмся.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c =>
    slow('./', 120000, { cache: 'no-cache' }).then(res => { if (!res.ok) throw 0; return c.put('./', res); }).catch(() => caches.match('./').then(m => m && c.put('./', m)))
      .then(() => Promise.all(EXTRA.map(u => c.add(PAGES.includes(u) ? new Request(u, { cache: 'no-cache' }) : u).catch(() => caches.match(u).then(m => m && c.put(u, m)).catch(() => {})))))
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
  const own = u.origin === location.origin && /^\/(index\.html)?$/.test(u.pathname), ask = own && (/[?&]u=([\w.-]+)/.exec(u.search) || [])[1];
  const isVer = (res, v) => res.clone().text().then(t => t.includes("var V='" + v + "'"));
  // Страница. Есть копия — открываем её сразу (v500: раньше ждали сеть 3 секунды). Новую версию скачивает установка этого файла
  // и само приложение запросом с ?u=версия; если она уже на устройстве, отдаём её, иначе ждём сеть до 12 секунд, потом копия.
  if (r.mode === 'navigate') {
    // Остальные страницы сайта открывает сам браузер, без посредника.
    if (!own && !(u.origin === location.origin && PAGES.includes(u.pathname.slice(1)))) return;
    const key = own ? './' : u.origin + u.pathname, stop = new AbortController();
    const copy = () => byKey(key).catch(() => undefined);
    let saved = Promise.resolve(), done;
    e.waitUntil(new Promise(x => { done = x; }));
    const net = () => fetch(u.origin + u.pathname + u.search, { cache: 'no-cache', credentials: 'same-origin', signal: stop.signal }).then(res => {
      if (res.ok) { const c = res.clone(); saved = caches.open(CACHE).then(x => x.put(key, c)).catch(() => {}); }
      return res;
    });
    e.respondWith(copy().then(old => (own && old ? (ask ? isVer(old, ask) : true) : false)).then(ready => copy().then(old => {
      if (ready) { done(); return old; }
      return new Promise(ok => {
        const kill = setTimeout(() => stop.abort(), 60000), t = setTimeout(() => ok(old || waitPage()), own || !old ? 12000 : 1500);
        net().then(res => { clearTimeout(t); ok(res.ok || !old ? res : old); return saved; }, () => { clearTimeout(t); ok(old || waitPage()); }).then(() => { clearTimeout(kill); done(); });
      });
    })));
    return;
  }
  // Приложение тихо докачивает новую версию: отвечаем, только когда она целиком сохранена на устройстве.
  if (ask) {
    e.respondWith(byKey('./').then(m => m && isVer(m, ask).then(y => y && m)).catch(() => 0).then(m => m || slow(u.href, 120000, { cache: 'no-cache' }).then(res => {
      if (!res.ok) return res;
      const c = res.clone();
      return isVer(res, ask).then(y => y && caches.open(CACHE).then(x => x.put('./', c))).catch(() => {}).then(() => res);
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

// Уведомления ТММ. Одинаковая метка: новое встаёт на место прежнего, в шторке не копится.
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Твой музыкальный менеджер', {
    body: d.body || 'Загляни в задачи на сегодня',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: d.tag || 'tmm',
    renotify: true,
    data: { url: d.url || './' }
  }));
});

// Нажали: открываем ТММ сразу на нужной задаче. Чужие адреса не открываем.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  let url = self.registration.scope;
  try { const u = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope); if (u.origin === location.origin) url = u.href; } catch (x) { /* откроем главную */ }
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    const w = ws.find(x => x.visibilityState === 'visible') || ws[0];
    if (!w || !('focus' in w)) return self.clients.openWindow(url);
    w.postMessage({ tmmGo: url });
    return w.focus().catch(() => self.clients.openWindow(url));
  }));
});
