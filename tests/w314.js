// v314: «Что выпустить следом» после выхода, тизер до первого сниппета, «О чём трек» не выпадает. node w314.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2]||'tmm.html';let bad=0;const T=(n,ok,i)=>{if(!ok)bad++;console.log((ok?'OK  ':'BUG ')+n+(i!==undefined&&!ok?' — '+String(i).slice(0,300):''))};
function plan(days,genre,stg,goal){const h=boot(file);newUser(h,'А');h.R(`S.goal=${goal||2};P().genre='${genre}';P().role='voc';P().stg=${stg};P().pos={arch:['lover','creator'],face:1,opn:1};flow={name:'Свет',date:add(today(),${days}),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel()`);return h}
let vs=0,vsBad=0,trl=0,trlBad=0,about=0,n=0,n2=0;
for(const g of ['Поп','Инди','Рэп','Рок','Электроника'])for(const d of [36,45,60,90])for(const st of [1,2,3]){const h=plan(d,g,st);n++;
 const r=JSON.parse(h.R(`JSON.stringify((()=>{const R=P().releases[0],D=R.date,T=P().tasks;const up=T.find(t=>/^Отгрузка/.test(t.title));const sn=T.filter(t=>t.vf==='snip'||/^Сниппет/.test(t.title)).map(t=>t.date).sort()[0];
  return{D,up:up&&up.date,sn,vs:T.filter(t=>t.vf==='vsel'||t.vf==='vsel2').map(t=>({d:t.date,ti:t.title,ph:t.ph})),tr:T.filter(t=>t.vf==='trl').map(t=>({d:t.date,ti:t.title})),ab:T.some(t=>/^О чём трек/.test(t.title)),old:T.some(t=>/Выбери версию|Трейлер релиза/.test(t.title+t.hint))}})())`));
 for(const v of r.vs){vs++;if(v.d<=r.D||v.ph!=='post'||!/^Что выпустить следом/.test(v.ti))vsBad++}
 for(const t of r.tr){trl++;if(!(r.sn&&t.d<r.sn)||!/^Тизер: /.test(t.ti))trlBad++}
 if(['Поп','Инди'].includes(g)&&d<90){n2++;if(r.ab)about++}if(r.old){bad++;console.log('BUG старые названия в плане',g,d,st)}}
T('«Что выпустить следом» — после выхода и с новым названием ('+vs+' задач)',vs>0&&vsBad===0,vsBad);
T('тизер раньше первого сниппета ('+trl+' задач)',trl>0&&trlBad===0,trlBad);
T('«О чём трек» вернулся в длинные планы поп/инди, как на v309 ('+about+'/'+n2+')',about===n2,about);
// миграция
const m=boot(file);newUser(m,'М');m.R(`P().releases=[{id:'r1',name:'Х',date:add(today(),40),type:'Сингл'}];P().tasks=[
 {id:'1',rid:'r1',title:'Выбери версию: А или Б? (1/2)',vf:'vsel',ph:'warm',date:add(today(),20),hint:'Как сделать: По 6 секунд каждой, потом «А или Б? Выйдет та, что наберёт больше в комментариях».'},
 {id:'2',rid:'r1',title:'Выбери версию: итог (2/2)',vf:'vsel2',ph:'pre',date:add(today(),28),hint:'Звук: победившая версия.\\nПодпись: «Спасибо, что выбрали. Выходит 20 янв».'},
 {id:'3',rid:'r1',title:'Трейлер релиза: история трека без трека',vf:'trl',date:add(today(),25),hint:'Трек не включай — это трейлер, а не сниппет.'},
 {id:'4',rid:'r1',title:'Выбери версию: А или Б? (1/2)',vf:'vsel',date:add(today(),20),hint:'x',done:true},
 {id:'5',rid:'r1',title:'Трейлер релиза: история трека без трека',vf:'trl',date:add(today(),25),hint:'x',cu:true}];delete S.m314;mig314()`);
const x=JSON.parse(m.R(`JSON.stringify(P().tasks.map(t=>({ti:t.title,d:t.date,h:t.hint,ph:t.ph})))`)),D=m.R(`P().releases[0].date`);
T('миграция: голосование переименовано и после выхода',/^Что выпустить следом: А или Б/.test(x[0].ti)&&x[0].d>D&&x[0].ph==='post'&&/Решают комментарии/.test(x[0].h),JSON.stringify(x[0]));
T('миграция: итог',/^Что выпустить следом: итог/.test(x[1].ti)&&x[1].d>D&&/сетку релизов/.test(x[1].h),JSON.stringify(x[1]));
T('миграция: тизер раньше',/^Тизер: /.test(x[2].ti)&&x[2].d<m.R(`add(today(),25)`)&&/это тизер/.test(x[2].h),JSON.stringify(x[2]));
T('миграция: выполненные и свои не тронуты',/^Выбери версию/.test(x[3].ti)&&/^Трейлер/.test(x[4].ti));
T('«Что нового» = 314',m.R(`WNV`)===314);
process.exit(bad?1:0);
