// v312: поле просмотров, «назад» с «Релизов», ступень 0 — подпись сниппета. node w312.js tmm312.html
const {boot,newUser,mkRel}=require('./harness');const file=process.argv[2]||'tmm312.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+String(i).slice(0,300):''));
const h=boot(file);newUser(h,'Т');
h.R(`S.goal=2;P().genre='Поп';P().role='voc';P().stg=0;P().pos={arch:['lover','creator'],face:1,opn:1};flow={name:'А',date:add(today(),40),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok'],rd:{trk:1}};mkRel()`);
const ids=h.R(`P().tasks.filter(t=>t.vf==='snip').map(t=>t.id)`);let txt='';
for(const id of ids){h.R(`taskOpen('${id}')`);txt+=String(h.R(`mod`)).replace(/<[^>]+>/g,' ')+'\n';h.R(`mod='';render()`)}
T('ступень 0: сниппеты есть',ids.length>0,ids.length);
T('ступень 0: нет «пресейв в шапке» в окнах сниппетов',!/пресейв в шапке/.test(txt),(txt.match(/.{60}пресейв в шапке.{20}/)||[''])[0]);
T('ступень 0: нет «дата выхода» в подписи',!/Подпись[^\n]*дата выхода/.test(txt),(txt.match(/Подпись[^\n]*дата выхода[^\n]*/)||[''])[0]);
T('ступень 0: первый сниппет — без даты',/Дату и пресейв не ставим/.test(txt)||!/Это первый сниппет/.test(txt));
const g=boot(file);newUser(g,'Г');g.R(`S.goal=2;P().genre='Поп';P().role='voc';P().stg=2;P().pos={arch:['lover','creator'],face:1,opn:1};flow={name:'А',date:add(today(),40),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok'],rd:{trk:1}};mkRel()`);
const gi=g.R(`(P().tasks.find(t=>t.vf==='snip')||{}).id`);g.R(`taskOpen('${gi}')`);const gt=String(g.R(`mod`)).replace(/<[^>]+>/g,' ');
T('ступень 2: пресейв в конце подписи остался',/первой строкой — строчка из трека/.test(gt)&&/пресейв в шапке/.test(gt));
T('numIn «3 500» и «1,2к»',g.R(`numIn('3 500')`)===3500&&g.R(`numIn('1,2к')`)===1200);
const src=require('fs').readFileSync(file,'utf8');T('поля просмотров — текстовые',(src.match(/inputmode="decimal" autocomplete="off" placeholder="(👁|❤|💬)/g)||[]).length===4,(src.match(/inputmode="decimal" autocomplete="off"/g)||[]).length);
// «назад»
const n=boot(file);newUser(n,'Н');n.R(`P().pos={arch:['lover','creator'],face:1,opn:1}`);mkRel(n,'Трек',30);
n.R(`go('rel')`);const L0=n.R(`navLv()`);n.R(`window.FLB=tab;flow=1;tab='home';render()`);const L1=n.R(`navLv()`);n.R(`navBack()`);
T('форма релиза с «Релизов»: назад → «Релизы»',n.R(`tab`)==='rel'&&!n.R(`!!flow`)&&L1===L0+1,'tab='+n.R(`tab`)+' L '+L0+'→'+L1);
n.R(`rv='grid';render()`);const L2=n.R(`navLv()`);n.R(`navBack()`);T('сетка: назад → список релизов',n.R(`tab`)==='rel'&&n.R(`rv`)==='list'&&L2===L0+1,'tab='+n.R(`tab`)+' rv='+n.R(`rv`));
n.R(`go('home')`);n.R(`flow=1;render()`);n.R(`navBack()`);T('форма релиза с главной: назад → главная',n.R(`tab`)==='home'&&!n.R(`!!flow`));
console.log(out.join('\n'));console.log(out.some(x=>x.startsWith('BUG'))?'\nЕСТЬ ОШИБКИ':'\nВСЁ ОК: '+out.length);
