# QA367 (ночь 16.12): TMCOV объявлялся const ниже первого render() — у вернувшегося пользователя с релизами
# первый показ падал в TDZ («Что-то сломалось», приложение дальше не запускалось). Массив теперь внутри функции.
# Плюс: зона касания «он / она» в карточке профиля (было 17×17) — невидимый <i> вокруг ссылки, вёрстка не меняется.
# python3 patch367_qa.py src.html dst.html
import sys
s=open(sys.argv[1],encoding='utf8').read()
a="const TMCOV=[['#7a5cff','#2d1f6e'],['#ff5f7e','#6e1a36'],['#2fa6ff','#123a73'],['#22c58b','#0d4e38'],['#ff9a3c','#6e340c'],['#c86bff','#45196e'],['#f5c842','#7a5a0c']];\nfunction tmHash("
b="/*TMM-QA367*/function tmHash("
assert s.count(a)==1
s=s.replace(a,b)
a2="function tmCovBg(n){const c=TMCOV[tmHash(n)%TMCOV.length];"
b2="function tmCovBg(n){const TMCOV=[['#7a5cff','#2d1f6e'],['#ff5f7e','#6e1a36'],['#2fa6ff','#123a73'],['#22c58b','#0d4e38'],['#ff9a3c','#6e340c'],['#c86bff','#45196e'],['#f5c842','#7a5a0c']],c=TMCOV[tmHash(n)%TMCOV.length];"
assert s.count(a2)==1
s=s.replace(a2,b2)
a3='style="cursor:pointer;margin-left:6px;${g===v'
b3='style="cursor:pointer;position:relative;margin-left:6px;${g===v'
assert s.count(a3)==1
s=s.replace(a3,b3)
a4="tmVgSet('${v}')\">${n}</a>`"
assert s.count(a4)==1,s.count(a4)
s=s.replace(a4,"tmVgSet('${v}')\">${n}<i style=\"position:absolute;left:-8px;right:-8px;top:-13px;bottom:-13px\"></i></a>`")
open(sys.argv[2],'w',encoding='utf8').write(s)
