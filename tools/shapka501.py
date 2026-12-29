#!/usr/bin/env python3
"""Шапка и ссылки у тарифов и документов как у остальных страниц (29.12). Слова документов не меняются. Повторный запуск безопасен."""
import re,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HD='<header class="hd"><a class="logo" href="o-prilozhenii.html"><img src="icon-192.png" width="192" height="192" alt="">ТММ</a><a class="open" href="./">Открыть приложение</a></header>'
CSS='''
.hd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:-6px 0 18px}
.hd a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;font-weight:700}
.logo{gap:10px;color:var(--ink);font-size:17px}
.logo img{width:32px;height:32px;border-radius:9px}
.open{padding:0 18px;border-radius:22px;background:#2a2415;font-size:16px}
.btn{display:block;text-align:center;padding:15px 12px;border-radius:18px;margin:14px 0}
.btn,.open{transition:transform .14s cubic-bezier(.23,1,.32,1)}
.btn:active,.open:active{transform:scale(.97)}
footer nav{display:flex;flex-wrap:wrap;gap:0 18px;margin-bottom:10px;font-size:14px}
footer nav a{display:inline-flex;align-items:center;min-height:44px}
footer nav a.on{color:var(--y)}
@media(min-width:620px){.btn{display:inline-block;padding:15px 26px}}
@media(prefers-reduced-motion:reduce){.btn:active,.open:active{transform:none}}
</style>'''
for f in ('tarify','oferta','privacy','soglasie'):
    p=os.path.join(R,f+'.html');s=open(p,encoding='utf-8').read()
    if 'class="hd"' in s:continue
    m=re.search(r'<nav class="top">(.*?)</nav>',s);assert m and s.count('</style>')==1 and s.count('<footer>')==1
    nav='<nav aria-label="Документы">'+m[1].replace('<a href="./">← Приложение</a>','').replace(' class="on"',' class="on" aria-current="page"')+'</nav>'
    s=s.replace(m[0],HD).replace('<footer>','<footer>'+nav)
    s=re.sub(r'nav\.top[^\n]*\n','',s).replace('.w{max-width:760px','.w{max-width:680px').replace('\n</style>',CSS).replace('<body>','<body ontouchstart="">')
    if f=='tarify':
        for a,b in (('<h1>Твой Музыкальный Менеджер</h1>','<h1>Тарифы и контакты</h1>'),('Тарифы, как получить доступ и контакты','Цены, как получить доступ и контакты'),
         ('<div class="card"><b>Кому</b><div class="pr" style="font-size:20px">Тестерам</div><p>всем, кто вошёл в приложение во время закрытой беты</p></div>\n</div>','</div>\n<p class="sub">Для всех, кто вошёл в приложение во время закрытой беты.</p>')):
            assert s.count(a)==1,a;s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s);print('готово:',f)
