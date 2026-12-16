import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
D=os.path.dirname(os.path.abspath(__file__))
P=open(os.path.join(D,'plan376.js'),encoding='utf8').read().strip()
# 9 форматов (разбор IMBA, решение владельца 16.12 «всё внедряем + пение перед прохожими»)
rep("'Подпись: строчка из трека или вопрос по теме фразы.','lipf')","'Подпись: строчка из трека или вопрос по теме фразы.','lipf')"+P)
rep("'slip','lipf'","'slip','lipf','spd','split','plist','guess','req','why','never'")
JS=r'''
/*TMM-W376*/
try{Object.assign(VFT,{cdown:'Пресейв: обратный отсчёт — 3 дня',spd:'Speed up / slowed версия',split:'Сплит-экран: процесс и результат',tname:'Выбери название трека',plist:'Мой плейлист для…',guess:'Угадай жанр или инструмент',req:'Бит или мелодия по заявке',why:'Почему я начал делать музыку',never:'Одна вещь, которую я не поменяю',busk:'Пою или играю перед прохожими'});
 Object.assign(VFN,{cdown:'⏳ обратный отсчёт',spd:'🎬 speed up / slowed',split:'🎬 сплит-экран',tname:'🗳 выбери название',plist:'🎬 плейлист для…',guess:'🎬 угадай',req:'🎬 по заявке',why:'🎬 почему я начал',never:'🎬 что не поменяю',busk:'🎬 перед прохожими'})}catch(e){}
function cd376(t){t.title='Пресейв: обратный отсчёт — 3 дня';t.vf='cdown';t.hint='Цель: ожидание — три дня подряд новая подсказка, и зрители возвращаются за следующей.\nКак сделать: 3 коротких ролика или сторис по 5–10 секунд — сегодня, завтра и послезавтра. Крупно «Осталось 3 дня», «2 дня», «Завтра». В каждом — новая деталь: кусок обложки, одна строчка, 5 секунд звука. В последнем — вся обложка и дата.\nПроще всего: «Сделать в ТММ» соберёт все 3 ролика из обложки и трека.\nЗвук: каждый раз другой кусок трека — самый цепкий оставь на последний день.\nСтикер-ссылка на страницу пресейва в каждой сторис.\nПодпись: «Осталось N дня. Пресейв в шапке».'}
function mig376(){try{if(!S||!Array.isArray(S.p)||S.m376)return;S.m376=1;S.p.forEach(p=>(p.tasks||[]).forEach(t=>{if(!t.done&&!t.cu&&!t.ed&&/^Пресейв: (обратный отсчёт в сторис|видео-отсчёт)/.test(t.title||''))cd376(t)}))}catch(e){}}
{const _r376=render;render=function(){mig376();return _r376.apply(this,arguments)}}
/* тест хука: если ролик уехал из окна 16–9 дней до выхода — меняемся датами с гибкой задачей внутри окна */
function fixHk376(p){try{if(!p||!Array.isArray(p.tasks))return 0;let n=0;(p.releases||[]).forEach(r=>{if(!r||!vd(r.date))return;const lo=add(r.date,-16),hi=add(r.date,-9),t0=today();const H=p.tasks.filter(t=>t.rid===r.id&&t.vf==='hookt'&&!t.done);
  H.filter(h=>h.date>hi||h.date<lo).forEach(h=>{if(h.date<t0)return;const busy=new Set(H.map(x=>x.date));const c=p.tasks.filter(t=>t!==h&&!t.done&&!t.cu&&!t.ed&&!t.dd0&&t.date>=lo&&t.date<=hi&&t.date>=t0&&!busy.has(t.date)&&csRank(t)<=1).sort((a,b)=>csRank(a)-csRank(b)||(a.date<b.date?1:-1))[0];if(!c)return;const z=c.date;c.date=h.date;h.date=z;busy.add(z);n++});
  const S2=H.slice().sort((a,b)=>a.date<b.date?-1:1);if(S2.some((x,j)=>x.title!=='Тест хука '+(j+1)+'/'+S2.length)){const N=S2.length;S2.forEach((x,j)=>{x.title='Тест хука '+(j+1)+'/'+N;try{x.hint=(j===N-1?HKT[2].replace('третий кусок',N===2?'второй кусок':'третий кусок'):HKT[j]).replace('{F}',HKF[j])}catch(e){}})}});return n}catch(e){return 0}}
{const _mr376=mkRel;mkRel=function(){const r=_mr376.apply(this,arguments);try{if(fixHk376(P()))save()}catch(e){}return r}}
/* новые форматы занимают место похожих, а не добавляются сверху: отсчёт вместо «Тизер 2», сплит-экран вместо бэкстейджа после выхода, speed up/плейлист вместо «Ролик после выхода», прохожие вместо «Живого исполнения» */
{const _mk376=mkTasks;mkTasks=function(f){const out=_mk376.apply(this,arguments);try{if(!Array.isArray(out)||!f||!f.date)return out;const D=f.date,has=v=>out.some(t=>t&&t.vf===v),drop=pr=>{const i=out.findIndex(pr);if(i>=0)out.splice(i,1)};
 const swap=(vf,pr,ok)=>{const c=out.find(t=>t&&t.vf===vf);if(!c)return;const L=out.filter(t=>t&&t!==c&&!t.dd0&&pr(t)).sort((a,b)=>Math.abs(dd(a.date,c.date))-Math.abs(dd(b.date,c.date)));const q=L[0];if(!q)return;if(ok&&!ok(q.date))return;c.date=q.date;out.splice(out.indexOf(q),1)},dd=(a,b)=>(new Date(a)-new Date(b))/864e5;
 swap('tname',t=>t.date<add(D,-7)&&['poll','inter'].includes(t.type)&&/^(Опрос|Вопрос|Интерактив)/.test(t.title||''),d=>d<=add(D,-21));
 out.forEach(t=>{if(t&&/^Пресейв: (обратный отсчёт в сторис|видео-отсчёт)/.test(t.title||''))cd376(t)});
 if(has('split'))drop(t=>t&&t.vf==='back'&&t.date>D&&!t.fb);
 if(has('spd')||has('plist'))drop(t=>t&&t.vf==='vert'&&!t.fb);
 if(has('busk')){const i=out.findIndex(t=>t&&t.vf==='live'&&t.date>D);if(i>=0)out.splice(i,1);else drop(t=>t&&t.vf==='live')}}catch(e){}return out}}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
# тест хука при переполнении не уезжает из своего окна (16–9 дней до выхода)
rep("if(/^Видеошот/.test(ti)){const m=add(D,-7);if(m<hi)hi=m<d?d:m}","if(/^Видеошот/.test(ti)){const m=add(D,-7);if(m<hi)hi=m<d?d:m}if(q.vf==='hookt'){const a=add(D,-16),b=add(D,-9);if(a>lo)lo=a;if(b<hi)hi=b<d?d:b}")
rep("VKVER='375'","VKVER='376'")
open(sys.argv[2],'w',encoding='utf8').write(s)
