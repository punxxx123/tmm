#!/usr/bin/env python3
"""Сборка сайта ТММ из сохранённой версии артефакта.
Запуск: python3 tools/build_site.py <файл артефакта .html> <номер версии>
Пишет index.html в корень репозитория, обновляет версию кэша в sw.js и version.txt.
Иконки, manifest.webmanifest и sw.js уже лежат в корне репозитория (плоско, без папки icons/).
"""
import os, re, sys

src, ver = sys.argv[1], sys.argv[2]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(src, encoding='utf-8').read()
# артефакт хранится в служебной оболочке: берём внутренний документ
i = s.find('<!doctype html>', 10)
if s.lower().startswith('<!doctype html>') and i > 0:
    s = s[i:]
    e = s.rfind('</body></html>')
    s = s[:e].rstrip()
if 'function mkTasks' not in s or len(s) < 100000:
    sys.exit('Это не похоже на приложение ТММ — сборка остановлена')
if '/*TMM-MOBILE v2*/' not in s:
    sys.exit('В версии нет мобильного патча (маркер /*TMM-MOBILE v2*/) — сначала накатить claude/web/patch_mobile.py')
s = s.replace('href="icons/', 'href="')
# 28.12: шрифты лежат у нас в fonts/ (открытая лицензия OFL), к серверам Google страница не обращается.
# Грузим фоном, чтобы медленная сеть не держала пустой экран.
import re as _re
s, _n = _re.subn(r'(?:<link rel="preconnect" href="https://fonts\.gstatic\.com" crossorigin>)?<link href="https://fonts\.googleapis\.com/css2\?family=Onest[^"]*"[^>]*>',
                 '<link href="fonts/ui.css" rel="stylesheet" media="print" onload="this.media=\'all\'">', s)
s = _re.sub(r"https://fonts\.googleapis\.com/css2\?family=Unbounded[^']*", 'fonts/video1.css', s)
s = _re.sub(r"https://fonts\.googleapis\.com/css2\?family=Sofia[^']*", 'fonts/video2.css', s)
s = s.replace(" 'unsafe-inline' https://fonts.googleapis.com;", " 'unsafe-inline';").replace(" data: https://fonts.gstatic.com;", " data:;")
if _n != 1 or 'fonts.googleapis' in s or 'fonts.gstatic' in s:
    sys.exit('Шрифты Google остались в сборке — проверь правила замены')
# Правки для сайта, которые ещё не попали в артефакт (старый текст → новый).
# Если старого текста нет — правка уже в артефакте или код поменялся, сборку это не останавливает.
FIXES = [
    # Яндекс Браузер на iPhone: реальный путь проверен на телефоне владельца 14.10.2026
    ("iya:['iPhone · Яндекс Браузер',['Нажми кнопку меню внизу экрана (☰ или ⋯).','Выбери «Поделиться», затем «На экран „Домой“».','Нажми «Добавить».','Нет такого пункта — открой эту страницу в Safari и добавь оттуда.']],",
     "iya:['iPhone · Яндекс Браузер',['Нажми ⋮ (три точки) справа внизу, в адресной строке.','Выбери «Добавить ярлык на телефон».','Нажми «Добавить на экран „Домой“».','Проверь, что включено «Открыть как веб-приложение», и нажми «Добавить».']],"),
]
for a, b in FIXES:
    if a in s:
        s = s.replace(a, b)
# Превью ссылки в мессенджерах и соцсетях (Open Graph) и описание для поисковиков — только для сайта
SITE = 'https://tvoymuzmanager.ru/'
OG_DESC = 'Приложение для артистов без менеджера: план релиза, задачи на каждый день, студия видео и проверка, какой отрывок трека цепляет.'
OG = (
    '<meta name="yandex-verification" content="dd6ca4f633511999">\n'
    '<meta name="google-site-verification" content="S24aPsb23Dqu9aSX_y_4lkWc5HjtEv0zkG6eLAQuId4">\n'
    '<meta name="description" content="%s">\n'
    '<link rel="canonical" href="%s">\n'
    '<meta property="og:type" content="website">\n'
    '<meta property="og:site_name" content="ТММ — Твой музыкальный менеджер">\n'
    '<meta property="og:title" content="Твой музыкальный менеджер">\n'
    '<meta property="og:description" content="%s">\n'
    '<meta property="og:url" content="%s">\n'
    '<meta property="og:image" content="%sog.jpg?v=2">\n'
    '<meta property="og:image:width" content="1200">\n'
    '<meta property="og:image:height" content="630">\n'
    '<meta property="og:image:alt" content="ТММ — маскот в наушниках и название приложения">\n'
    '<meta property="og:locale" content="ru_RU">\n'
    '<meta name="twitter:card" content="summary_large_image">\n'
    '<meta name="twitter:title" content="Твой музыкальный менеджер">\n'
    '<meta name="twitter:description" content="%s">\n'
    '<meta name="twitter:image" content="%sog.jpg?v=2">\n'
    '<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebApplication","name":"Твой музыкальный менеджер","alternateName":"ТММ","url":"%s","applicationCategory":"BusinessApplication","operatingSystem":"Web, iOS, Android","inLanguage":"ru","description":"%s","offers":{"@type":"Offer","price":"0","priceCurrency":"RUB","description":"Бесплатно во время бета-теста"}}</script>\n'
) % (OG_DESC, SITE, OG_DESC, SITE, SITE, OG_DESC, SITE, SITE, OG_DESC)
if 'og:title' not in s and '</title>' in s:
    s = s.replace('<title>Твой музыкальный менеджер</title>', '<title>ТММ — Твой музыкальный менеджер: приложение для артистов</title>', 1)
    s = s.replace('</title>', '</title>\n' + OG.rstrip('\n'), 1)
# Ссылки на юридические страницы под приложением (нужны сайту: тарифы, оферта, политика, согласие, контакты)
LINKS = ('<style>#sitelinks{max-width:640px;margin:0 auto;padding:6px 16px calc(110px + env(safe-area-inset-bottom,0px));text-align:center;font:13px/1.5 Onest,Inter,system-ui,sans-serif;color:#8b8fb5}'
         '#sitelinks div{display:flex;flex-wrap:wrap;justify-content:center}#sitelinks a{display:inline-flex;align-items:center;min-height:44px;padding:0 10px;color:#a3a7cc;text-decoration:underline;text-underline-offset:3px;-webkit-tap-highlight-color:rgba(245,200,66,.25)}'
         '#sitelinks a:active{color:#f5c842}#sitelinks p{margin:6px 0 0;font-size:12px}#ver499{display:none}</style><nav id="sitelinks"><div>'
         '<a href="o-prilozhenii.html">О приложении</a><a href="tarify.html">Тарифы и контакты</a><a href="oferta.html">Оферта</a>'
         '<a href="privacy.html">Политика</a><a href="soglasie.html">Согласие</a></div><p>Версия %s</p><p>Instagram и Reels принадлежат Meta, её деятельность признана экстремистской и запрещена в России.</p></nav>') % sys.argv[2]
# Описание для поисковиков и нейросетей, которые не запускают скрипты. В обычном браузере не показывается.
NOJS = ('<noscript><div style="max-width:640px;margin:0 auto;padding:24px 16px;line-height:1.6"><h1>ТММ — «Твой музыкальный менеджер», приложение для артистов</h1>'
        '<p>ТММ составляет план релиза трека, каждый день говорит, что сделать, и помогает собрать видео под трек. Для вокалистов, рэперов, битмейкеров и музыкантов, у которых нет менеджера.</p>'
        '<ul><li>План релиза: отгрузка, питчинг, пресейв, видео до и после выхода.</li><li>Студия видео: лирик-видео, СМС-видео, эдит и другие форматы.</li>'
        '<li>Лаборатория хуков: какой отрывок трека цепляет.</li><li>Напоминания в Telegram.</li></ul>'
        '<p>Чтобы открыть приложение, включи JavaScript в браузере. <a href="o-prilozhenii.html">Подробнее о приложении</a></p>'
        '<ul><li><a href="plan-reliza-treka.html">План релиза трека по неделям</a></li><li><a href="idei-video-dlya-muzykanta.html">Идеи видео для музыканта</a></li>'
        '<li><a href="kak-vybrat-otryvok-dlya-tiktok.html">Как выбрать отрывок для TikTok</a></li><li><a href="prodvizhenie-treka-bez-byudzheta.html">Как продвигать трек без бюджета</a></li></ul></div></noscript>')
if 'id="sitelinks"' not in s:
    s = s.replace('<div id="app"></div>', '<div id="app"></div>' + NOJS + LINKS, 1)
# Автообновление открытого приложения: при возврате в приложение сверяем version.txt и открываем свежую страницу
# (адрес с ?u=версия, чтобы сеть не отдала старую копию). Сначала новая версия тихо докачивается (v500), и только потом
# страница меняется — мгновенно. Если человек уже нажимает, открыта студия,
# окно или поле ввода — показываем полоску с кнопкой «Обновить», чтобы никто не остался на старой версии молча (v499).
UPD = r"""<script>/*TMM-SITE-UPD*/(function(){var V='@V@',K='tmm_upd',N='';
try{if(/[?&]u=/.test(location.search))history.replaceState(null,'',location.pathname+location.search.replace(/([?&])u=[^&]*&?/,'$1').replace(/[?&]$/,'')+location.hash)}catch(e){}
function busy(){try{if(typeof VK!=='undefined'&&VK&&VK.busy)return 2}catch(e){}try{if((typeof mod!=='undefined'&&mod)||(typeof sb!=='undefined'&&sb)||(typeof pgr!=='undefined'&&/^(vmk|vst)$/.test(pgr)))return 1}catch(e){}var a=document.activeElement;return a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)?1:0}
function tries(t){try{var a=(localStorage.getItem(K)||'').split('|');return a[0]===t?+a[1]||1:0}catch(e){return 9}}
function go(t){try{if(typeof pgr!=='undefined'&&pgr==='vmk'&&typeof pjSave406==='function')pjSave406();if(typeof save==='function')save()}catch(e){}
location.replace(location.pathname+(location.search?location.search+'&':'?')+'u='+t+location.hash)}
function bar(t){var e=document.getElementById('net509');if(e)e.remove();e=document.getElementById('upd499');if(e||!document.body)return;e=document.createElement('div');e.id='upd499';e.setAttribute('role','status');e.style.cssText='position:sticky;top:0;z-index:8;background:#161729;border-bottom:1px solid var(--line,#262846);display:flex;align-items:center;gap:12px;box-sizing:border-box;max-width:560px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;font-size:15px;line-height:1.35;color:var(--text,#fff)';
e.innerHTML='<span style="flex:1">Вышла новая версия ТММ</span><button type="button" style="min-height:48px;padding:0 18px;border:0;border-radius:14px;background:#f5c842;color:#111;font:inherit;font-weight:700">Обновить</button>';
e.lastChild.onclick=function(){if(busy()===2){e.firstChild.textContent='Ролик ещё собирается. Обнови, когда будет готов';return}this.textContent='Обновляю';go(N)};document.body.insertBefore(e,document.body.firstChild)}
var TC=0,LD=0,T0=Date.now(),RT=0;
function get(u,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms);return fetch(u,{cache:'no-store',signal:c.signal}).then(function(r){return r.ok?r.text():''}).then(function(x){clearTimeout(t);return x},function(e){clearTimeout(t);throw e})}
function again(){if(RT++<8)setTimeout(function(){if(document.visibilityState==='visible')chk(Date.now()-T0>60000)},15000)}
['pointerdown','keydown'].forEach(function(k){document.addEventListener(k,function(){TC=1},{passive:true,capture:true})});
function chk(soft){try{if(!navigator.onLine)return;get('version.txt?t='+Date.now(),10000).then(function(t){t=(t||'').trim();if(!/^[\w.-]{1,12}$/.test(t)||t===V)return;if(LD||N===t)return;LD=1;try{navigator.serviceWorker.getRegistration().then(function(g){return g&&g.update()}).catch(function(){})}catch(e){}return get('./?u='+t+'&r='+Date.now(),120000).then(function(h){LD=0;if(h.indexOf("var V='"+t+"'")<0)return;N=t;var n=tries(t);if(soft||TC||busy()||n>=2){bar(t);return}try{localStorage.setItem(K,t+'|'+(n+1))}catch(e){}go(t)})}).catch(function(){LD=0;again()})}catch(e){}}
window.addEventListener('online',function(){RT=0;chk(Date.now()-T0>60000)});
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){TC=0;T0=Date.now();RT=0;if(N){if(!busy()&&tries(N)<2){try{localStorage.setItem(K,N+'|'+(tries(N)+1))}catch(e){}go(N)}return}chk()}});window.addEventListener('pageshow',function(){setTimeout(chk,1500)});setInterval(function(){if(document.visibilityState==='visible')chk(1)},300000);window.updChk=chk})();</script>""".replace('@V@', re.sub(r'[^A-Za-z0-9.-]', '', ver))
if 'TMM-SITE-UPD' not in s:
    s = s.replace('</body>', UPD + '</body>', 1) if '</body>' in s else s + UPD
open(os.path.join(root, 'index.html'), 'w', encoding='utf-8').write(s)
sw = os.path.join(root, 'sw.js')
w = open(sw, encoding='utf-8').read()
w = re.sub(r"const CACHE = 'tmm-[^']*';", "const CACHE = 'tmm-%s';" % re.sub(r'[^A-Za-z0-9.-]', '', ver), w)
open(sw, 'w', encoding='utf-8').write(w)
open(os.path.join(root, 'version.txt'), 'w').write(ver + '\n')
print('Собрано: версия', ver, ',', len(s), 'символов')
