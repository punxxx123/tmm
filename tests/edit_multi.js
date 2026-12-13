// Правка плана после создания + изоляция профилей и аккаунтов.
// Запуск: node edit_multi.js tmm.html — все строки OK.
const {boot,newUser,doToday,mkRel,rng}=require('./harness');
const file=process.argv[2]||'tmm.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
const safe=(n,f)=>{try{f()}catch(e){T(n,false,'исключение: '+e.message)}};
{const h=boot(file);newUser(h,'Правщик');const R=h.R;mkRel(h,'Первый',40);mkRel(h,'Второй',70);
 for(let d=0;d<10;d++){h.setDay(d);R('render()');doToday(h,1,null)}
 const rid=R("P().releases[0].id"),done0=+R(`P().tasks.filter(t=>t.done).length`);
 // редактирование задачи: дата и название
 safe('редактирование задачи',()=>{const id=R(`P().tasks.find(t=>!t.done&&t.rid==='${rid}').id`);R(`editTask('${id}')`);h.els['#et']={value:'Изменённая задача'};h.els['#ed']={value:R('add(today(),5)')};h.els['#ef']={value:'video'};h.els['#eh']={value:'Моя заметка'};h.els['#ev']={value:''};h.els['#ex']={value:''};R('saveTE()');const t=JSON.parse(R(`JSON.stringify(P().tasks.find(t=>t.id==='${id}'))`));T('редактирование задачи сохраняет название, дату, заметку',t.title==='Изменённая задача'&&t.hint==='Моя заметка'&&t.date===R('add(today(),5)'),'')});
 // своя задача
 safe('своя задача',()=>{R(`te={id:'',rid:'${rid}',title:'',date:today(),type:'post',pl:['ВК'],ph:'warm',hint:'',done:false,link:'',m:null,isNew:true}`);h.els['#et']={value:'Моя своя задача'};h.els['#ed']={value:R('today()')};h.els['#ef']={value:'post'};R('saveTE()');T('своя задача добавляется',R("P().tasks.some(t=>t.cu&&t.title==='Моя своя задача')"),'')});
 // удаление задачи
 safe('удаление задачи',()=>{const n=+R('P().tasks.length'),id=R(`P().tasks.find(t=>!t.done&&!t.cu).id`);R(`delTask('${id}')`);T('удаление задачи',+R('P().tasks.length')===n-1&&!R(`P().tasks.some(t=>t.id==='${id}')`),'')});
 // пересборка плана сохраняет выполненные и свои задачи
 safe('пересборка плана',()=>{const keep=JSON.parse(R(`JSON.stringify(P().tasks.filter(t=>t.rid==='${rid}'&&(t.done||t.cu)).map(t=>t.id))`));R(`regen(P(),P().releases.find(r=>r.id==='${rid}'));save()`);const ids=new Set(JSON.parse(R(`JSON.stringify(P().tasks.map(t=>t.id))`)));const dup=JSON.parse(R(`JSON.stringify(P().tasks.filter(t=>!t.done&&t.rid==='${rid}').map(t=>t.title+'|'+t.date))`));T('пересборка плана сохраняет выполненные и свои задачи',keep.every(i=>ids.has(i)),keep.length+' шт.');T('после пересборки нет дублей',new Set(dup).size===dup.length,'')});
 // перенос просроченных
 safe('перенос просроченных',()=>{h.setDay(25);R('render()');const cnt=()=>JSON.parse(R(`JSON.stringify((()=>{const c={};P().tasks.filter(x=>!x.done&&x.date>=today()).forEach(x=>c[x.date]=(c[x.date]||0)+1);return c})())`));const b0=cnt(),od=+R('P().tasks.filter(x=>!x.done&&x.date<today()).length');R('shiftOd()');const a0=cnt(),cap=+R('CAPN()');const lt=/Не влезло до релиза/.test(String(R('mod')))?(String(R('mod')).match(/<li>/g)||[]).length:0,t0=R('today()');const full=d=>R(`(()=>{const R=P().releases.map(r=>r.date).sort().find(x=>x>'${d}');if(!R)return false;const c={};P().tasks.filter(x=>!x.done).forEach(x=>c[x.date]=(c[x.date]||0)+1);for(let x='${d}';x<R;x=add(x,1))if((c[x]||0)<CAPN())return false;return true})()`);const over=Object.entries(a0).filter(([d,n])=>n>(b0[d]||0)&&n>cap&&!(d===t0&&n-(b0[d]||0)<=lt+cap)&&!full(d));T('перенос просроченных кладёт задачи только в свободные дни (что не влезло до релиза — на сегодня, со списком)',+R('P().tasks.filter(x=>!x.done&&x.date<today()).length')===0&&!over.length,'перенесено '+od+', лимит '+cap+(over.length?', перегружены '+over.map(x=>x.join(':')).join(' '):''))});
 // удаление релиза
 safe('удаление релиза',()=>{const r2=R('P().releases[1].id');R(`delGo('${r2}')`);T('удаление релиза убирает его задачи и не трогает другой',!R(`P().tasks.some(t=>t.rid==='${r2}')`)&&R(`P().tasks.some(t=>t.rid==='${rid}')`),'')});
 T('опыт не меняется от правок',+R('P().tasks.filter(t=>t.done).length')>=done0,'')}
// несколько артистов в одном аккаунте
{const h=boot(file);newUser(h,'Первый');const R=h.R;mkRel(h,'Трек А',40);
 safe('второй артист',()=>{R(`S.p.push({id:'b',name:'Второй',genre:'Рок',xp:0,vn:20,tasks:[],releases:[],stats:[],src:'Яндекс Музыка',pnag:1});S.cur='b';render()`);mkRel(h,'Трек Б',30);
  const a=JSON.parse(R(`JSON.stringify(S.p.map(p=>[p.name,p.releases.map(r=>r.name),new Set(p.tasks.map(t=>t.rid)).size]))`));
  T('у каждого артиста свои релизы и задачи',a[0][1].join()==='Трек А'&&a[1][1].join()==='Трек Б'&&a[0][2]===1&&a[1][2]===1,JSON.stringify(a));
  R(`S.cur='a';render()`);T('переключение артиста показывает его данные',R('P().name')==='Первый','')});}
// два аккаунта на одном устройстве
{const h=boot(file);const R=h.R;
 safe('два аккаунта',()=>{R(`AU.acc['a@t.ru']={pv:['email']};AU.acc['b@t.ru']={pv:['email']};AU.cur='a@t.ru';S={p:[{id:'a1',name:'Артист А',xp:500,vn:99,tasks:[],releases:[],stats:[]}],cur:'a1'};save()`);
  R(`auOut()`);R(`auIn('b@t.ru')`);const b=R('JSON.stringify(S.p.map(p=>p.name))');
  R(`S={p:[{id:'b1',name:'Артист Б',xp:0,vn:20,tasks:[],releases:[],stats:[]}],cur:'b1'};save();auOut();auIn('a@t.ru')`);const a=R('JSON.stringify(S.p.map(p=>[p.name,p.xp]))');
  T('аккаунты на одном устройстве не видят данные друг друга',!/Артист А/.test(b)&&/Артист А/.test(a)&&!/Артист Б/.test(a),'Б видел '+b+', А видит '+a)});}
// Бриф стратегии на ответах живого артиста (13.10.2026, мелодичный рэп): нет трёх «100%», ответы «иногда» и «вайб» учитываются, сообщение о равных называет всех
safe('бриф: архетипы',()=>{const h=boot(file);newUser(h,'Бриф');h.R('render()');const d={trt:['творческий','спокойный','романтичный','загадочный'],val:['свободу','искренность','дружбу'],fear:'быть непонятым',emo:['мурашки','мысли','вдохновение'],hum:'иногда',swr:'иногда',lyr:'музыка',idea:'о вайбе',str:'атмосфера музыки',wk:'редко выкладываю музыку',opn:'всё открыто'},J=JSON.stringify(d);
 const sc=JSON.parse(h.R('JSON.stringify(scoreA('+J+'))')),top=sc.filter(x=>x[1]===100).length;T('бриф: архетипы различаются, нет нескольких «100%» из-за ничьей',top===1,JSON.stringify(sc.slice(0,4)));
 T('бриф: «вайб» и «иногда» в ответах учитываются',sc.find(x=>x[0]==='mage')[1]===100&&sc.find(x=>x[0]==='jester')[1]>0,JSON.stringify(sc.slice(0,3)));
 const d2={trt:['творческий','загадочный','дружелюбный'],opn:'немного личного'};h.R('sb={s:"arch",d:'+JSON.stringify(d2)+',pk:[]};tab="more";sub="pos";render()');const t=h.R("document.getElementById('app').innerHTML").replace(/<[^>]+>/g,' ');
 T('бриф: при равенстве трёх архетипов сообщение называет всех трёх',/Творец, Маг и Славный малый почти равны|Творец, Славный малый и Маг почти равны|Маг, Творец и Славный малый почти равны|Маг, Славный малый и Творец почти равны|Славный малый, Творец и Маг почти равны|Славный малый, Маг и Творец почти равны/.test(t),(t.match(/🤔[^.]*\./)||[''])[0])});
console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
