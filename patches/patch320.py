#!/usr/bin/env python3
"""ТММ v320 (владелец 13.12: «план на следующий трек сам выстроился»): задачи были от текущего релиза «2026»,
но в карточке и окне задачи название релиза без кавычек («2026 · 22 дек.») читается как год.
Название релиза в карточке задачи и в окне задачи — в «ёлочках». Маркер /*TMM-W320*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W320*/' in s: sys.exit('v320 уже накатан')
a="${r?esc(r.name)+' · ':''}";c=s.count(a)
if c!=2: sys.exit('якорь %d'%c)
s=s.replace(a,"${r?'«'+esc(r.name)+'» · ':''}")
s=s.replace('\n</script><!--QA309b-->','\n/*TMM-W320*/\n</script><!--QA309b-->',1)
open(dst,'w',encoding='utf-8').write(s);print('OK')
