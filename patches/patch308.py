#!/usr/bin/env python3
"""ТММ v308 — владелец 06.12 «все делаем» (сводки 04–06.12):
1) «Только музыку» (p.pos.opn===0): личные форматы «Весёлый звук — честные признания» (bok), «Мягкий запуск» (soft), «Реакция близких» (react)
   не ставятся — новые планы, пересборка, миграция mig308 (невыполненные, не cu/ed).
2) Советы: повтор сворачивается по смыслу — ключ без цифр, после 2 прошлых дней показа (было 3 и точный текст). «👁» и тревоги — как раньше.
3) Баланс рубрик: при нехватке рубрик «Процесс» в рубрикаторе берутся запасные (A12X по архетипам, затем RBGEN); при разгрузке дня рубрики
   «Процесс» уходят последними среди гибких (csRank 2). Ступень «Старт с нуля» (z50) не трогается — там ролики для незнакомцев (решение 05.11).
4) Цели без обещания охвата: СМС-видео (до и после релиза), POV «мой город», «Саундтрек к…», кавер — «что сделает зритель». Миграция текстов.
Маркер /*TMM-W308*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W308' in s: sys.exit('Патч 308 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ожидалось %d: %r'%(c,n,a[:100]))
    s=s.replace(a,b)
# 4) тексты целей
G=[("Цель: охват и пересылка. Люди отправляют такие ролики друзьям — так твой звук может дойти до тех, кто тебя не знает.","Цель: ролик, который пересылают друзьям, — так твой звук может дойти до тех, кто тебя не знает."),
   ("Цель: вторая волна охвата — трек уже вышел, и переход из ролика сразу ведёт к прослушиванию.","Цель: напомнить о треке тем, кто пропустил выход, — трек уже вышел, и переход из ролика сразу ведёт к прослушиванию."),
   ("Цель: охват новой аудитории — прежде всего земляков.","Цель: ролик, в котором земляки узнают свой город."),
   ("Цель: охват новой аудитории — люди монтируют эдиты под звук, который подходит любимой сцене, и узнают трек через неё.","Цель: дать треку сцену — люди монтируют эдиты под звук, который подходит любимой сцене, и так узнают трек."),
   ("Цель: охват — люди ищут известную песню и находят тебя.","Цель: люди ищут известную песню и находят тебя.")]
for a,b in G:
    if s.count(a)<1: sys.exit('нет текста цели: '+a[:60])
    s=s.replace(a,b)
# 2) советы
rep("const k=String(x.txt||'').slice(0,160),d=Array.isArray(A[k])?A[k]:[],old=d.filter(z=>z<t0).length;",
    "/*TMM-W308*/const k=String(x.txt||'').replace(/[−\\-+]?\\d+(?:[.,\\s]\\d+)*/g,'#').slice(0,160),d=Array.isArray(A[k])?A[k]:[],old=d.filter(z=>z<t0).length;")
rep("if(old<3||x.k==='dn'||/^👁/.test(x.txt))","if(old<2||x.k==='dn'||/^👁/.test(x.txt))")
# 3) баланс: запасные рубрики «Процесс» и ранг при разгрузке
rep("const free=b=>{const used=new Set(out.map(y=>y.title));return R.find(z=>z.b===b&&!used.has('Рубрика: '+z.n))};",
    "const free=b=>{const used=new Set(out.map(y=>y.title));return R.find(z=>z.b===b&&!used.has('Рубрика: '+z.n))||rbX308(pp,b,used)};")
rep("function rbApply(out,pp,D,rh){",
    "/*TMM-W308*/function rbX308(pp,b,used){try{if(b!=='proc'||!pp||z50(pp))return null;const off=new Set(((pp.rbk)||[]).filter(z=>z.on===0).map(z=>z.n)),ar=(pp.pos&&pp.pos.arch)||[],ins=/^(ins|el)$/.test(pp.role||'');const L=[];ar.forEach(k=>((A12X[k]||{}).proc||[]).forEach(r=>L.push(r)));(RBGEN.proc||[]).forEach(r=>L.push(r));\n const r=L.find(r=>!used.has('Рубрика: '+r[0])&&!off.has(r[0])&&!(ins&&/голос|спой|текст|строчк|куплет/i.test(r[0]+' '+r[1])));return r?{n:r[0],t:r[1],b:'proc'}:null}catch(e){return null}}\nfunction rbApply(out,pp,D,rh){")
rep("function csRank(t){const x=t.title||'';if(/^Рубрика: /.test(x)||t.rbZ||t.rbS)return 0;",
    "function csRank(t){const x=t.title||'';/*TMM-W308*/if(/^Рубрика: /.test(x)&&t.rbb==='proc'&&!t.rbZ)return 2;if(/^Рубрика: /.test(x)||t.rbZ||t.rbS)return 0;")
# 1) личные форматы при «только музыку» + миграция целей
JS=r'''
/*TMM-W308 личные форматы при «только музыку», тексты целей*/
const PRS308=['bok','soft','react'];
function opn308(p,rid){try{if(!p||!p.pos||p.pos.opn!==0||!Array.isArray(p.tasks))return 0;let n=0;for(let i=p.tasks.length-1;i>=0;i--){const t=p.tasks[i];if(t.done||t.cu||t.ed||(rid&&t.rid!==rid))continue;if(PRS308.includes(t.vf)||/^(Весёлый звук — честные признания|Мягкий запуск|Реакция близких на трек)/.test(t.title||'')){p.tasks.splice(i,1);n++}}return n}catch(e){return 0}}
function bal308(p,rid){try{if(!p||z50(p)||!rid)return 0;const r=(p.releases||[]).find(q=>q.id===rid);if(!r)return 0;const L=()=>p.tasks.filter(t=>t.rid===rid&&!t.done&&rbBlockOf(t));const sh=()=>{const l=L();return l.length?l.filter(t=>rbBlockOf(t)==='proc').length/l.length:1};let n=0;
 while(sh()<0.22&&n<4){const used=new Set(p.tasks.filter(t=>t.rid===rid).map(t=>t.title));const R=(rbkGet(p)||[]).find(z=>z.on!==0&&z.b==='proc'&&!used.has('Рубрика: '+z.n))||rbX308(p,'proc',used);if(!R)break;
  const c=L().filter(t=>!t.cu&&!t.ed&&rbBlockOf(t)==='mus'&&t.vf&&csRank(t)===1&&!['trans','snip','hookt','lip','lyric','soft','day','skit','vote','ser','shy'].includes(t.vf)).sort((a,b)=>a.date<b.date?1:-1)[0];if(!c)break;
  c.vf0=c.vf;delete c.vf;c.title='Рубрика: '+R.n;c.hint=R.t;c.rbb='proc';c.rb=R.n;try{rbHint(c,p,r.date)}catch(e){}n++}return n}catch(e){return 0}}
{const _mr308=mkRel;mkRel=function(){const p=P(),b=new Set(((p&&p.releases)||[]).map(r=>r.id));const o=_mr308.apply(this,arguments);try{const q=P();((q&&q.releases)||[]).filter(r=>!b.has(r.id)).forEach(r=>{const a=opn308(q,r.id),c=bal308(q,r.id);if(a||c){save();render()}})}catch(e){}return o}}
{const _rg308=regen;regen=function(p,r){const o=_rg308.apply(this,arguments);try{opn308(p,r&&r.id);bal308(p,r&&r.id)}catch(e){}return o}}
const G308=%s;
function mig308(){try{if(!S||!Array.isArray(S.p)||S.m308)return;S.m308=1;const t0=today();S.p.forEach(p=>{(p.tasks||[]).forEach(t=>{if(t.done||t.cu||t.ed||typeof t.hint!=='string')return;G308.forEach(([a,b])=>{if(t.hint.indexOf(a)>=0)t.hint=t.hint.split(a).join(b)})});const before=(p.tasks||[]).length;if(p.pos&&p.pos.opn===0){for(let i=p.tasks.length-1;i>=0;i--){const t=p.tasks[i];if(t.done||t.cu||t.ed||!t.date||t.date<t0)continue;if(PRS308.includes(t.vf))p.tasks.splice(i,1)}}});save()}catch(e){}}
''' % __import__('json').dumps(G,ensure_ascii=False)
i=s.rfind('</script>');s=s[:i]+JS+s[i:]
rep("mig302();mig302b();mig304();","mig302();mig302b();mig304();mig308();")
rep("const WNV=305,WND='2026-12-02',WN=[","const WNV=308,WND='2026-12-06',WN=[['🎛','Больше процесса в плане','Рубрики «Процесс» — как ты работаешь над треком — реже уходят из плана, а когда своих не хватает, подбираются запасные.'],['💡','Советы без повторов','Совет, который неделями говорит одно и то же, сворачивается в одну строку, даже если цифры чуть изменились.'],")
open(dst,'w',encoding='utf-8').write(s);print('OK patch308',len(s))
