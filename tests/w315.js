// v315: истории создания — после выхода, тизер про настроение. node w315.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2]||'tmm.html';let bad=0;const T=(n,ok,i)=>{if(!ok)bad++;console.log((ok?'OK  ':'BUG ')+n+(i!==undefined&&!ok?' — '+String(i).slice(0,400):''))};
const H=/^(Личный пост: как родилась идея|Фотодамп: как шла работа над треком|Рубрика: (Как был сделан трек|Как собирали трек|История создания трека|Как рождается песня о любви))/;
let pre=0,post=0,n=0,tz=0,tzBad=0,hintBad=[],swBad=[],cnt0=0,cnt1=0,procB=[];
for(const g of ['Поп','Инди','Рэп','Рок','Электроника','Эстрада'])for(const d of [21,36,60])for(const st of [0,1,2,3])for(const trk of [0,1])for(const arch of [['lover','creator'],['rebel','sage'],['jester','everyman']]){const h=boot(file);newUser(h,'А');n++;
 h.R(`S.goal=2;P().genre='${g}';P().role='${g==='Электроника'?'el':'voc'}';P().stg=${st};P().pos={arch:${JSON.stringify(arch)},face:1,opn:1};flow={name:'Свет',date:add(today(),${d}),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК','Telegram'],rd:{trk:${trk}}};mkRel()`);
 const r=JSON.parse(h.R(`JSON.stringify((()=>{const D=P().releases[0].date,T=P().tasks;const sn=T.filter(t=>/^Сниппет/.test(t.title)).map(t=>t.date).sort()[0];return{D,sn,t:T.map(t=>({ti:t.title,d:t.date,h:t.hint||'',vf:t.vf,rbb:t.rbb,ph:t.ph}))}})())`));
 for(const t of r.t){if(H.test(t.ti)){if(t.d<r.D){pre++;if(pre<6)console.log("PRE",g,d,st,trk,t.ti,t.d,r.D,t.ph)}else{post++;if(/пока не показывай|пока не используем|покажем за/.test(t.h))hintBad.push(t.ti+' | '+t.h.slice(0,160))}}
  if(t.vf==='trl'){tz++;if(!/^Тизер: настроение/.test(t.ti)||/архив|два года лежала/.test(t.h)||(r.sn&&t.d>=r.sn))tzBad++}
  if(/^Рубрика: /.test(t.ti)&&!H.test(t.ti)&&t.d<r.D&&/Трек уже на площадках/.test(t.h))swBad.push(t.ti)}
 cnt1+=r.t.length;
 const pr=r.t.filter(t=>t.d<r.D&&/^(video|post|story)/.test('video')),pp=r.t.filter(t=>t.d<r.D&&t.rbb==='proc').length;procB.push(pp)}
T('истории создания до выхода: '+pre+' (после: '+post+')',pre===0&&post>0,pre);
T('у перенесённых нет «пока не показывай»',hintBad.length===0,hintBad.slice(0,3).join(' || '));
T('рубрики, переехавшие в прогрев, без «трек уже на площадках»',swBad.length===0,swBad.slice(0,5).join(', '));
T('тизер: про настроение и до сниппетов ('+tz+')',tz>0&&tzBad===0,tzBad);
console.log('INFO в среднем задач «Процесс» до выхода на план:',(procB.reduce((a,b)=>a+b,0)/procB.length).toFixed(2));
// миграция
const m=boot(file);newUser(m,'М');m.R(`S.goal=2;P().genre='Поп';P().role='voc';P().stg=2;flow={name:'Х',date:add(today(),40),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['Instagram','ВК'],rd:{trk:1}};mkRel();
 const D=P().releases[0].date;P().tasks.push({id:'h1',rid:P().releases[0].id,title:'Личный пост: как родилась идея',type:'post',ph:'warm',rbb:'pers',date:add(today(),10),hint:'Трек: название и звук пока не показывай.'},{id:'h2',rid:P().releases[0].id,title:'Личный пост: как родилась идея',type:'post',date:add(today(),11),hint:'x',done:true},{id:'h3',rid:P().releases[0].id,title:'Тизер: история трека без трека',vf:'trl',type:'video',date:add(today(),15),hint:'архив'});delete S.m315;mig315()`);
const x=JSON.parse(m.R(`JSON.stringify({D:P().releases[0].date,a:P().tasks.find(t=>t.id==='h1'),b:P().tasks.find(t=>t.id==='h2'),c:P().tasks.find(t=>t.id==='h3')})`));
T('миграция: личный пост после выхода',x.a.date>x.D&&!/пока не показывай/.test(x.a.hint),JSON.stringify(x.a));
T('миграция: выполненный не тронут',x.b.date<x.D);
T('миграция: тизер переписан',/^Тизер: настроение/.test(x.c.title)&&!/архив/.test(x.c.hint),JSON.stringify(x.c));
T('WNV ≥ 315',m.R('WNV')>=315);
process.exit(bad?1:0);
