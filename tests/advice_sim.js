// Симуляция артистов (v207). node advice_sim.js tmm.html [случайных=30] [--dump советы.md]
// QA 17.12: 📱 «Пока цифры маленькие…» (нет сравнения площадок) пропускается в оценке.
const {boot,newUser,rng}=require('./harness');const fs=require('fs');
const A=process.argv.slice(2),F=A[0]||'tmm.html',NR=+(A[1]&&!A[1].startsWith('--')?A[1]:30),DI=A.indexOf('--dump'),DUMP=DI>=0?A[DI+1]:null;
let bugs=0;const out=[],dump=[];const BUG=(m)=>{bugs++;out.push('BUG  '+m)},OK=m=>out.push('OK   '+m),WARN=m=>out.push('WARN '+m);
const PL={tt:['TikTok','https://www.tiktok.com/@a/video/'],ig:['Instagram','https://www.instagram.com/reel/'],vk:['ВК','https://vk.com/wall-1_'],tg:['Telegram','https://t.me/ch/'],ok:['Одноклассники','https://ok.ru/video/'],yt:['YouTube','https://youtu.be/']};
const gauss=r=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const PERS=[
 {n:'Лиса: танцы заходят вдвое, просмотры растут, слушатели стоят',w:12,sched:[['tt','video','lyric'],['ig','video','dance'],['tt','video','dance'],['ig','video','lyric'],['tt','video','live']],every:2,
  base:{tt:600,ig:300},fmt:{lyric:1,dance:2.2,live:0.9},trend:w=>Math.pow(1.25,w),tail:1.3,sig:.2,L:d=>400+d*0.1,lisEvery:7,
  user:{d3:.85,late:.05,skip:.05,typo:.1,m7:.3},want:[/🎯 «танец/,/👀 Просмотры растут.*слушатели пока нет/],nope:[/🧊 «танец/,/Охват падает/]},
 {n:'Гром: только ВК и Telegram, охват падает, часто вносит поздно',w:12,sched:[['vk','post',''],['tg','post',''],['vk','video','snip']],every:2,
  base:{vk:200,tg:120},fmt:{post:1,snip:1.1},trend:w=>Math.max(.15,1-0.09*w),tail:1.2,sig:.2,L:d=>800-d*3,lisEvery:7,
  user:{d3:.55,late:.35,skip:.05,typo:.05,m7:0},want:[/Охват падает/,/медленно уходят/],nope:[/Просмотры растут/]},
 {n:'Мира: площадки разные, форматы одинаковые (ловушка «формат = площадка»)',w:12,sched:[['tt','video','lyric'],['tg','video','circle'],['tt','video','lyric'],['tg','video','circle']],every:2,
  base:{tt:2000,tg:60},fmt:{lyric:1,circle:1},trend:()=>1,tail:1.3,sig:.2,L:d=>300,lisEvery:7,
  user:{d3:.9,late:.05,skip:0,typo:0,m7:0},want:[/📱 TikTok даёт в.*канал — для тех, кто уже с тобой/],nope:[/🎯/,/🧊/,/Публикуй там в первую очередь/]},
 {n:'Тихий: маленькие цифры, сильный шум',w:12,sched:[['tt','video','lyric'],['vk','post',''],['tt','video','dance']],every:3,
  base:{tt:25,vk:8},fmt:{lyric:1,dance:1,post:1},trend:()=>1,tail:1.2,sig:.6,L:d=>6+(d%14<7?2:-2),lisEvery:7,
  user:{d3:.8,late:.1,skip:.05,typo:.1,m7:0},want:[/цифры небольшие/],nope:[/Аномальный рост/,/Просадка/]},
 {n:'Релиз: всплеск слушателей после релиза и спад',w:9,sched:[['tt','video','teaser'],['ig','video','snip']],every:2,
  base:{tt:500,ig:400},fmt:{teaser:1,snip:1},trend:()=>1,tail:1.3,sig:.2,L:d=>d<28?300:d<35?900:500,rel:28,lisEvery:3,
  user:{d3:.9,late:0,skip:0,typo:0,m7:0},want:[/Спад после релиза|После «Сингл» слушатели на второй неделе упали/],nope:[/📉 Просадка/]},
 {n:'Ленивый: вносит редко, пропускает, слушателей не замеряет',w:10,sched:[['tt','video','lyric'],['ig','video','dance']],every:2,
  base:{tt:500,ig:500},fmt:{lyric:1,dance:1},trend:()=>1,tail:1.3,sig:.3,L:null,lisEvery:0,
  user:{d3:.3,late:.15,skip:.3,typo:.2,m7:0},want:[/не внесены просмотры|не замеряешь/],nope:[]},
 {n:'Хвост: ролики набирают и через неделю',w:10,sched:[['yt','video','lyric'],['tt','video','lyric']],every:2,
  base:{yt:300,tt:300},fmt:{lyric:1},trend:()=>1,tail:2.4,sig:.15,L:d=>200+d,lisEvery:7,
  user:{d3:.95,late:0,skip:0,typo:0,m7:.95},want:[/живут долго/],nope:[/в первые 3 дня/]},
 {n:'Вспышка: всё за 3 дня, потом тишина',w:10,sched:[['tt','video','dance'],['ig','video','dance']],every:2,
  base:{tt:300,ig:300},fmt:{dance:1},trend:()=>1,tail:1.04,sig:.15,L:d=>200+d,lisEvery:7,
  user:{d3:.95,late:0,skip:0,typo:0,m7:.95},want:[/в первые 3 дня/],nope:[/живут долго/]},
 {n:'Экспериментатор: эксперимент втрое лучше на той же площадке',w:8,sched:[['tt','video','lyric'],['tt','video','lyric'],['tt','video','pov',1]],every:2,
  base:{tt:300},fmt:{lyric:1,pov:3},trend:()=>1,tail:1.3,sig:.15,L:d=>100+d,lisEvery:7,
  user:{d3:.95,late:0,skip:0,typo:0,m7:0},want:[/🧪 .*больше твоих обычных/],nope:[/🧪 .*меньше твоих обычных/]},
];
function randPersona(r,i){const pk=Object.keys(PL),ps=pk.filter(()=>r()<.5);if(!ps.length)ps.push('tt');const vfs=['lyric','dance','live','snip','pov','circle','teaser'].filter(()=>r()<.5);if(!vfs.length)vfs.push('lyric');
 const sched=[];for(let k=0;k<4;k++){const pl=ps[Math.floor(r()*ps.length)],vf=vfs[Math.floor(r()*vfs.length)];sched.push([pl,['vk','tg','ok'].includes(pl)&&r()<.5?'post':'video',vf,r()<.1?1:0])}
 const base={},fmt={};ps.forEach(p=>base[p]=Math.round(20+r()*r()*3000));vfs.forEach(v=>fmt[v]=+(0.4+r()*2.2).toFixed(2));fmt.post=1;const tr=(r()-.5)*.3,L0=Math.round(r()*r()*2000),lg=(r()-.4)*6;
 return{n:'случайная #'+i,w:6+Math.floor(r()*10),sched,every:1+Math.floor(r()*3),base,fmt,trend:w=>Math.max(.1,1+tr*w),tail:1+r()*1.6,sig:.1+r()*.5,L:r()<.8?d=>Math.max(0,Math.round(L0+lg*d)):null,lisEvery:[0,3,7,14][Math.floor(r()*4)],rel:r()<.4?Math.floor(r()*60):null,
  user:{d3:r(),late:r()*.4,skip:r()*.3,typo:r()*.3,m7:r()*.6},want:[],nope:[]}}
const TY={best:/^🎯/,worst:/^🧊/,plat:/^📱/,grow:/^🚀 Просмотры растут/,growflat:/^👀 Просмотры растут/,drop:/^📉 Охват падает/,longtail:/^⏳/,short:/^⚡/,exp:/^🧪/,anom:/^🚀 Аномальный/,sag:/^📉 Просадка/,relsag:/^📉 Спад после релиза/,slow:/^↘ Слушатели медленно уходят/,longgrow:/^➡ Сейчас ровно/,lgrow:/^📈 Рост:/,small:/^➡ Пока цифры небольшие/,pend:/^👁 У \d+/,nolis:/^🎧/,stale:/^📊 Слушателей не замеряли/};
function run(P,seed,isRandom){
 const r=rng(seed),h=boot(F);newUser(h,P.n.split(':')[0]);try{h.R('render=()=>{}')}catch(e){}
 const V=h.R('JSON.stringify(VFN)'),VFN=JSON.parse(V),lab=vf=>(VFN[vf]||'').replace(/^\S+\s/,'');
 const truth={},plan={},snaps=[],stat={};let id=0,errs=0;const S=(k,ok)=>{stat[k]=stat[k]||[0,0];stat[k][0]++;if(ok)stat[k][1]++};
 const E=t=>{const T=truth[t.id];return T?T.e:null};
 for(let day=0;day<=P.w*7;day++){h.setDay(day);const w=day/7;
  if(P.rel===day)h.R(`P().releases.push({id:'r${day}',name:'Сингл',date:today()})`);
  if(day%P.every===0&&day<P.w*7-2){const s=P.sched[(day/P.every)%P.sched.length|0],[pk,type,vf,exp]=s,tid='s'+(id++),e=P.base[pk]*(P.fmt[vf||type]||P.fmt[type]||1)*P.trend(w);
   truth[tid]={e,pk,vf,exp:!!exp,noise:Math.exp(P.sig*gauss(r)),tail:P.tail*(1+.1*gauss(r))};
   const u=P.user,q=r();plan[tid]=q<u.d3?3:q<u.d3+u.late?6+Math.floor(r()*10):q<u.d3+u.late+u.skip?'skip':'never';
   h.R(`P().tasks.push(${JSON.stringify({id:tid,title:(exp?'Эксперимент: ':'')+(lab(vf)||type)+' '+tid,type,vf:vf||undefined,exp:exp?1:undefined,done:true,link:PL[pk][1]+tid})});(t=>{t.date=t.dd=today()})(P().tasks[P().tasks.length-1])`)}
  let pend;try{pend=JSON.parse(h.R('JSON.stringify(stPend(P()).map(t=>[t.id,msAge(t)]))'))}catch(e){errs++;BUG(P.n+': stPend — '+e.message);break}
  for(const [tid,age] of pend){const pl=plan[tid],T=truth[tid];if(!T)continue;
   if(pl==='skip'&&age>=3){h.R(`stSkip('${tid}')`);continue}
   if(typeof pl!=='number'||age<pl)continue;
   const v=Math.round(T.e*T.noise*(age<=3?1:1+(T.tail-1)*Math.min(1,(age-3)/4)));
   if(r()<P.user.typo){h.R(`$('#mv_${tid}').value='12кк';$('#ml_${tid}').value='';$('#mc_${tid}').value=''`);const n0=h.al.length;h.R(`stSave('${tid}')`);if(h.al.length===n0||h.R(`!!P().tasks.find(t=>t.id==='${tid}').m`)){BUG(P.n+': «12кк» сохранилось без подсказки')}}
   h.R(`$('#mv_${tid}').value='${v}';$('#ml_${tid}').value='${r()<.5?Math.round(v*.08):''}';$('#mc_${tid}').value=''`);h.R(`stSave('${tid}')`);
   const m=JSON.parse(h.R(`JSON.stringify(P().tasks.find(t=>t.id==='${tid}').m||null)`));
   if(!m||m.v!==v)BUG(P.n+`: не сохранилось ${tid} → ${JSON.stringify(m)}`);else if(!!m.late!==(age>5))BUG(P.n+`: пометка позднего замера неверна (день ${age}) → ${JSON.stringify(m)}`)}
  const p7=JSON.parse(h.R('JSON.stringify(stPend7(P()).map(t=>t.id))'));for(const tid of p7){const T=truth[tid];if(!T||T.m7d===false)continue;if(T.m7d==null)T.m7d=r()<P.user.m7;if(!T.m7d)continue;
   const v3=+h.R(`P().tasks.find(t=>t.id==='${tid}').m.v`);h.R(`$('#m7_${tid}').value='${Math.round(v3*T.tail)}';$('#l7_${tid}').value='';$('#c7_${tid}').value=''`);h.R(`stSave7('${tid}')`)}
  if(P.L&&P.lisEvery&&day%P.lisEvery===0){const tl=P.L(day),v=Math.max(0,Math.round(tl*(1+.05*gauss(r))));(stat.__L=stat.__L||{})[h.R('today()')]=tl;h.R(`$('#sv').value='${v}'`);h.R('addSt()')}
  if(day%7===6&&day>=13){let tips;try{tips=JSON.parse(h.R('JSON.stringify(stTips(P()))'))}catch(e){errs++;BUG(P.n+`: stTips — ${e.message}`);continue}
   const txt=tips.map(x=>x.txt),all=txt.join('\n');snaps.push({day,txt});
   if(/undefined|NaN|Infinity|null/.test(all))BUG(P.n+`, день ${day}: undefined/NaN в совете: `+all.slice(0,200));
   if(tips.length>7)BUG(P.n+`: ${tips.length} советов`);
   for(const m of all.matchAll(/(около )?(\d+) (слушател[а-яё]+)/g)){const n=+m[2],a=n%10,b=n%100,g=m[1]?(a===1&&b!==11?'слушателя':'слушателей'):(a===1&&b!==11?'слушатель':a>=2&&a<=4&&(b<10||b>=20)?'слушателя':'слушателей');if(m[3]!==g)BUG(P.n+`: склонение «${m[0]}» (нужно «${g}»)`)}
   if(new Set(txt).size!==txt.length)BUG(P.n+': одинаковые советы');
   const has=k=>txt.some(x=>TY[k].test(x));
   if((has('grow')||has('growflat'))&&has('drop'))BUG(P.n+`, день ${day}: «растут» и «падает» одновременно`);
   if(has('longtail')&&has('short'))BUG(P.n+`, день ${day}: «живут долго» и «в первые 3 дня» одновременно`);
   const bf=(txt.find(x=>TY.best.test(x))||'').match(/«(.+?)»/),wf=(txt.find(x=>TY.worst.test(x))||'').match(/«(.+?)»/);if(bf&&wf&&bf[1]===wf[1])BUG(P.n+': один формат и лучший, и слабый');
   const pc=(txt.find(x=>TY.pend.test(x))||'').match(/У (\d+)/);if(pc&&+pc[1]!==+h.R('stPend(P()).length'))BUG(P.n+': счётчик «не внесены» не совпадает со списком');
   const D=JSON.parse(h.R(`JSON.stringify(P().tasks.filter(stOk).map(t=>({id:t.id,dd:t.dd,pl:plat(t.link),k:fK(t).replace(/^\\S+\\s/,''),exp:!!t.exp,type:t.type,m7:t.m7&&t.m.v>0?t.m7.v/t.m.v:null})))`));
   const pm={};D.forEach(d=>{const e=E(d);if(e!=null)(pm[d.pl]=pm[d.pl]||[]).push(e)});const pmE={};for(const k in pm)if(pm[k].length>=2)pmE[k]=mean(pm[k]);
   const ix=D.filter(d=>pmE[d.pl]&&E(d)!=null).sort((a,b)=>a.dd<b.dd?-1:1).map(d=>({...d,i:E(d)/pmE[d.pl]}));
   const fI=k=>mean(ix.filter(d=>d.k===k).map(d=>d.i)),others=k=>mean([...new Set(ix.map(d=>d.k))].filter(x=>x!==k).map(fI));
   for(const x of txt){
    if(TY.best.test(x)){const k=x.match(/«(.+?)»/)[1];S('🎯 лучший формат',fI(k)>=others(k)*1.15)}
    if(TY.worst.test(x)){const k=x.match(/«(.+?)»/)[1];S('🧊 слабый формат',fI(k)<=others(k)*0.87)}
    if(TY.plat.test(x)){const m=x.match(/📱 (.+?) даёт .* чем (.+?)\./);if(m){const a=mean(D.filter(d=>d.pl===m[1]).map(E)),b=mean(D.filter(d=>d.pl===m[2]).map(E));S('📱 площадка',a>=b*1.15)}}
    if(TY.grow.test(x)||TY.growflat.test(x)||TY.drop.test(x)){const W=JSON.parse(h.R('JSON.stringify(stTrend(P()))')),md=a=>{const q=a.slice().sort((x,y)=>x-y),n=q.length;return n%2?q[n>>1]:(q[n/2-1]+q[n/2])/2},gi=ids=>ix.filter(d=>ids.includes(d.id)).map(d=>d.i),tr=W?md(gi(W.a))/md(gi(W.b)):1;
     if(TY.drop.test(x)){S('📉 охват падает',tr<1);S('📉 охват падает — сила (×0,87 и ниже)',tr<=0.87)}else{S('🚀 просмотры растут',tr>1);S('🚀 просмотры растут — сила (×1,15 и выше)',tr>=1.15)}}
    if(TY.growflat.test(x)&&stat.__L){const ks=Object.keys(stat.__L).sort(),l=stat.__L[ks[ks.length-1]],pr=ks.slice(-8,-1).map(k=>stat.__L[k]);S('👀 слушатели не растут',pr.length&&l<mean(pr)*1.1)}
    if(TY.longtail.test(x)||TY.short.test(x)){const t=mean(D.filter(d=>d.m7).map(d=>truth[d.id].tail));if(TY.longtail.test(x))S('⏳ живут долго',t>=1.4);else S('⚡ быстро затухают',t<=1.25)}
    if(TY.exp.test(x)){const ex=[...ix].reverse().find(d=>d.exp),oth=ix.filter(d=>!d.exp&&d.type==='video'&&ex&&d.pl===ex.pl);const rr=ex&&oth.length?ex.i/mean(oth.map(d=>d.i)):1;
     S('🧪 эксперимент',/больше твоих/.test(x)?rr>=1.15:/меньше твоих/.test(x)?rr<=0.87:rr>0.7&&rr<1.4)}
    if((TY.anom.test(x)||TY.sag.test(x)||TY.relsag.test(x)||TY.lgrow.test(x)||TY.small.test(x)||TY.slow.test(x)||TY.longgrow.test(x))&&stat.__L){const ks=Object.keys(stat.__L).sort(),l=stat.__L[ks[ks.length-1]],pr=ks.slice(-8,-1).map(k=>stat.__L[k]),av=mean(pr),ch=av?(l-av)/av*100:0;
     if(TY.anom.test(x))S('🚀 аномальный рост слушателей',ch>=35);if(TY.sag.test(x)||TY.relsag.test(x))S('📉 спад слушателей',ch<=-20);if(TY.lgrow.test(x))S('📈 рост слушателей',ch>=5);if(TY.small.test(x))S('➡ малые числа',Math.max(l,av)<40);const f0=stat.__L[ks[0]];if(TY.slow.test(x))S('↘ слушатели медленно уходят',f0>0&&l<=f0*0.85);if(TY.longgrow.test(x))S('➡ рост за всё время',l>=f0*1.15)}
   }}}
 if(errs)return{stat,snaps};
 const allTxt=snaps.map(s=>s.txt.join('\n')).join('\n');
 for(const re of P.want||[]){if(re.test(allTxt))OK(P.n+': есть вывод '+re);else BUG(P.n+': за '+P.w+' нед. так и не появился вывод '+re+'\nпоследние советы:\n'+(snaps.length?snaps[snaps.length-1].txt.join('\n'):'—'))}
 for(const re of P.nope||[]){if(re.test(allTxt))BUG(P.n+': неверный вывод '+re+' — '+(allTxt.split('\n').find(x=>re.test(x))||''));else OK(P.n+': нет ложного '+re)}
 const fu=snaps.find(s=>s.txt.some(x=>!/Пока мало данных|не внесены|не замеряешь|не замеряли/.test(x)));stat.__first=fu?Math.round(fu.day/7):null;
 const bests=snaps.map(s=>((s.txt.find(x=>TY.best.test(x))||'').match(/«(.+?)»/)||[])[1]).filter(Boolean);let flips=0;for(let i=1;i<bests.length;i++)if(bests[i]!==bests[i-1])flips++;stat.__flips=flips;
 if(DUMP&&!isRandom){dump.push(`### ${P.n}\nПравда: ${JSON.stringify({база:P.base,форматы:P.fmt,хвост:P.tail,шум:P.sig})}; пользователь: ${JSON.stringify(P.user)}\n`);for(const s of snaps.filter((s,i)=>i===1||i===Math.floor(snaps.length/2)||i===snaps.length-1))dump.push(`**Неделя ${Math.round(s.day/7)}**\n`+s.txt.map(x=>'- '+x).join('\n')+'\n')}
 return{stat,snaps}}
const TOT={},firsts=[],flipsA=[];const merge=s=>{for(const k in s)if(!k.startsWith('__')){TOT[k]=TOT[k]||[0,0];TOT[k][0]+=s[k][0];TOT[k][1]+=s[k][1]}};
PERS.forEach((P,i)=>{const R=run(P,100+i,false);merge(R.stat);firsts.push(R.stat.__first);flipsA.push(R.stat.__flips||0)});
const rr=rng(4242);for(let i=0;i<NR;i++){const P=randPersona(rr,i);const R=run(P,1000+i,true);merge(R.stat);if(R.stat.__first!=null)firsts.push(R.stat.__first);flipsA.push(R.stat.__flips||0)}
for(const k of Object.keys(TOT).sort()){const [n,c]=TOT[k],p=Math.round(c/n*100);if(n>=10&&p<70&&!k.includes('— сила'))BUG(`точность «${k}»: ${p}% (${c} из ${n}) — совет чаще ошибается`);else WARN(`точность «${k}»: ${p}% (${c} из ${n})`)}
WARN(`первый полезный совет: в среднем на ${mean(firsts.filter(x=>x!=null)).toFixed(1)} неделе; без пользы до конца — ${firsts.filter(x=>x==null).length} из ${firsts.length}`);
WARN(`смена «лучшего формата» за прогон: в среднем ${mean(flipsA).toFixed(1)}, максимум ${Math.max(...flipsA)}`);
console.log(out.join('\n'));console.log(bugs?`Итого ошибок: ${bugs}`:`Все проверки пройдены (${PERS.length} сценарных и ${NR} случайных артистов)`);
if(DUMP)fs.writeFileSync(DUMP,'# Советы глазами артистов (advice_sim.js)\n\n'+dump.join('\n'));
process.exit(bugs?1:0);
