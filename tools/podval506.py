#!/usr/bin/env python3
"""30.12: подвал в две ровные колонки на всех страницах и короткий текст под кнопкой на «О приложении». python3 podval506.py <папка сайта>"""
import sys,os,glob
d=sys.argv[1]
def W(f,R):
    p=os.path.join(d,f);s=open(p,encoding='utf-8').read()
    for a,b in R:
        if s.count(a)!=1:sys.exit(f'{f}: {s.count(a)} раз: {a[:70]}')
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
NAV=[('>Политика конфиденциальности</a><a href="soglasie.html"','>Конфиденциальность</a><a href="soglasie.html"'),('>Согласие на обработку данных</a></nav>','>Согласие на данные</a></nav>')]
G='display:grid;grid-template-columns:1fr 1fr;gap:0 16px;margin-bottom:10px'
A='display:inline-flex;align-items:center;min-height:44px'
for p in glob.glob(d+'/*.html'):
    f=os.path.basename(p)
    if f=='index.html':continue
    R=list(NAV)
    s=open(p,encoding='utf-8').read()
    if 'stranicy.css?v=2' in s:R.append(('stranicy.css?v=2','stranicy.css?v=3'))
    else:R+=[('footer nav{display:flex;flex-wrap:wrap;gap:0 18px;margin-bottom:10px;font-size:14px}','footer nav{'+G+';font-size:15px}'),('footer nav a{'+A+'}','footer nav a{'+A+';text-decoration:none;color:var(--ink)}\n@media(min-width:620px){footer nav{display:flex;flex-wrap:wrap;gap:0 20px;font-size:14px}}')]
    if f=='o-prilozhenii.html':R.append(('Сейчас идёт закрытый бета-тест. Нажми кнопку, затем «Войти через Telegram» и «Старт» в боте — заявка уйдёт сама. Как только тебя пустят, бот напишет, а приложение откроется. Уже есть приглашение? Открой его ссылку. Пока идёт бета, всё бесплатно, а после запуска участники беты получают цену основателя: 290 ₽ в месяц, пока продлеваешь подписку.','Идёт закрытая бета, в ней всё бесплатно. Войди через Telegram, и бот напишет, когда откроется доступ.'))
    W(f,R)
W('stranicy.css',[('footer nav{display:flex;flex-wrap:wrap;gap:0 18px;margin-bottom:10px}','footer nav{'+G+';font-size:15px}'),('footer nav a{'+A+'}','footer nav a{'+A+';text-decoration:none;color:var(--ink)}\n@media(min-width:620px){footer nav{display:flex;flex-wrap:wrap;gap:0 20px;font-size:14px}}')])
