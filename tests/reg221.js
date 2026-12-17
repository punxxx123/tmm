// Регрессия v221: проверки из stage.js, ob203.js, ms207.js, strategy.js, ux_reach.js, которые смотрят на главную и визуал.
// node reg221.js tmm.html — сравнить со старой версией: должны совпасть.
const {boot,newUser,mkRel,doToday}=require('./harness');
const file=process.argv[2];const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
const safe=(n,f)=>{try{f()}catch(e){T(n,false,'исключение: '+e.message)}};
const H=h=>h.R("document.getElementById('app').innerHTML");
const fresh=()=>{const h=boot(file);newUser(h,'Р');h.R('render()');return h};
safe('stage: ступень на главной',()=>{const h=fresh();h.R(`tab='home';ob=0;render()`);T('без ступени — «С какой точки ты стартуешь?»',/С какой точки ты стартуешь/.test(H(h)));
 h.R(`P().stg=1;P().stgTs=add(today(),-61);P().stgSnz=null;P().role='voc';tab='home';sub=null;mod='';render()`);T('через 2 месяца — «Как дела с аудиторией?»',/Как дела с аудиторией/.test(H(h)));
 h.R('stgLater()');T('«Позже» прячет',!/Как дела с аудиторией/.test(H(h)))});
safe('stage: концерты',()=>{const h=fresh();h.R(`P().stg=2;P().stgTs=today();P().role='voc';P().releases.push({id:'c1',name:'Трек',date:add(today(),-20),type:'Сингл',vp:['ВК','TikTok']});tab='home';ob=0;render()`);T('ступень 2: «Живое выступление» на главной',/Живое выступление/.test(H(h)));
 h.R("nbK='live';render()");h.R('liveAdd()');const n=+h.R(`P().tasks.filter(t=>/^Концерт:/.test(t.title)).length`);T('«В задачи» — 3 задачи, карточка скрыта',n===3&&!/Живое выступление/.test(H(h)),String(n))});
safe('ob203: соцсети со 2-го дня, «Дособери»',()=>{const h=boot(file);h.R(`AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S={p:[],cur:null,goal:2};ob=0;render()`);h.els['#pn']={value:'Лиса'};h.els['#pg']={value:'Инди-поп'};h.R('obRoleSet(0)');h.R('newP()');h.R(`stgA('rel',1);stgA('subs',1);stgA('wait',1);stgSave(1)`);
 h.R('render()');h.R(`obMeA('face',0);obMeA('opn',1);obMeA('trt',0);obMeA('trt',4);obMeNext();obModel('classic')`);h.R('render()');h.R(`flow.name='Первый снег';flow.date=add(today(),35);flow.type='Сингл';if(!flow.vp.length)flow.vp=['ВК','TikTok']`);h.R('obRelNext()');
 h.R("tab='home';relV=null;render()");let t=H(h);T('первый день: нет «Соцсети оформлены?» и установки',!/Соцсети оформлены\?/.test(t)&&!/Добавь ТММ на экран/.test(t));T('на главной превью «Похоже, ты — »',/Похоже, ты — /.test(t));
 h.setDay(1);h.R('render()');T('со второго дня «Соцсети оформлены?»',/Соцсети оформлены\?/.test(H(h)));
 h.R("P().pos.pvX=1;render()");T('после скрытия превью — «Дособери стратегию»',/Дособери стратегию/.test(H(h))&&!/Похоже, ты — /.test(H(h)));T('без undefined/NaN',!/undefined|NaN/.test(H(h).replace(/<[^>]+>/g,' ')))});
safe('ms207: карточка просмотров',()=>{const h=boot(file);newUser(h);h.R(`(()=>{const p=P();p.tasks=[['c','video',3],['d','post',5],['e','video',4]].map(([id,type,ago])=>({id,title:'З'+id,type,done:true,date:add(today(),-ago),dd:add(today(),-ago),link:'https://www.tiktok.com/@a/video/'+id}))})()`);
 T('home() содержит «Пора внести просмотры»',h.R('home(P())').includes('Пора внести просмотры'));T('home() без undefined/NaN',!/undefined|NaN/.test(h.R('home(P())')))});
safe('ux_reach: копия данных',()=>{const h=fresh();mkRel(h,'К',40);h.R(`P().tasks.slice(0,12).forEach(t=>{t.done=true;t.dd=today()});S.cloudOn=false;S.bkTs=null;S.bkSnz=null;tab='home';render()`);T('«Сохрани копию данных» на главной',/Сохрани копию данных/.test(H(h)));
 h.R('S.bkTs=today();render()');T('после копии прячется',!/Сохрани копию данных/.test(H(h)))});
safe('strategy: визуал под жанр',()=>{const h=fresh();const G=JSON.parse(h.R('JSON.stringify(GEN)')).concat(['мелодичный рэп','инди-поп','лоу-фай','джаз','','эстрада','шансон']);const bad=[];
 for(const g of G){const old=h.R(`DVIS[gFam(${JSON.stringify(g)})]||''`),nw=h.R(`typeof dVis==='function'?dVis(${JSON.stringify(g)}):(DVIS[gFam(${JSON.stringify(g)})]||'')`);if(!!old!==!!nw||/бархат|шёлк|макияж|эзотерик|undefined/.test(nw))bad.push(g)}
 T('«База под жанр» есть ровно у тех жанров, что и раньше, без чужих деталей',!bad.length,bad.join(', '));
 const run=(g,d)=>{const J=JSON.stringify(d);h.R(`P().genre=${JSON.stringify(g)};sb={s:'arch',d:${J},pk:aPick(${J})};if(!sb.pk.length)sb.pk=['creator'];sbDone()`);return Object.fromEntries(JSON.parse(h.R('JSON.stringify(decData(P()))')))};
 const lo=run('Лоу-фай',{trt:['загадочный','спокойный'],opn:'только музыку',face:'нет',wk:'перфекционизм',fear:'застрять'}),fo=run('Фолк',{trt:['честный','мечтательный'],opn:'немного личного',face:'нет',fear:'выходить в сеть'});
 const lv=(lo['Визуал']||[]).join(' '),fv=(fo['Визуал']||[]).join(' ');console.log('INFO лоу-фай визуал: '+(lo['Визуал']||[''])[0]);console.log('INFO фолк визуал:   '+(fo['Визуал']||[''])[0]);
 T('расшифровка: «База под жанр» у лоу-фая и фолка разная',/База под жанр/.test(lv)&&/База под жанр/.test(fv)&&(lo['Визуал']||[''])[0]!==(fo['Визуал']||[''])[0]);
 T('живой артист 13.10 (мелодичный рэп): визуал «ночной город» как раньше',/ночной город/.test(Object.values(run('мелодичный рэп',{trt:['творческий']})).flat().join(' ')))});
console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
