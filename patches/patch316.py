#!/usr/bin/env python3
"""ТММ v316 (владелец 13.12 «все делаем» по ночной проверке 12.12):
1) «Процесс»: если после v315 доля блока «Процесс» в плане ниже 20% — одна гибкая задача «Трек» в прогреве становится рубрикой процесса (pick310).
2) Совет «площадка X даёт в N раз больше — публикуй там в первую очередь» не даётся на маленьких цифрах (в среднем <200 просмотров
   на лучшей площадке): «пока цифры маленькие — выкладывай на обеих ещё 2 недели, потом сравним».
3) Перенос просроченных: «Создай пресейв» / «Питчинг редакторам» ищут свободный день до срока по всему окну (было до 30 дней,
   потом ставились в занятый день); свободного нет — самый свободный день окна (окно целиком занято — задача встаёт третьей: она обязательная).
4) Текст: «Вопрос подписчикам в конце — по желанию: закончи…» → «Финал: закончи… Вопрос подписчикам — по желанию.» (mig316).
Маркер /*TMM-W316*/. python3 patch316.py src.html dst.html"""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W316*/' in s: sys.exit('v316 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
# 3
rep("let d=lo,n=0;while((cnt[d]||0)>=CAPN()&&n++<30&&d<hi)d=add(d,1);if(d>hi||(cnt[d]||0)>=CAPN())d=lo>hi?u.date:lo;",
    "let d=null;if(lo<=hi){let x=lo,b=lo,n=0;while(x<=hi&&n++<120){if((cnt[x]||0)<CAPN()){d=x;break}if((cnt[x]||0)<(cnt[b]||0))b=x;x=add(x,1)}if(!d)d=b}else d=u.date;")
# 4
rep("' Вопрос подписчикам в конце — по желанию: '+e.end+'.'","' Финал: '+e.end+'. Вопрос подписчикам — по желанию.'")
# 2
rep("`📱 ${pl[0].k} даёт ${xRm(pl[0].a/pl[1].a)} больше просмотров, чем ${pl[1].k}. Публикуй там в первую очередь, а на остальные площадки выкладывай те же ролики.${spJ?spX:''}`",
    "(pl[0].a<200?`📱 Пока цифры маленькие: в ${pl[0].k} в среднем ${Math.round(pl[0].a)}, в ${pl[1].k} — ${Math.round(pl[1].a)}. По таким числам площадки ещё не сравнить — выкладывай на обеих ещё 2 недели, потом сравним.`:`📱 ${pl[0].k} даёт ${xRm(pl[0].a/pl[1].a)} больше просмотров, чем ${pl[1].k}. Публикуй там в первую очередь, а на остальные площадки выкладывай те же ролики.${spJ?spX:''}`)")
# WN
rep("const WNV=315,WND='2026-12-11',WN=[","const WNV=316,WND='2026-12-13',WN=[['📱','Честнее про площадки','Пока просмотров немного, менеджер не делает громких выводов «публикуй только тут» — просит выкладывать на обеих площадках ещё пару недель.'],")
# 1 + 4 migration
rep('\n</script><!--QA309b-->',"""

/*TMM-W316*/
function proc316(p,rid){try{if(!p||z50(p)||!rid)return 0;const r=(p.releases||[]).find(q=>q.id===rid);if(!r||!vd(r.date))return 0;
 const L=p.tasks.filter(t=>t.rid===rid&&!t.done&&rbBlockOf(t));if(!L.length)return 0;const sh=L.filter(t=>rbBlockOf(t)==='proc').length/L.length;if(sh>=0.2)return 0;
 let R=pick310(p,r);if(!R){const used=new Set(p.tasks.filter(t=>t.rid===rid).map(t=>(t.title||'').replace(/^Рубрика: /,'')));const n=['Как я готовлю релиз'].find(k=>!used.has(k)&&NEWD[k]);if(n)R={n,t:NEWD[n].t}}if(!R)return 0;const ex=['trans','snip','hookt','lip','lyric','soft','day','skit','vote','ser','shy','trl','vsel','vsel2'];
 const c=L.filter(t=>!t.cu&&!t.ed&&!t.dd0&&rbBlockOf(t)==='mus'&&t.vf&&csRank(t)===1&&t.date<r.date&&!ex.includes(t.vf)).sort((a,b)=>a.date<b.date?-1:1)[0];if(!c)return 0;
 c.vf0=c.vf;delete c.vf;c.title='Рубрика: '+R.n;c.hint=R.t;c.rbb='proc';c.rb=R.n;try{rbHint(c,p,r.date)}catch(e){}return 1}catch(e){return 0}}
{const _mr316=mkRel;mkRel=function(){const p=P(),b=new Set(((p&&p.releases)||[]).map(r=>r.id));const o=_mr316.apply(this,arguments);try{const q=P();((q&&q.releases)||[]).filter(r=>!b.has(r.id)).forEach(r=>{if(proc316(q,r.id))save()})}catch(e){}return o}}
{const _rg316=regen;regen=function(p,r){const o=_rg316.apply(this,arguments);try{if(proc316(p,r&&r.id))save()}catch(e){}return o}}
function mig316(){try{if(!S||!Array.isArray(S.p)||S.m316)return;S.m316=1;S.p.forEach(p=>(p.tasks||[]).forEach(t=>{if(t.done||t.cu||t.ed||!t.hint)return;t.hint=t.hint.replace(/Вопрос подписчикам в конце — по желанию: ([^.]*)\\./g,'Финал: $1. Вопрос подписчикам — по желанию.')}))}catch(e){}}
{const _r316=render;render=function(){mig316();return _r316.apply(this,arguments)}}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s)
print('ok')
