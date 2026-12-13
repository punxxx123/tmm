#!/usr/bin/env python3
"""ТММ v321 (владелец 13.12: «2026 уже вышел, а у меня в задачах ещё один план»):
Ошибка: «Сдвинуть на ближайшие дни» / «Разложить все» / «Начать заново» (odPlace) переносили на будущие дни и задачи
уже вышедшего релиза — прогрев, анонсы, «Релизная ночь 00:00» и т. п. оказывались после даты выхода и выглядели как новый план.
Исправление:
1) odPlace: просроченные задачи вышедшего релиза с фазой warm/pre/rel (кроме своих и изменённых) не переносятся, а убираются —
   после выхода они не нужны; в сообщении после переноса — сколько убрано и к какому треку.
2) mig321 (один раз): такие задачи, уже перенесённые на даты после выхода трека, убираются; сообщение один раз.
Задачи после выхода (post), свои и изменённые — как раньше. Маркер /*TMM-W321*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W321*/' in s: sys.exit('v321 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
rep('\n</script><!--QA309b-->',r"""
/*TMM-W321*/
function st321(p,x){try{if(!x||x.done||x.cu||x.ed||!x.rid)return null;if(!['warm','pre','rel'].includes(x.ph))return null;const r=(p.releases||[]).find(q=>q.id===x.rid);if(!r||!vd(r.date)||r.date>=today())return null;return r}catch(e){return null}}
function st321msg(R){const nm={};R.forEach(([x,r])=>{nm[r.name]=(nm[r.name]||0)+1});return 'Убрал '+R.length+' '+(R.length%10===1&&R.length%100!==11?'задачу':R.length%10>=2&&R.length%10<=4&&(R.length%100<12||R.length%100>14)?'задачи':'задач')+' к уже вышедшему '+Object.keys(nm).map(n=>'«'+n+'»').join(', ')+' — подготовка и день релиза после выхода не нужны'}
window.ST321=null;
{const _op321=odPlace;odPlace=function(L){try{const p=P();if(p&&Array.isArray(L)){const R=[];for(let i=L.length-1;i>=0;i--){const r=st321(p,L[i]);if(r){R.push([L[i],r]);L.splice(i,1)}}if(R.length){const ids=new Set(R.map(z=>z[0].id));p.tasks=p.tasks.filter(t=>!ids.has(t.id));window.ST321=st321msg(R)}}}catch(e){}return _op321.apply(this,arguments)}}
{const _ol321=odLate;odLate=function(late,msg){try{if(window.ST321){msg=(msg?msg+'. ':'')+window.ST321;window.ST321=null}}catch(e){}return _ol321.call(this,late,msg)}}
function mig321(){try{if(!S||!Array.isArray(S.p)||S.m321)return;S.m321=1;let all=[];S.p.forEach(p=>{const R=[];(p.tasks||[]).forEach(x=>{const r=st321(p,x);if(r&&x.date>r.date)R.push([x,r])});if(R.length){const ids=new Set(R.map(z=>z[0].id));p.tasks=p.tasks.filter(t=>!ids.has(t.id));if(S.cur===p.id)all=R}});save();if(all.length){const m=st321msg(all)+'. Они попали после даты выхода при переносе просроченных — это была ошибка, исправил.';setTimeout(()=>{try{alert(m)}catch(e){}},600)}}catch(e){}}
{const _r321=render;render=function(){mig321();return _r321.apply(this,arguments)}}
</script><!--QA309b-->""")
rep("const WNV=319,WND='2026-12-13',WN=[","const WNV=321,WND='2026-12-13',WN=[['🧹','Перенос просроченных без лишнего','Задачи подготовки и дня релиза к уже вышедшему треку больше не переносятся на будущие дни — после выхода они не нужны, менеджер их убирает.'],")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
