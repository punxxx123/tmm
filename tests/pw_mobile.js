// v381+: после «о себе» — выбор модели (obModel); v368+: площадки на шаге 4 не отмечены заранее — тест отмечает сам.
const { chromium, devices } = require('playwright');
const path = require('path'), fs = require('fs');
const [file, fx, man] = process.argv.slice(2);
const FX = fs.readFileSync(fx, 'utf8');
const URL = 'file://' + path.resolve(file);
let bugs = 0;
const ok = (c, m, d) => { if (c) console.log('OK   ' + m); else { bugs++; console.log('BUG  ' + m + (d ? ' → ' + d : '')); } };
const warn = m => console.log('WARN ' + m);
const sec = async f => { try { await f() } catch (e) { ok(false, 'раздел теста упал', String(e.message || e).split('\n')[0]) } };
const UA = {
  ios: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
  iya: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 YaBrowser/25.8.3.512.10 SA/3 Mobile/15E148 Safari/604.1',
  icr: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/139.0.7258.76 Mobile/15E148 Safari/604.1',
  and: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Mobile Safari/537.36',
  aya: 'Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 YaBrowser/25.8.1.100.00 SA/3 Mobile Safari/537.36',
  app: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Telegram-iOS/11.0'
};
const LOAD = f => { const d = JSON.parse(f); AU.cur = 't@t.ru'; AU.acc['t@t.ru'] = { pv: ['email'] }; S = d.S; ob = 0; mod = ''; tipOff = true; try { S.hn = { rel: 1, grid: 1, tasks: 1, prof: 1, stat: 1 } } catch (e) { }; render() };
async function open(b, ua, opt = {}) {
  const ctx = await b.newContext({ viewport: { width: opt.w || 390, height: opt.h || 844 }, isMobile: true, hasTouch: true, userAgent: ua, deviceScaleFactor: 2 });
  if (opt.init) await ctx.addInitScript(opt.init);
  const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.dismiss());
  await pg.clock.setFixedTime(new Date('2026-12-01T12:00:00+03:00'));
  await pg.goto(URL); await pg.waitForTimeout(300);
  if (!opt.empty) { await pg.evaluate(LOAD, FX); await pg.waitForTimeout(100); if (!(await pg.evaluate(() => !!AU.cur && !!P()))) throw new Error('профиль не загрузился'); }
  return { ctx, pg, errs };
}
(async () => {
  const b = await chromium.launch(require('fs').existsSync('/opt/pw-browsers/chromium')?{executablePath:'/opt/pw-browsers/chromium'}:{});
  await sec(async () => {
    const { ctx, pg, errs } = await open(b, UA.ios, { empty: 1 });
    const h = await pg.evaluate(() => ({
      man: !!document.querySelector('link[rel=manifest]'), ico: !!document.querySelector('link[rel=apple-touch-icon]'),
      cap: document.querySelector('meta[name=apple-mobile-web-app-capable]')?.content, th: document.querySelector('meta[name=theme-color]')?.content,
      ttl: document.querySelector('meta[name=apple-mobile-web-app-title]')?.content,
      zoom: [...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => r.cssText && r.cssText.includes('-webkit-touch-callout') && r.cssText.includes('16px')) } catch (e) { return false } })
    }));
    ok(h.man && h.ico && h.cap === 'yes' && h.th && h.ttl, 'шапка: манифест, иконка, мета для экрана «Домой»', JSON.stringify(h));
    ok(h.zoom, 'iOS: поля ввода не меньше 16px (нет автоувеличения при нажатии)');
    if (man) {
      try { const m = JSON.parse(fs.readFileSync(man, 'utf8')); ok(m.display === 'standalone' && m.short_name && m.start_url && (m.icons || []).some(i => i.sizes === '512x512') && (m.icons || []).some(i => i.sizes === '192x192'), 'манифест: standalone, название, иконки 192 и 512'); }
      catch (e) { ok(false, 'манифест читается', e.message); }
    }
    ok(!errs.length, 'нет ошибок JS при первом запуске', errs.join('; '));
    await ctx.close();
  });
  for (const w of [390, 320]) await sec(async () => {
    const { ctx, pg, errs } = await open(b, UA.ios, { w });
    const SCR = [['главная', "tab='home'"], ['задачи', "tab='tasks'"], ['релизы', "tab='rel'"], ['сетка', "tab='rel';rv='grid'"], ['статистика', "tab='stat'"], ['профиль', "tab='more'"], ['соцсети', "tab='more';sub='soc'"], ['стратегия', "tab='more';sub='pos'"], ['форматы', "tab='more';sub='fmt'"]];
    const bad = [];
    for (const [n, c] of SCR) {
      const r = await pg.evaluate(c => { mod = ''; sub = null; relV = null; rv = 'list'; eval(c); render(); scrollTo(0, 0); return { ox: document.documentElement.scrollWidth - innerWidth, nan: /\b(undefined|NaN)\b/.test(document.getElementById('app').innerText) } }, c);
      if (r.ox > 0 || r.nan) bad.push(n + (r.ox > 0 ? ' шире экрана на ' + r.ox + 'px' : '') + (r.nan ? ' undefined/NaN' : ''));
    }
    ok(!bad.length && !errs.length, `экраны ${w}px: нет прокрутки вбок, undefined/NaN и ошибок JS`, bad.concat(errs).join('; '));
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg, errs } = await open(b, UA.ios);
    await pg.evaluate(() => { go('home') }); const h0 = await pg.evaluate(() => history.length);
    await pg.locator('.tabs button').nth(1).tap(); await pg.waitForTimeout(100);
    ok(await pg.evaluate(() => tab) === 'tasks' && await pg.evaluate(() => history.length) > h0, 'тап по вкладке открывает её и записывает шаг в историю');
    await pg.goBack(); await pg.waitForTimeout(150);
    ok(await pg.evaluate(() => tab) === 'home', '«назад» с вкладки возвращает на главную, а не закрывает приложение');
    await pg.evaluate(() => { go('more'); sub = 'fmt'; render() });
    await pg.evaluate(() => { const x = P().tasks.find(t => !t.done); taskOpen(x.id) }); await pg.waitForTimeout(80);
    ok(await pg.evaluate(() => document.documentElement.classList.contains('mlock')), 'открыто окно: страница под ним не прокручивается');
    await pg.goBack(); await pg.waitForTimeout(150);
    const s1 = await pg.evaluate(() => ({ mod: !!mod, sub, tab, lock: document.documentElement.classList.contains('mlock') }));
    ok(!s1.mod && s1.sub === 'fmt' && !s1.lock, '«назад» закрывает окно и остаётся на экране', JSON.stringify(s1));
    await pg.goBack(); await pg.waitForTimeout(150);
    ok(await pg.evaluate(() => sub === null && tab === 'more'), '«назад» закрывает вложенный экран Профиля');
    await pg.goBack(); await pg.waitForTimeout(150);
    ok(await pg.evaluate(() => tab === 'home'), '«назад» из Профиля ведёт на главную');
    await pg.evaluate(() => { go('tasks') }); await pg.waitForTimeout(50);
    await pg.evaluate(() => { const x = P().tasks.find(t => !t.done); taskOpen(x.id) }); await pg.waitForTimeout(50);
    await pg.evaluate(() => { mod = ''; render() }); await pg.waitForTimeout(200);
    await pg.goBack(); await pg.waitForTimeout(150);
    ok(await pg.evaluate(() => tab === 'home' && !mod), 'после закрытия окна кнопкой «назад» не открывает его снова');
    ok(!errs.length, 'навигация без ошибок JS', errs.join('; '));
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg, errs } = await open(b, UA.ios);
    await pg.evaluate(() => { go('tasks') });
    const sw = (dx, dy, sel) => pg.evaluate(([dx, dy, sel]) => {
      mod = ''; render(); const c = document.querySelector(sel); const R = c.getBoundingClientRect(), x0 = R.right - 30, y0 = R.top + 20;
      const T = (x, y) => new Touch({ identifier: 1, target: c, clientX: x, clientY: y });
      c.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [T(x0, y0)], changedTouches: [T(x0, y0)] }));
      c.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, touches: [T(x0 + dx / 2, y0 + dy / 2)], changedTouches: [T(x0 + dx / 2, y0 + dy / 2)] }));
      const moved = c.style.transform;
      c.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [], changedTouches: [T(x0 + dx, y0 + dy)] }));
      return { menu: !!document.querySelector('.mod'), moved };
    }, [dx, dy, sel]);
    const a = await sw(-140, 4, '.tc[ontouchstart]');
    ok(a.menu && /translateX/.test(a.moved), 'свайп задачи влево: карточка едет за пальцем и открывает меню', JSON.stringify(a));
    const v = await sw(-80, -220, '.tc[ontouchstart]');
    ok(!v.menu, 'прокрутка вниз с уводом пальца вбок не открывает меню задачи');
    await pg.evaluate(() => { mod = ''; go('rel') });
    const r = await sw(-140, 6, '.ar[ontouchstart]');
    ok(r.menu, 'свайп релиза влево открывает меню релиза');
    const rv = await sw(-90, -240, '.ar[ontouchstart]');
    ok(!rv.menu, 'прокрутка по карточке релиза не открывает меню');
    ok(!errs.length, 'свайпы без ошибок JS', errs.join('; '));
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg, errs } = await open(b, UA.ios);
    const r = await pg.evaluate(() => { tf = 'all'; selDay = null; go('tasks'); return { cards: document.querySelectorAll('.tc').length, more: [...document.querySelectorAll('button')].some(x => /Показать ещё/.test(x.textContent)), old: [...document.querySelectorAll('button')].some(x => /Выполненные раньше/.test(x.textContent)), h: document.documentElement.scrollHeight } });
    ok(r.cards <= 30 && r.old, 'задачи: старые выполненные свёрнуты, не больше 30 карточек сразу', JSON.stringify(r));
    const d = await pg.evaluate(() => { tf = 'done'; tLim = 30; render(); const ds = [...document.querySelectorAll('.tc')].length; return ds });
    ok(d > 0 && d <= 30, 'фильтр «Готово» показывает выполненные порциями');
    const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const ms = await pg.evaluate(() => { tf = 'all'; const a = performance.now(); go('home'); go('tasks'); return performance.now() - a });
    (ms < 400 ? ok(true, 'главная + задачи на медленном телефоне: ' + Math.round(ms) + ' мс') : warn('главная + задачи на медленном телефоне (CPU ×4): ' + Math.round(ms) + ' мс'));
    ok(!errs.length, 'список задач без ошибок JS', errs.join('; '));
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg } = await open(b, UA.ios);
    const s = await pg.evaluate(() => { go('tasks'); const a = [...document.querySelectorAll('.calh button')].map(x => x.getBoundingClientRect()); rv = 'grid'; go('rel'); rv = 'grid'; render(); const g = [...document.querySelectorAll('button')].filter(x => x.textContent.trim() === '＋').map(x => x.getBoundingClientRect()); return { cal: a.map(r => Math.min(r.width, r.height)), grid: g.map(r => Math.min(r.width, r.height)) } });
    ok(s.cal.length && s.cal.every(x => x >= 44), 'стрелки календаря не меньше 44px', JSON.stringify(s.cal));
    ok(!s.grid.length || s.grid.every(x => x >= 40), 'кнопки «＋» в сетке не меньше 40px', JSON.stringify(s.grid));
    await ctx.close();
  });
  for (const k of Object.keys(UA)) await sec(async () => {
    const { ctx, pg, errs } = await open(b, UA[k]);
    const r = await pg.evaluate(() => { go('home'); const nag = /Добавь ТММ на экран/.test(document.getElementById('app').innerText); instGuide(); const t = document.querySelector('.mod') ? document.querySelector('.mod').innerText : ''; return { key: instKey(), nag, steps: document.querySelectorAll('.mod .ist li').length, t } });
    ok(r.key === k && r.nag && r.steps >= 2, `«Домой» · ${k}: свой браузер определён, есть подсказка на главной и шаги`, JSON.stringify({ key: r.key, nag: r.nag, steps: r.steps }));
    ok(!errs.length, `«Домой» · ${k}: без ошибок JS`, errs.join('; '));
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg } = await open(b, UA.ios);
    await pg.evaluate(() => { go('home'); try { nbK = 'inst'; render() } catch (x) { } [...document.querySelectorAll('button')].find(x => x.textContent === 'Позже' && x.closest('.c') && /Домой/.test(x.closest('.c').innerText)).click() });
    ok(await pg.evaluate(() => !/Добавь ТММ на экран/.test(document.getElementById('app').innerText)), '«Позже» прячет подсказку про экран «Домой»');
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg } = await open(b, UA.ios, { init: () => { Object.defineProperty(navigator, 'standalone', { get: () => true }) } });
    const r = await pg.evaluate(() => { go('home'); const n = /Добавь ТММ на экран/.test(document.getElementById('app').innerText); go('more'); pgGo('set'); return { n, card: /Установлено/.test(document.getElementById('app').innerText) } });
    ok(!r.n && r.card, 'открыт с иконки: подсказка не показывается, в Профиле «Установлено»', JSON.stringify(r));
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg, errs } = await open(b, UA.and);
    const r = await pg.evaluate(async () => { let called = 0; const e = new Event('beforeinstallprompt'); e.prompt = () => { called++ }; e.userChoice = Promise.resolve({ outcome: 'accepted' }); dispatchEvent(e); go('home'); try { nbK = 'inst'; render() } catch (x) { } const btn = [...document.querySelectorAll('button')].find(x => x.textContent === 'Установить'); if (btn) btn.click(); await new Promise(r => setTimeout(r, 50)); return { btn: !!btn, called, inst: !!S.inst } });
    ok(r.btn && r.called === 1 && r.inst, 'Android: кнопка «Установить» вызывает системное окно установки', JSON.stringify(r));
    ok(!errs.length, 'Android-установка без ошибок JS', errs.join('; '));
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg } = await open(b, UA.ios, { init: () => { delete window.Notification } });
    const r = await pg.evaluate(() => { go('more'); askNotif(1); return document.querySelector('.mod') ? document.querySelector('.mod').innerText : '' });
    ok(/экран «Домой»/.test(r), 'iPhone без установки: «Включить напоминания» объясняет, что нужно добавить на экран «Домой»');
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg, errs } = await open(b, UA.ios, { empty: 1 });
    const inApp = async () => { try { return await pg.evaluate(() => typeof ob !== 'undefined') } catch (e) { return false } };
    const bk = async () => { try { await pg.goBack({ timeout: 1500 }) } catch (e) { } await pg.waitForTimeout(250) };
    ok(await pg.evaluate(() => /Яндекс ID/.test(document.getElementById('app').innerText)), 'iPhone: первый экран — вход, без шага установки');
    await pg.evaluate(() => { const i = document.querySelector('#app input'); if (i) i.value = 'new@x.ru'; auF.e = 'new@x.ru'; au = 'reg'; render() }); await pg.waitForTimeout(100);
    await bk(); ok(await inApp() && await pg.evaluate(() => au === 'start'), '«назад» на экране регистрации возвращает к выбору входа');
    await pg.evaluate(() => auQuick('apple')); await pg.waitForTimeout(300);
    ok(await pg.evaluate(() => ob === 1 && /Знакомимся/.test(document.getElementById('app').innerText)), 'после входа — сразу «Знакомимся»');
    await bk(); ok(await inApp() && await pg.evaluate(() => ob === 1 && !!AU.cur), 'знакомство: «назад» с первого шага не уводит с сайта');
    await pg.evaluate(() => { document.getElementById('pn').value = 'Тест'; document.getElementById('pg').value = 'поп'; obRoleSet(0); document.getElementById('pn').value = 'Тест'; document.getElementById('pg').value = 'поп'; newP() }); await pg.waitForTimeout(100);
    ok(await pg.evaluate(() => ob === 3), 'шаг 1 → «Где ты сейчас»');
    await bk(); ok(await inApp() && await pg.evaluate(() => ob === 3), 'знакомство: «назад» на «Где ты сейчас» не уводит с сайта');
    await pg.evaluate(() => { stgA('rel', 1); stgA('subs', 1); stgA('wait', 1); stgSave(1) }); await pg.waitForTimeout(100);
    await pg.evaluate(() => { obMeA('face', 0); obMeA('opn', 1); obMeA('trt', 0); obMeNext();try{if(typeof obModel==='function')obModel('classic')}catch(e){} }); await pg.waitForTimeout(100);
    ok(await pg.evaluate(() => ob === 7 && /Твой трек/.test(document.getElementById('app').innerText)), 'шаги 2 и 3 пройдены — последний шаг «Твой трек»');
    await pg.evaluate(() => { document.getElementById('rn').value = 'Трек'; syncF() });
    await bk(); ok(await inApp() && await pg.evaluate(() => ob === 8 && flow && flow.name === 'Трек'), '«назад» с трека — к «Немного о тебе», название не теряется', await pg.evaluate(() => JSON.stringify({ ob, n: flow && flow.name })));
    await bk(); ok(await inApp() && await pg.evaluate(() => ob === 3), '«назад» с «о себе» — к «Где ты сейчас»');
    await pg.evaluate(() => { stgSave(1); obMeNext();try{if(typeof obModel==='function')obModel('classic')}catch(e){}; (flow&&!(flow.vp||[]).length&&(flow.vp=['TikTok'])),obRelNext() }); await pg.waitForTimeout(600);
    ok(await pg.evaluate(() => ob === 0 && P().releases.length === 1 && tutI === 0), 'шаг 4 → план и короткий тур', await pg.evaluate(() => JSON.stringify({ ob, r: P().releases.length, t: tutI })));
    await bk(); ok(await inApp() && await pg.evaluate(() => tutI === -1 && ob === 0), '«назад» закрывает тур и остаётся в приложении');
    await pg.evaluate(() => { go('more'); sub = 'pos'; render(); sbStart(); BQ.forEach(g=>g[1].forEach(q=>{if(q[2]==='t')sb.d[q[0]]='Земфира, ночной город, фильмы';else sb.d[q[0]]=q[2]==='m'?[q[3][0]]:q[3][0]})); sbN(2); sbN(3) }); await pg.waitForTimeout(150);
    await bk(); const s2 = await inApp() && await pg.evaluate(() => ({ sub, s: sb && sb.s }));
    ok(s2 && s2.sub === 'pos' && s2.s === 2, 'бриф в Профиле: «назад» — прошлый вопрос, ответы и экран не теряются', JSON.stringify(s2));
    ok(!errs.length, '«назад» в знакомстве без ошибок JS', errs.join('; '));
    await ctx.close();
  });
  for (const w of [320, 360]) await sec(async () => {
    const { ctx, pg } = await open(b, UA.and, { w });
    const r = await pg.evaluate(() => {
      go('tasks'); const tb = [...document.querySelectorAll('.tabs button')].map(bt => { const t = [...bt.childNodes].find(n => n.nodeType === 3), q = document.createRange(); q.selectNode(t); return q.getBoundingClientRect().width - bt.getBoundingClientRect().width });
      const cal = [...document.querySelectorAll('.cal b')].map(x => x.getBoundingClientRect().height);
      tab = 'home'; relV = P().releases[P().releases.length - 1].id; render(); document.querySelectorAll('details.stg').forEach(d => d.open = true); const ck = document.querySelector('.tc .ck'); let hit = null;
      if (ck) { ck.scrollIntoView({ block: 'center' }); const R = ck.getBoundingClientRect(); const E = [document.elementFromPoint(R.left - 4, R.top + R.height / 2), document.elementFromPoint(R.left + R.width / 2, R.bottom + 4)]; hit = E.every(e => e === ck) && R.width + 12 >= 44; if (!hit) hit = JSON.stringify({ w: R.width, y: R.top, ih: innerHeight, e: E.map(e => e && e.outerHTML.slice(0, 60)) }) }
      return { over: Math.max(...tb), cal: Math.min(...cal), hit };
    });
    ok(r.over <= 0, `${w}px: подписи вкладок помещаются в кнопки`, 'вылезает на ' + Math.round(r.over) + 'px');
    ok(r.cal >= 40, `${w}px: дни календаря не ниже 40px`, String(r.cal));
    ok(r.hit === true || r.hit === null, `${w}px: галочка задачи нажимается в зоне 44px`, String(r.hit));
    await ctx.close();
  });
  await sec(async () => {
    const tmp = path.join(path.dirname(path.resolve(file)), '.pw_sa_tmp.html');
    fs.writeFileSync(tmp, fs.readFileSync(file, 'utf8').replace(/env\(safe-area-inset-top(,0px)?\)/g, '59px').replace(/env\(safe-area-inset-bottom(,0px)?\)/g, '34px'));
    try {
      const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: UA.ios, deviceScaleFactor: 2 });
      const pg = await ctx.newPage(); await pg.goto('file://' + tmp); await pg.waitForTimeout(200);
      const r = await pg.evaluate(async f => {
        auQuick('apple'); await new Promise(r => setTimeout(r, 200)); ob = 1; render(); scrollTo(0, 0);
        const btn = [...document.querySelectorAll('.obf button')].find(x => /Дальше/.test(x.textContent)).getBoundingClientRect().bottom;
        const d = JSON.parse(f); AU.cur = 't@t.ru'; AU.acc['t@t.ru'] = { pv: ['email'] }; S = d.S; ob = 0; mod = ''; go('tasks'); alert('Готово! +70 опыта');
        await new Promise(r => setTimeout(r, 400));
        return { btn, ih: innerHeight, toast: document.getElementById('toast').getBoundingClientRect().bottom, tabs: document.querySelector('.tabs').getBoundingClientRect().top };
      }, FX);
      ok(r.btn <= r.ih - 34, 'iPhone с вырезом: главная кнопка знакомства видна целиком, без прокрутки', JSON.stringify(r));
      ok(r.toast <= r.tabs, 'iPhone с вырезом: всплывающее сообщение не наезжает на нижнюю панель', JSON.stringify(r));
      await ctx.close();
    } finally { try { fs.unlinkSync(tmp) } catch (e) { } }
  });
  for (const [w, h] of [[320, 568], [375, 667]]) await sec(async () => {
    const { ctx, pg } = await open(b, UA.ios, { w, h, empty: 1 });
    const r = await pg.evaluate(() => { const out = []; AU.cur = 'n@t.ru'; AU.acc['n@t.ru'] = { pv: ['email'] }; S = { p: [], cur: null }; ob = 1; render();
      const chk = n => { scrollTo(0, 0); const f = document.querySelector('.obf'); const bs = f ? [...f.querySelectorAll('button')] : []; const bt = bs.length ? Math.max(...bs.map(x => x.getBoundingClientRect().bottom)) : 9e9; const mh = bs.length ? Math.min(...bs.map(x => x.getBoundingClientRect().height)) : 0; if (bt > innerHeight + 1 || mh < 40) out.push(n + ' ' + Math.round(bt) + '/' + Math.round(mh)) };
      chk('знакомимся'); document.getElementById('pn').value = 'Тест'; document.getElementById('pg').value = 'поп'; obRoleSet(0); document.getElementById('pn').value = 'Тест'; document.getElementById('pg').value = 'поп'; newP(); chk('где ты');
      stgA('rel', 1); stgA('subs', 1); stgA('wait', 1); stgSave(1); chk('о тебе'); obMeA('face', 0); obMeA('opn', 1); obMeA('trt', 0); obMeNext();try{if(typeof obModel==='function')obModel('classic')}catch(e){}; chk('трек');
      return out });
    ok(!r.length, `знакомство ${w}×${h}: кнопки шага видны без прокрутки, не ниже 40px`, r.join('; '));
    const g = await pg.evaluate(() => { document.getElementById('rn').value = 'Трек'; (flow&&!(flow.vp||[]).length&&(flow.vp=['TikTok'])),obRelNext(); if (tutI >= 0) tutEnd(false); go('home'); instGuide(); const li = document.querySelector('.mod .ist li'); return li ? Math.round(li.getBoundingClientRect().bottom) : -1 });
    ok(g > 0 && g < h, `${w}×${h}: в окне установки первый шаг инструкции виден`, String(g));
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg } = await open(b, UA.ios);
    const r = await pg.evaluate(() => { P().avatar = P().avatar || 'data:image/png;base64,iVBORw0KGgo='; go('more'); return [...document.querySelectorAll('#app button.pill,#app button.ghost')].filter(e => e.offsetParent).map(e => { const q = e.getBoundingClientRect(); return [Math.round(Math.min(q.width, q.height)), (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 15)] }).filter(x => x[0] < 40) });
    ok(!r.length, 'профиль и магазин: кнопки не меньше 40px', JSON.stringify(r.slice(0, 5)));
    await ctx.close();
  });
  for (const w of [320, 390]) await sec(async () => {
    const { ctx, pg } = await open(b, UA.ios, { w });
    const r = await pg.evaluate(() => { const bad = []; for (const nm of ['Эталон', 'Александра', 'Скриптонитыч', 'Mary Jane']) { P().name = nm; P().avatar = P().avatar || 'data:image/gif;base64,R0lGODlhAQABAAAAACw='; go('home'); const e = document.querySelector('#app .top small+b'); if (!e) { bad.push('нет шапки'); continue } const tn = e.firstChild, q = document.createRange(); let pos = 0; for (const wd of nm.split(' ')) { const i = tn.textContent.indexOf(wd, pos); q.setStart(tn, i); q.setEnd(tn, i + wd.length); const L = new Set([...q.getClientRects()].map(x => Math.round(x.top))).size; if (L > 1) bad.push(nm + ': «' + wd + '» на ' + L + ' строках'); pos = i + wd.length } } const an = getComputedStyle(document.querySelector('.tabs')).animationName; return { bad, an } });
    ok(!r.bad.length, `${w}px: имя артиста в шапке главной не рвётся посередине слова`, r.bad.join('; '));
    ok(r.an === 'none', `${w}px: нижняя панель не мигает (без анимации появления) при смене вкладки`, r.an);
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg } = await open(b, UA.ios, { w: 320 });
    const r = await pg.evaluate(() => { go('more'); sub = 'stg'; render(); const W = innerWidth; return [...document.querySelectorAll('#app .chip')].filter(e => e.getBoundingClientRect().right > W - 8).map(e => (e.innerText || '').slice(0, 25)) });
    ok(!r.length, '320px: «Где ты сейчас» — варианты ответов не вылезают за край экрана', r.join('; '));
    await ctx.close();
  });
  await sec(async () => {
    const { ctx, pg } = await open(b, UA.ios, { w: 320 });
    const r = await pg.evaluate(() => { go('tasks'); render(); const h = [...document.querySelectorAll('#app h1')].find(e => /Задачи/.test(e.innerText)); return h ? [Math.round(h.getBoundingClientRect().height), parseFloat(getComputedStyle(h).lineHeight) || 0, getComputedStyle(h).fontSize] : null });
    ok(r && r[0] < parseFloat(r[2]) * 1.8, '320px: заголовок «Задачи» в одну строку, слово не рвётся', JSON.stringify(r));
    await ctx.close();
  });
  // 16. 320px: выпадающие списки (например «Тип» в шаге «Твой трек») не обрезают слово
  await sec(async () => {
    const { ctx, pg } = await open(b, UA.and, { w: 320, h: 568, empty: 1 });
    await pg.evaluate(() => { auQuick('apple') }); await pg.waitForTimeout(300);
    const r = await pg.evaluate(() => { document.getElementById('pn').value = 'Т'; document.getElementById('pg').value = 'поп'; obRoleSet(0); document.getElementById('pn').value = 'Т'; document.getElementById('pg').value = 'поп'; newP(); stgA('rel', 1); stgA('subs', 1); stgA('wait', 1); stgSave(1); obMeA('face', 0); obMeA('opn', 1); obMeA('trt', 0); obMeNext();try{if(typeof obModel==='function')obModel('classic')}catch(e){};
      return [...document.querySelectorAll('#app select')].map(s => { const cs = getComputedStyle(s), c = document.createElement('canvas').getContext('2d'); c.font = cs.fontSize + ' ' + cs.fontFamily; const t = s.options[s.selectedIndex].text; const room = s.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 24; return room < c.measureText(t).width ? s.id + ' «' + t + '» ' + Math.round(room) + '<' + Math.round(c.measureText(t).width) : null }).filter(Boolean) });
    ok(!r.length, '320px: выпадающие списки в знакомстве не обрезают выбранное слово', r.join('; '));
    await ctx.close();
  });
  await b.close();
  console.log(bugs ? `\nИтого ошибок: ${bugs}` : '\nВсе проверки пройдены');
  process.exitCode = bugs ? 1 : 0;
})();
