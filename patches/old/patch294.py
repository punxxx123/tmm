#!/usr/bin/env python3
"""ТММ v294 — владелец 30.11 по ночному отчёту 29.11:
1) «Жёсткие сроки — как рекомендуешь»: при разгрузке дня (CAP209) «Отгрузка дистрибьютору» не позже D−21 (или своей даты),
   «Питчинг редакторам» не раньше отгрузки и не позже D−7, «Создай пресейв» не раньше отгрузки+7 (черновик ночной проверки).
2) «Строго держи две» (цель дня): после mkRel и regen — capStrict: в дни до релиза (кроме дня релиза) лишние гибкие задачи
   переносятся в свободный день (сначала позже, до D−1; не «пре» — и раньше на 1–3 дня), не влезает — убираются.
   Обязательные (отгрузка, питчинг, пресейв, финальная проверка, объявление, выбор куска, съёмка, монтаж, сниппеты, тест хука,
   видеошот, свои/изменённые/выполненные) не трогаются. После релиза — так же, окно до D+14.
Маркер /*TMM-W294*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W294*/' in s: sys.exit('Патч 294 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ожидалось %d: %r'%(c,n,a[:100]))
    s=s.replace(a,b)
# 1. сроки
rep("for(const q of L){if(cnt[d]<=CAP)break;const[lo,hi]=win(q);if(hi&&hi<lo)continue;",
    "for(const q of L){if(cnt[d]<=CAP)break;let[lo,hi]=win(q);/*TMM-W294*/if(/^(Отгрузка дистрибьютору|Питчинг редакторам|Создай пресейв)/.test(q.title||'')){hi=q.date;if(!/^Отгрузка/.test(q.title)){const u=out.find(z=>/^Отгрузка дистрибьютору/.test(z.title||''));if(u){const l=/^Создай/.test(q.title)?add(u.date,7):u.date;if(l>lo)lo=l}}}if(hi&&hi<lo)continue;")
rep("if(x.vf==='hookt'){const a=add(D,-16);if(lo<a)lo=a;hi=add(D,-9)}return[lo,hi]},",
    "if(/^Отгрузка дистрибьютору/.test(x.title)){const m=add(D,-21);hi=m>lo?m:lo}if(/^Питчинг редакторам/.test(x.title)){if(lo<UP)lo=UP;const m=add(D,-7);hi=m>lo?m:lo}if(x.vf==='hookt'){const a=add(D,-16);if(lo<a)lo=a;hi=add(D,-9)}return[lo,hi]},")
# 2. строго цель дня
CS=r'''/*TMM-W294*/const CSK=/^(Отгрузка|Питчинг|Создай пресейв|Финальная проверка|Объяви дату|Выбери кусок|Съёмочный день|Монтаж|Проверь и поправь|Сниппет|Тест хука|Видеошот|Собери стратегию)/;
function csRank(t){const x=t.title||'';if(/^Рубрика: /.test(x)||t.rbZ||t.rbS)return 0;if(['react','trans','sms','pov','cover','carou','day','soft','shy','skit','ser','vote','bok','reply','duet','sndt','chords','back','fail','lyric','reveal','vert'].includes(t.vf))return 1;if(/^(О чём трек|Угадай строчку|Фотодамп|Комьюнити|Освети инфоповод|История одной строчки|Репосты|Спасибо)/.test(x))return 1;if(/^Пресейв: (пост|обратный)|^Анимированная обложка/.test(x))return 2;return 3}
function capStrict(p,rid){try{if(!p||!Array.isArray(p.tasks))return 0;const CAP=CAPN(),t0=today(),R=(p.releases||[]).find(r=>r.id===rid);if(!R)return 0;const D=R.date,RD=new Set((p.releases||[]).map(r=>r.date));
 const cnt={};p.tasks.forEach(x=>{if(!x.done&&x.date)cnt[x.date]=(cnt[x.date]||0)+1});const ps=p.tasks.find(x=>x.rid===rid&&/^Создай пресейв/.test(x.title||''));let mv=0,dr=0;
 const days=Object.keys(cnt).filter(d=>d>=t0&&!RD.has(d)&&cnt[d]>CAP&&d<=add(D,14)).sort();
 for(const d of days){const pre=d<D;const L=p.tasks.filter(x=>x.rid===rid&&!x.done&&!x.cu&&!x.ed&&x.date===d&&!CSK.test(x.title||'')).sort((a,b)=>csRank(a)-csRank(b));
  for(const q of L){if(cnt[d]<=CAP)break;const lo0=pre?(/^Пресейв: /.test(q.title||'')&&ps?add(ps.date,1):t0):add(D,1),hi=pre?add(D,-1):add(D,14);let to=null;
   for(let k=1;k<=20&&!to;k++){const n=add(d,k);if(n>hi)break;if(!RD.has(n)&&(cnt[n]||0)<CAP)to=n}
   if(!to&&!(pre&&q.ph==='pre'))for(let k=1;k<=3&&!to;k++){const n=add(d,-k);if(n<lo0||n<t0)break;if(!RD.has(n)&&(cnt[n]||0)<CAP)to=n}
   cnt[d]--;if(to){q.date=to;cnt[to]=(cnt[to]||0)+1;mv++}else{p.tasks.splice(p.tasks.indexOf(q),1);dr++}}}
 if(mv||dr){R.csN=(R.csN||0)+dr}return mv+dr}catch(e){return 0}}
'''
rep("function mkRel(){syncF();",CS+"function mkRel(){syncF();")
s=s.replace("const CAPN=()=>Math.max(1,Math.min(3,S.goal||2));","const CAPN=()=>Math.max(1,Math.min(3,S.goal||2));\n/*TMM-W294*/{const _mr294=mkRel;mkRel=function(){const p=P(),b=new Set(((p&&p.releases)||[]).map(r=>r.id));const o=_mr294.apply(this,arguments);try{const q=P();const nw=((q&&q.releases)||[]).filter(r=>!b.has(r.id));if(nw.length){let n=0;nw.forEach(r=>n+=capStrict(q,r.id));if(n){save();render()}}}catch(e){}return o};const _rg294=regen;regen=function(p,r){const o=_rg294.apply(this,arguments);try{capStrict(p,r&&r.id)}catch(e){}return o}}",1)
if "_mr294" not in s: sys.exit('CAPN')
open(dst,'w',encoding='utf-8').write(s);print('OK patch294',len(s))
