// v394: блок замеров — компактная карточка + окно msSheet394 (тест читает оба).
// v207: ручные замеры (3-й и 7-й день) и советы по динамике — все сценарии. node ms207.js tmm.html
const {boot,newUser,rng}=require('./harness');
const F=process.argv[2]||'tmm.html';
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++}else{bad++;console.log('BUG',m)}};
function fresh(){const h=boot(F);newUser(h);try{h.R('render=()=>{}')}catch(e){};return h}
function put(h,tasks,stats,rels){h.R(`(()=>{const p=P();p.tasks=${JSON.stringify(tasks)}.map(([id,type,ago,link,x])=>Object.assign({id,title:'Задача '+id,type,done:true,date:add(today(),-ago),dd:add(today(),-ago),link},x||{}));
 p.stats=${JSON.stringify(stats||[])}.map(([ago,v])=>({d:add(today(),-ago),v,src:p.src}));p.releases=${JSON.stringify(rels||[])}.map(([ago,n],i)=>({id:'r'+i,name:n,date:add(today(),-ago)}))})()`)}
const tips=h=>JSON.parse(h.R('JSON.stringify(stTips(P()))'));
const tx=h=>tips(h).map(x=>x.txt).join('\n');
const pend=h=>JSON.parse(h.R('JSON.stringify(stPend(P()).map(t=>t.id))'));
const TT='https://www.tiktok.com/@a/video/',VK='https://vk.com/wall-1_',TG='https://t.me/ch/';
{const h=fresh();put(h,[['a','video',0,TT+1],['b','video',2,TT+2],['c','video',3,TT+3],['d','post',5,VK+4],['e','video',6,TT+5],['f','video',50,TT+6],
 ['g','prep',4,TT+7],['h','video',4,TT+8,{m:{v:5}}],['i','video',4,TT+9,{mskip:1}],
 ['j','post',4,TG+1,{ps:{[TG+1]:{pl:'tg',h1:{v:1},d1:null,d3:null,d7:null,er:null,w:0}}}],
 ['k','post',4,TG+2,{ps:{[TG+2]:{pl:'tg',h1:null,d1:null,d3:null,d7:null,er:'Пост не найден',w:0}}}],
 ['l','video',4,'https://youtu.be/abcdefghijk',{ps:{'https://youtu.be/abcdefghijk':{pl:'yt',h1:null,d1:null,d3:null,d7:null,er:null,w:1}}}]]);
 const P1=pend(h);T(JSON.stringify(P1.sort())===JSON.stringify(['c','d','e','k','l']),'окно ручного ввода: '+P1);
 const nag=h.R('msNag(P())');T(/Пора внести просмотры/.test(nag)&&/У 4 публикаций прошло 3 дня/.test(nag),'карточка на главной считает только 3–5 дней: '+nag.replace(/<[^>]+>/g,' ').slice(0,120));
 T(h.R('home(P())').includes('Пора внести просмотры'),'карточка видна на главной');
 const card=h.R('msCard(P())')+(typeof h.R('typeof msSheet394')==='string'&&h.R('typeof msSheet394')==='function'?(h.R('msSheet394()'),h.R('mod')):'');T(/на 3-й день после публикации/.test(card)&&/Не получилось/.test(card)&&/по желанию/.test(card),'блок в «Статистике»');
 T(/Аналитика/.test(card)&&/Счётчик 👁 под записью/.test(card),'подсказка, где смотреть цифру');
 T(/поздний замер/.test(h.R('psRecent(P())'))&&!/поздний замер/.test(h.R('msCard(P())')),'для 6-го дня — ввод внизу, с предупреждением');
 T(!/undefined|NaN/.test(card+nag),'нет undefined/NaN');
 h.R(`$('#mv_c').value='1200';$('#ml_c').value='';$('#mc_c').value='7'`);const x0=+h.R('P().xp');h.R("stSave('c')");
 const mc=JSON.parse(h.R("JSON.stringify(P().tasks.find(t=>t.id==='c').m)"));T(mc.v===1200&&mc.c===7&&mc.l===undefined&&mc.ag===3&&!mc.late&&mc.mt===h.R('today()'),'замер на 3-й день: '+JSON.stringify(mc));
 T(+h.R('P().xp')===x0+5,'+5 опыта');
 h.R(`$('#mv_e').value='300'`);h.R("stSave('e')");T(h.R("P().tasks.find(t=>t.id==='e').m.late")===1,'6-й день — поздний замер');
 T(JSON.parse(h.R('JSON.stringify(stFmt(P()).map(x=>x.n))')).reduce((a,b)=>a+b,0)===2,'поздний замер не входит в сравнение форматов');
 h.R(`$('#mv_d').value='abc'`);h.R("stSave('d')");T(h.al.some(a=>/число просмотров|напиши число/.test(a))&&!h.R("P().tasks.find(t=>t.id==='d').m"),'не число — подсказка');
 h.R(`$('#mv_d').value='50';$('#ml_d').value='-3'`);h.R("stSave('d')");T(h.al.some(a=>/Лайки/.test(a)),'отрицательные лайки — подсказка');
 h.R("stSkip('k')");T(!pend(h).includes('k'),'«Не получилось» убирает из списка');
 const v=h.R("msView(P().tasks.find(t=>t.id==='k'))");T(/Внести цифру/.test(v)||v==='', 'в окне задачи можно вернуть');
 h.R("P().tasks.find(t=>t.id==='i').ps=undefined");T(/Внести цифру/.test(h.R("msView(P().tasks.find(t=>t.id==='i'))")),'пропущенная — «Внести цифру»');
 h.R("go=()=>{};stBack('i')");T(pend(h).includes('i'),'«Внести цифру» возвращает в список');
 T(/лучше внести на 3-й день/.test(h.R("msView(P().tasks.find(t=>t.id==='b'))")),'свежая публикация: объясняем про 3-й день');
 T(/на 3-й день/.test(h.R("msView(P().tasks.find(t=>t.id==='c'))")),'внесённая — цифра и день');
}
{const h=fresh();put(h,[['a','video',8,TT+1,{m:{v:100,ag:3}}],['b','video',8,TT+2,{m:{v:100,ag:8,late:1}}],['c','video',8,TT+3,{m:{v:100,auto:1}}],['d','video',5,TT+4,{m:{v:100,ag:3}}],['e','video',20,TT+5,{m:{v:100,ag:3}}]]);
 const p7=JSON.parse(h.R('JSON.stringify(stPend7(P()).map(t=>t.id))'));T(JSON.stringify(p7)==='["a"]','7-й день: '+p7);
 T(/по желанию/.test(h.R('msCard(P())')+(h.R('typeof msSheet394')==='function'?(h.R('msSheet394()'),h.R('mod')):'')),'блок 7-го дня по желанию');
 h.R(`$('#m7_a').value='180'`);h.R("stSave7('a')");T(h.R("P().tasks.find(t=>t.id==='a').m7.v")===180,'сохранили 7-й день');
 h.R("stSkip7('e')");T(h.R('stPend7(P()).length')===0,'пропуск 7-го дня');
}
{const h=fresh();put(h,[['a','post',2,TG+1]]);
 h.R(`psApply([{key:'a:a',url:'${TG}1',platform:'tg',h1:{v:10},d1:{v:50},d3:null,d7:null}])`);T(!h.R("P().tasks[0].m"),'час и сутки не подставляются');
 h.R(`psApply([{key:'a:a',url:'${TG}1',platform:'tg',h1:{v:10},d1:{v:50},d3:{v:90},d7:null}])`);T(h.R("P().tasks[0].m.v")===90&&h.R("P().tasks[0].m.auto")===1,'3-й день — основной');
 h.R(`psApply([{key:'a:a',url:'${TG}1',platform:'tg',h1:{v:10},d1:{v:50},d3:{v:90},d7:{v:150}}])`);T(h.R("P().tasks[0].m7.v")===150,'7-й день');
 h.R("P().tasks[0].m={v:77}");h.R(`psApply([{key:'a:a',url:'${TG}1',platform:'tg',h1:{v:10},d1:{v:50},d3:{v:95},d7:{v:150}}])`);T(h.R("P().tasks[0].m.v")===77,'ручная цифра главнее');
}
const V=(id,ago,v,x)=>[id,'video',ago,TT+id,Object.assign({m:{v}},x||{})];
const sc=(name,tasks,stats,rels,want,nope)=>{const h=fresh();put(h,tasks,stats,rels);let s;try{s=tx(h)}catch(e){T(0,name+': ошибка '+e.message);return}
 for(const w of want||[])T(w.test(s),name+': нет '+w+'\n'+s);for(const n of nope||[])T(!n.test(s),name+': лишнее '+n+'\n'+s);T(!/undefined|NaN|Infinity/.test(s),name+': undefined/NaN');T(tips(h).length<=7,name+': больше 7 советов')};
sc('пусто',[],[],[],[/Пока мало данных/]);
const grow=[V(1,40,100),V(2,36,120),V(3,32,90),V(7,28,110),V(4,12,300),V(5,8,280),V(6,5,350),V(8,10,320)];
sc('просмотры растут, слушатели стоят',grow,[[20,500],[10,505],[1,498]],[],[/Просмотры растут.*слушатели пока нет/,/ссылку на трек в шапку/]);
sc('просмотры и слушатели растут',grow,[[20,500],[10,520],[1,700]],[],[/🚀 Просмотры растут/],[/слушатели пока нет/]);
sc('охват падает',[V(1,40,500),V(2,36,450),V(3,32,520),V(7,28,480),V(4,12,100),V(5,8,120),V(6,5,90),V(8,10,110)],[],[],[/Охват падает/]);
sc('один удачный ролик — ещё не рост',[V(1,40,100),V(2,36,120),V(3,32,90),V(7,28,110),V(4,12,900),V(5,8,100),V(6,5,95),V(8,10,105)],[],[],[],[/Просмотры растут|Охват падает/]);
sc('мало публикаций — без выводов о тренде',[V(1,40,100),V(2,30,100),V(9,20,100),V(3,5,900),V(4,7,800),V(5,9,850)],[],[],[],[/Просмотры растут|Охват падает/]);
const lp=(id,ago,v,vf)=>[id,'video',ago,TT+id,{m:{v},vf}],vp=(id,ago,v)=>[id,'post',ago,VK+id,{m:{v}}];
sc('разные площадки — не путаем с форматом',[lp(1,30,1000,'lyr'),lp(2,25,1100,'lyr'),lp(3,20,900,'lyr'),vp(4,30,50),vp(5,25,55),vp(6,20,45)],[],[],[],[/🎯/,/🧊/]);
sc('лучший формат по 2 роликам',[lp(1,30,300,'lyr'),lp(2,25,320,'lyr'),lp(3,20,100,'dance'),lp(4,15,110,'dance'),lp(5,12,90,'dance')],[],[],[/🎯 .*пока по 2 публикациям, но уже набирает в/]);
sc('лучший и слабый формат',[lp(1,30,600,'lyr'),lp(2,25,640,'lyr'),lp(3,22,620,'lyr'),lp(4,20,200,'dance'),lp(5,15,210,'dance'),lp(6,12,190,'dance'),lp(7,30,40,'live'),lp(8,25,45,'live'),lp(9,20,35,'live')],[],[],[/🎯/,/🧊 .*live|🧊/]);
sc('слабый формат по 2 роликам — не ругаем',[lp(1,30,600,'lyr'),lp(2,25,640,'lyr'),lp(3,22,620,'lyr'),lp(4,20,600,'dance'),lp(5,15,610,'dance'),lp(7,30,40,'live'),lp(8,25,45,'live')],[],[],[],[/🧊/]);
sc('площадки — от 3 публикаций',[V(1,30,1000),V(2,25,900),vp(3,30,50),vp(4,25,60)],[],[],[],[/📱/]);
sc('площадки — вывод',[V(1,30,1000),V(2,25,900),V(3,20,950),vp(4,30,50),vp(5,25,60),vp(6,20,40)],[],[],[/📱 TikTok даёт в/]);
sc('маленькие числа слушателей',[],[[10,3],[5,4],[1,8]],[],[/цифры небольшие/],[/Аномальный|Просадка/]);
sc('аномальный рост',[],[[10,100],[5,100],[1,200]],[],[/Аномальный рост/]);
sc('спад после релиза',[],[[15,300],[10,320],[1,150]],[[12,'Снег']],[/Спад после релиза/],[/Просадка/]);
sc('просадка без релиза',[],[[15,300],[10,320],[1,150]],[],[/Просадка/]);
sc('слушателей давно не замеряли',[],[[40,100],[20,110]],[],[/не замеряли 20 дней/]);
sc('слушателей не замеряют вовсе',[V(1,30,100),V(2,25,100),V(3,20,100)],[],[],[/не замеряешь/]);
sc('ролики живут долго',[V(1,30,100,{m7:{v:250}}),V(2,25,100,{m7:{v:200}}),V(3,20,100,{m7:{v:180}})],[],[],[/живут долго/]);
sc('быстро затухают',[V(1,30,100,{m7:{v:105}}),V(2,25,100,{m7:{v:110}}),V(3,20,100,{m7:{v:100}})],[],[],[/в первые 3 дня/]);
sc('эксперимент удался',[V(1,30,100),V(2,25,110),V(3,20,90),V(4,10,300,{exp:1,title:'Эксперимент'})],[],[],[/в 3 раза больше твоих обычных/]);
sc('эксперимент на другой площадке',[V(1,30,1000),V(2,25,1100),V(3,20,900),vp(5,30,50),vp(6,20,50),['x','post',10,VK+9,{m:{v:52},exp:1}]],[],[],[],[/меньше твоих обычных/]);
sc('поздние замеры не дают выводов',[V(1,40,100,{m:{v:100,late:1}}),V(2,36,100,{m:{v:100,late:1}}),V(3,32,100,{m:{v:100,late:1}}),V(4,12,900,{m:{v:900,late:1}}),V(5,8,900,{m:{v:900,late:1}}),V(6,5,900,{m:{v:900,late:1}}),V(7,28,100,{m:{v:100,late:1}}),V(8,10,900,{m:{v:900,late:1}})],[],[],[],[/Просмотры растут|🎯|📱/]);
sc('не внесено 3+',[['a','video',4,TT+1],['b','video',5,TT+2],['c','video',6,TT+3]],[],[],[/У 3 публикаций не внесены просмотры/]);
{const r=rng(207);let e=0;for(let i=0;i<400;i++){const h=i%20?null:fresh();const H=h||fresh();const n=Math.floor(r()*14),ts=[];
 for(let k=0;k<n;k++){const pl=[TT,VK,TG,'https://instagram.com/reel/','https://ok.ru/video/'][Math.floor(r()*5)],ag=Math.floor(r()*50);const x={};const q=r();if(q<0.6)x.m={v:Math.floor(r()*r()*5000),ag:3};else if(q<0.7)x.m={v:0};else if(q<0.8)x.m={v:Math.floor(r()*900),late:1};if(x.m&&r()<0.4)x.m7={v:x.m.v+Math.floor(r()*900)};if(r()<0.1)x.exp=1;if(r()<0.3)x.vf=['lyr','dance','live','hookt'][Math.floor(r()*4)];ts.push([String(k),['video','post','poll','inter'][Math.floor(r()*4)],ag,pl+k,x])}
 const st=[];const ns=Math.floor(r()*6);for(let k=0;k<ns;k++)st.push([Math.floor(r()*60),Math.floor(r()*r()*2000)]);const rl=r()<0.4?[[Math.floor(r()*40),'Р']]:[];
 put(H,ts,st,rl);try{const s=tx(H)+H.R('msCard(P())')+H.R('msNag(P())');if(/undefined|NaN|Infinity/.test(s)){e++;if(e<3)console.log(s.slice(0,400))}}catch(er){e++;if(e<3)console.log(er.message)}}
 T(e===0,'400 случайных профилей: ошибок '+e)}
console.log(bad?'BUG':'OK',`${ok} проверок, ошибок ${bad}`);process.exit(bad?1:0);
