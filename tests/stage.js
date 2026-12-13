// v184: ступени артиста, роли (вокал / инструмент / электроника), проверка хуков, обязательная анкета.
// v203/v204: роль спрашивается на шаге «Знакомимся», «Где ты сейчас» — 3 вопроса, дальше «Немного о тебе», последним — «Твой трек».
// Запуск: node stage.js tmm.html — все строки OK.
const {boot,newUser,mkRel}=require('./harness');
const file=process.argv[2]||'tmm.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
const safe=(n,f)=>{try{f()}catch(e){T(n,false,'исключение: '+e.message)}};
const fresh=()=>{const h=boot(file);newUser(h,'Ступень');h.R('render()');return h};
const plan=(h,o)=>JSON.parse(h.R(`JSON.stringify(mkTasks(Object.assign({name:'X',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,rid:'r',vp:['ВК','TikTok','Telegram','Instagram'],rd:{}},${JSON.stringify(o)})))`));
safe('ступень по ответам',()=>{const h=fresh();const c=(s,w)=>+h.R(`stgCalc({subs:STQ[2][2][${s}],wait:STQ[3][2][${w}]})`);
 T('ступень: <100 подписчиков → 0; 100–1000 и никто не ждёт → 0; 1000–10 000 и ждут → 2; 10 000+ → 2; иначе 1',c(0,2)===0&&c(1,0)===0&&c(1,1)===1&&c(2,0)===1&&c(2,1)===2&&c(3,0)===2,'');
 T('ступень без ответов не считается',h.R(`stgCalc({})`)===null,'')});
safe('план ступени 0',()=>{const h=fresh();const L=plan(h,{stg:0}),L1=plan(h,{stg:1});const bad=L.filter(t=>t.type==='story'||t.type==='poll'||t.type==='inter'||t.vf==='teaser'||t.vf==='circle'||/^(Пресейв:|Анонс:|Тизер|Объяви дату|Анимированная обложка)/.test(t.title));
 T('ступень 0: нет тизеров, анонсов, пресейв-призывов, сторис, опросов и кружков',!bad.length,bad.map(t=>t.title).slice(0,4).join('; '));
 T('ступень 0: никаких публикаций в Telegram (там 0 подписчиков)',!L.some(t=>(t.pl||[]).includes('Telegram')),'');
 T('ступень 0: остаются сниппеты, тест хука, релизный пост ВК, отгрузка, пресейв как ссылка',['Сниппет','Тест хука','Релизная ночь','Отгрузка дистрибьютору','Создай пресейв'].every(k=>L.some(t=>t.title.startsWith(k))),'');
 T('ступень 1: план как раньше (тизер, пресейв-призывы, сторис есть)',L1.some(t=>t.vf==='teaser')&&L1.some(t=>/^Пресейв:/.test(t.title))&&L1.some(t=>t.type==='story'),'задач '+L1.length+' против '+L.length);
 T('у всех задач ступени 0 есть id и релиз',L.every(t=>t.id&&t.rid==='r'),'')});
safe('проверка хуков',()=>{const h=fresh();for(const role of ['voc','ins','el']){const L=plan(h,{role});T(role+': «Проверка трека на хуки» в плане нет (v233: трек приходит готовым)',!L.some(t=>t.title==='Проверка трека на хуки'),'')}});
safe('роли',()=>{const h=fresh();for(const role of ['ins','el']){const L=plan(h,{role}),txt=L.map(t=>t.title+' '+(t.hint||'')).join('\n');
 T(role+': нет лирик-видео, СМС-видео и задач про строчки текста',!L.some(t=>t.vf==='lyric'||t.vf==='sms'||/^(Угадай строчку|Строчка из песни|Какая строчка)/.test(t.title)),'');
 T(role+': нет «поёшь», «подпеваешь», «припев с вокалом»',!/поёшь под|подпеваешь|припев с вокалом|записываешь вокал/.test(txt),(txt.match(/.{20}(поёшь под|подпеваешь|припев с вокалом|записываешь вокал).{10}/)||[''])[0]);
 T(role+': есть свой видеоформат ('+(role==='ins'?'игра в кадре':'дроп вживую')+')',L.some(t=>t.title===(role==='ins'?'Игра в кадре: главная тема трека':'Лайв: дроп вживую')&&t.pl.length),'');
 }
 const V=plan(h,{role:'voc'});T('вокал: лирик-видео и СМС-видео на месте',V.some(t=>t.vf==='lyric')&&V.some(t=>t.vf==='sms'),'')});
safe('экран ступени в знакомстве',()=>{const h=boot(file);h.R(`AU.cur='n@t.ru';AU.acc['n@t.ru']={pv:['email']};S={p:[],cur:null};ob=1;render()`);h.els['#pn']={value:'Нуль'};h.els['#pg']={value:'поп'};h.R('obRoleSet(1)');h.R('newP()');
 let html=h.R(`document.getElementById('app').innerHTML`);T('после «Знакомимся» — экран «Где ты сейчас» с манифестом системы роста',+h.R('ob')===3&&/Где ты сейчас/.test(html)&&/система роста/.test(html)&&/не покупается/.test(html),'');
 h.R('stgSave(1)');html=h.R(`document.getElementById('app').innerHTML`);T('без ответов дальше не пускает и подсвечивает 3 вопроса (роль уже ответили на шаге 1)',(html.match(/class="qb qm"/g)||[]).length===3&&h.R('P().stg')==null,'');
 h.R(`stgA('rel',0);stgA('subs',0);stgA('wait',0)`);html=h.R(`document.getElementById('app').innerHTML`);T('ответы показывают ступень и путь роста',/Ступень 0: «Старт с нуля»/.test(html)&&/ты здесь/.test(html),'');
 h.R('stgSave(1)');T('после ответов — ступень и роль сохранены, дальше «Немного о тебе»',h.R('P().stg')===0&&h.R('P().role')==='ins'&&/Немного о тебе/.test(h.R(`document.getElementById('app').innerHTML`)),'');
 h.R(`flow={name:'Ноль',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['ВК','TikTok','Telegram'],rd:{}};mkRel()`);T('релиз на ступени 0: заметка «Старт с нуля», нет тизеров и Telegram',/Старт с нуля/.test(h.R('P().releases[0].note'))&&!h.R(`P().tasks.some(t=>t.vf==='teaser'||(t.pl||[]).includes('Telegram'))`),'')});
safe('старый профиль и смена ступени',()=>{const h=fresh();h.R(`tab='home';ob=0;render()`);T('у артиста без ступени на главной — карточка «С какой точки ты стартуешь?»',/С какой точки ты стартуешь/.test(h.R(`document.getElementById('app').innerHTML`)),'');
 h.R(`tab='more';sub=null;pgr='art';render();pgr=null`);T('в Профиле («Мой артист») — карточка «Ступень артиста не определена»',/Ступень артиста не определена/.test(h.R(`document.getElementById('app').innerHTML`)),'');
 h.R(`P().stg=0;P().role='voc';P().stgTs=today();P().lq={role:STQ[0][2][0],rel:STQ[1][2][0],subs:STQ[2][2][0],wait:STQ[3][2][0]}`);mkRel(h,'Будущий',40,['ВК','TikTok']);const n0=+h.R(`P().tasks.filter(t=>t.vf==='teaser').length`);
 h.R(`tab='more';sub='stg';stq=null;render();stgA('subs',2);stgA('wait',2);stgSave(0)`);T('ступень выросла — предлагает пересобрать будущие релизы',h.R('P().stg')===2&&/Пересобрать/.test(h.R('mod')),'');h.R('stgRegen()');
 T('после пересборки в плане появились тизеры',n0===0&&+h.R(`P().tasks.filter(t=>t.vf==='teaser').length`)>0,'');
 h.R(`P().stg=1;P().stgTs=add(today(),-61);P().stgSnz=null;tab='home';sub=null;mod='';render()`);T('через 2 месяца на ступени — «Как дела с аудиторией?»',/Как дела с аудиторией/.test(h.R(`document.getElementById('app').innerHTML`)),'');
 h.R('stgLater()');T('«Позже» прячет напоминание',!/Как дела с аудиторией/.test(h.R(`document.getElementById('app').innerHTML`)),'');
 h.R(`tab='more';sub=null;pgr='art';render();pgr=null`);T('в Профиле («Мой артист») — «Система роста» с путём ступеней',/Система роста/.test(h.R(`document.getElementById('app').innerHTML`))&&/Своя аудитория/.test(h.R(`document.getElementById('app').innerHTML`)),'')});
safe('анкета',()=>{const h=fresh();h.R(`tab='more';sub='pos';render();sbStart()`);let html=h.R(`document.getElementById('app').innerHTML`);
 T('анкета: вопросы пронумерованы, у «Чего хочешь добиться за год?» пометка «(до 2)»',/class="qn">1</.test(html)&&/Чего хочешь добиться за год\? \(до 2\)/.test(html),'');
 h.R('sbN(2)');html=h.R(`document.getElementById('app').innerHTML`);T('без ответов дальше не пускает, неотвеченные подсвечены',+h.R('sb.s')===1&&(html.match(/class="qb qm"/g)||[]).length>=5&&/неотвеченные подсвечены/.test(html),'');
 h.R(`sbT('goal','концерты',2)`);T('ответ снимает подсветку с вопроса',!h.R('sb.miss').includes('goal'),'');
 h.R(`BQ[0][1].forEach(q=>sb.d[q[0]]=q[2]==='t'?'Земфира, фильмы Балабанова, ночной город':q[2]==='m'?[q[3][0]]:q[3][0]);sbN(2)`);T('все ответы — пускает дальше',+h.R('sb.s')===2,'');
 T('«умный» убран из характеров, есть «любознательный»',!h.R(`JSON.stringify(BQ)`).includes("'умный'")&&!/"умный"/.test(h.R(`JSON.stringify(BQ)`))&&/любознательный/.test(h.R(`JSON.stringify(BQ)`)),'');
 T('старый ответ «умный» по-прежнему считается (Мудрец)',JSON.parse(h.R(`JSON.stringify(scoreA({trt:['умный']}))`))[0][0]==='sage','');
 T('вопрос «Сколько треков вышло» переехал из анкеты на экран ступени',!/Сколько твоих треков уже вышло/.test(h.R(`JSON.stringify(BQ)`))&&/Сколько твоих треков уже вышло/.test(h.R(`JSON.stringify(STQ)`)),'');
 h.R(`P().role='ins';sbStart();sb.s=1;render()`);html=h.R(`document.getElementById('app').innerHTML`);T('инструменталисту не задаём «музыка или текст» и «мат в текстах»',!/Что для тебя важнее/.test(html)&&!/Мат в текстах/.test(html),'')});
safe('чёлка',()=>{const h=fresh();const html=require('fs').readFileSync(file,'utf8');T('полоса под статус-баром есть и красится в цвет фона',/<div id="sab"/.test(html)&&/--sabc/.test(html)&&/document\.body\.style\.background=c/.test(html),'')});
console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
// v186: разбор ночного отчёта 20.10
{const out2=[];const T2=(n,ok,i)=>out2.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));const S2=(n,f)=>{try{f()}catch(e){T2(n,false,'исключение: '+e.message)}};
S2('жанр обязателен',()=>{const h=boot(file);h.R(`AU.cur='n@t.ru';AU.acc['n@t.ru']={pv:['email']};S={p:[],cur:null};ob=1;render()`);h.els['#pn']={value:'Безжанра'};h.els['#pg']={value:''};h.R('obRoleSet(0)');h.R('newP()');T2('без жанра артист не создаётся',+h.R('S.p.length')===0&&h.al.some(x=>/Выбери жанр/.test(x)),'');h.els['#pg']={value:'рок'};h.R('newP()');T2('с жанром создаётся',+h.R('S.p.length')===1&&h.R('P().genre')==='рок','')});
S2('правки при пересборке',()=>{const h=fresh();mkRel(h,'Правки',40,['ВК','TikTok']);const id=h.R(`P().tasks.find(t=>!t.done&&!t.cu&&t.type==='video').id`);h.R(`editTask('${id}')`);h.els['#et']={value:'Мой ролик про трек'};h.els['#ed']={value:h.R('add(today(),12)')};h.els['#ef']={value:'video'};h.els['#eh']={value:'Моя подсказка'};h.els['#ev']={value:''};h.els['#ex']={value:''};h.R('saveTE()');
 T2('изменённая задача плана помечается как правка',h.R(`P().tasks.find(t=>t.id==='${id}').ed`)===1,'');const rid=h.R('P().releases[0].id');h.R(`rg={id:'${rid}',rh:'x',lv:'p',pitch:true,vp:['ВК','TikTok']};regGo('${rid}')`);
 const t=JSON.parse(h.R(`JSON.stringify(P().tasks.find(t=>t.id==='${id}')||null)`));T2('смена темпа сохраняет изменённую задачу',t&&t.title==='Мой ролик про трек'&&t.hint==='Моя подсказка','');
 const ttl=JSON.parse(h.R(`JSON.stringify(P().tasks.filter(t=>!t.done&&t.rid==='${rid}').map(t=>t.title+'|'+t.date))`));T2('после пересборки нет дублей',new Set(ttl).size===ttl.length,'')});
S2('лучший релиз года',()=>{const h=fresh();h.R(`P().releases.push({id:'b1',name:'Хит года',date:add(today(),-60),type:'Сингл'},{id:'b2',name:'Второй',date:add(today(),-120),type:'Сингл'});P().tasks.push({id:'v1',rid:'b1',title:'Сниппет',date:add(today(),-61),type:'video',done:true,m:{v:12000}},{id:'v2',rid:'b2',title:'Сниппет',date:add(today(),-121),type:'video',done:true,m:{v:3000}});tab='stat';render()`);const html=h.R(`document.getElementById('app').innerHTML`);
 T2('Статистика: «Лучший релиз года» с просмотрами и вторым местом',/Лучший релиз года/.test(html)&&/«Хит года»/.test(html)&&/12K|12[.,]0K|12 000/.test(html)&&/«Второй»/.test(html),'');
 const h2=fresh();h2.R(`tab='stat';render()`);T2('без релизов за год блока нет',!/Лучший релиз года/.test(h2.R(`document.getElementById('app').innerHTML`)),'')});
S2('концерты',()=>{const h=fresh();h.R(`P().stg=2;P().stgTs=today();P().role='voc';P().releases.push({id:'c1',name:'Трек',date:add(today(),-20),type:'Сингл',vp:['ВК','TikTok']});tab='home';ob=0;render()`);T2('ступень 2: карточка «Живое выступление» на главной',/Живое выступление/.test(h.R(`document.getElementById('app').innerHTML`)),'');
 h.R('liveAdd()');const L=JSON.parse(h.R(`JSON.stringify(P().tasks.filter(t=>/^Концерт:/.test(t.title)))`));T2('«В задачи» — 3 задачи (площадка, афиша, ролик), карточка скрыта',L.length===3&&L.every(t=>t.cu&&t.id&&t.rid==='c1')&&!/Живое выступление/.test(h.R(`document.getElementById('app').innerHTML`)),L.map(t=>t.title).join('; '));
 const h2=fresh();h2.R(`P().stg=1;P().stgTs=today();P().role='voc';P().releases.push({id:'c1',name:'Трек',date:add(today(),-20),type:'Сингл'});tab='home';ob=0;render()`);T2('ступень 1 без цели «концерты»: карточки нет',!/Живое выступление/.test(h2.R(`document.getElementById('app').innerHTML`)),'');
 h2.R(`P().role='ins';render()`);T2('инструменталист: карточка есть',/Живое выступление/.test(h2.R(`document.getElementById('app').innerHTML`)),'');h2.R('liveLater()');T2('«Позже» прячет на квартал',!/Живое выступление/.test(h2.R(`document.getElementById('app').innerHTML`)),'')});
S2('тексты',()=>{const h=fresh();const js=require('fs').readFileSync(file,'utf8');T2('СМС-видео без «один ролик из десяти»',!/один ролик из десяти/.test(js),'');
 const D=(g,d,arch)=>{h.R(`P().genre=${JSON.stringify(g)};P().brief=${JSON.stringify(d)};P().pos={arch:${JSON.stringify(arch)},face:1,opn:1,plat:['ВК']}`);return Object.fromEntries(JSON.parse(h.R('JSON.stringify(decData(P()))')))};
 const a=D('шансон',{trt:['заботливый','честный'],insp:'Шуфутинский'},['caregiver','mage']),b=D('рок',{trt:['бунтарский'],insp:'Король и Шут'},['rebel','seeker']);
 T2('Заботливый + Маг: нет «Кто понял — тот понял» и загадок',!/Кто понял|Загадка в сторис/.test((a['Что снимать']||[]).join(' ')),(a['Что снимать']||[]).join(' | ').slice(0,120));
 T2('Бунтарь + Искатель: нет «Новый опыт недели»',!/Новый опыт недели/.test((b['Что снимать']||[]).join(' ')),'');
 T2('«Ориентиры» разные у разных архетипов',(a['Ориентиры']||[''])[0]!==(b['Ориентиры']||[''])[0]&&!/Смотри на обложки, первые секунды роликов и подписи/.test((a['Ориентиры']||[]).join('')+(b['Ориентиры']||[]).join('')),'');
 const rb=JSON.parse(h.R(`JSON.stringify(mkTasks({name:'X',date:add(today(),40),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,rid:'r',vp:['ВК','Instagram','TikTok'],rd:{}}).filter(t=>/^Рубрика/.test(t.title)).map(t=>t.hint))`)).join('\n');
 T2('рубрики: после «Фото:» и «В кадре:» строчная буква',!/^(Фото|В кадре): [А-ЯЁ][а-яё]/m.test(rb),(rb.match(/^(Фото|В кадре): [А-ЯЁ][а-яё].{0,30}/m)||[''])[0]);
 T2('фотопосты рубрик без заходов «скажи/расскажи»',!JSON.parse(h.R(`JSON.stringify(P().tasks.concat(mkTasks({name:'X',date:add(today(),40),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,rid:'r',vp:['ВК','Instagram'],rd:{}})).filter(t=>t.type==='post'&&/^Заход: (скажи|расскажи)/m.test(t.hint||'')).length)`)),'')});
console.log(out2.join('\n'));if(out2.some(x=>x.startsWith('BUG')))process.exitCode=1}
// v190: разбор ночного отчёта 21.10 (рубрики в прогреве, расшифровка для инструменталистов, дубли, склонение «винилов»)
{const out3=[];const T3=(n,ok,i)=>out3.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));const S3=(n,f)=>{try{f()}catch(e){T3(n,false,'исключение: '+e.message)}};
S3('рубрики в прогреве без звука трека',()=>{const h=boot(file);newUser(h,'Рубрики');h.R('render()');let bad=[];const add=(d,k)=>new Date(new Date(d+'T12:00:00Z').getTime()+k*864e5).toISOString().slice(0,10);
 for(const lead of [14,22,30,40,60])for(const vp of [['ВК','TikTok'],['Instagram','ВК','Telegram','YouTube','TikTok']]){h.R(`P().tasks=[];P().releases=[];P().genre='Рэп';P().stg=1;P().role='voc';P().pos={arch:['rebel','creator'],opn:1,face:1,plat:['ВК']};flow={name:'Ночной город',date:add(today(),${lead}),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:${JSON.stringify(vp)},rd:{}};mkRel();relV=null`);
  const D=h.R('P().releases[0].date');JSON.parse(h.R(`JSON.stringify(P().tasks.filter(t=>/^Рубрика:/.test(t.title)).map(t=>[t.date,t.title,t.hint||'']))`)).forEach(([d,t,hn])=>{if(d<add(D,-21)&&/Трек можно поставить|Звук: фрагмент нового трека|можно назвать трек/.test(hn))bad.push(lead+' '+d+' '+t)})}
 T3('рубрики дальше чем за 21 день до релиза (v257: дата показа трека): нет «Трек можно поставить фоном» и фрагмента нового трека (подсказка пересобирается после раскладки по датам)',!bad.length,bad.slice(0,3).join('; '))});
S3('расшифровка: инструменталист и дубли',()=>{const mk=(role,genre,d)=>{const h=boot(file);newUser(h,'Д');h.R('render()');h.R(`P().genre=${JSON.stringify(genre)};P().role='${role}';P().stg=1;P().brief=${JSON.stringify(d)}`);const pk=JSON.parse(h.R('JSON.stringify(scoreA(P().brief).slice(0,2).map(x=>x[0]))'));h.R(`P().pos={arch:${JSON.stringify(pk)},idea:'',plat:['ВК'],opn:0,face:0}`);return JSON.parse(h.R('JSON.stringify(decData(P()))'))};
 const E=mk('el','Электроника',{goal:['концерты'],lyr:'музыка',hum:'нет',trt:['спокойный','любознательный','загадочный'],str:'сцена и живое выступление',opn:'только музыку',face:'нет',val:['познание'],fear:'остаться одному',idea:'атмосфера'}).find(x=>x[0]==='Что снимать')[1].join('\n');
 T3('электроника: в «Что снимать» нет строчек, текста песни, куплета и «голос без обработки»',!/строчк|текста|текст песни|куплет|вокал|голос без обработки/i.test(E),(E.match(/.{20}(строчк|текста|куплет|голос без обработки).{10}/i)||[''])[0]);
 const R=mk('voc','Рэп',{trt:['бунтарский','амбициозный'],opn:'только музыку',face:'нет',val:['свободу'],fear:'стать «как все»'}).find(x=>x[0]==='Что снимать')[1].filter(x=>!/^Лицо не показываешь/.test(x));
 const keys=R.map(x=>x.replace(/^[^:]*:/,'').trim().slice(0,30));T3('рэпер-бунтарь: идеи «Что снимать» не повторяют друг друга (не «Сырое закулисье» и «Кухня студии» с одним описанием)',new Set(keys).size===keys.length&&R.length>=3,R.join(' | ').slice(0,200))});
S3('склонение «винилов»',()=>{const h=boot(file);newUser(h,'В');h.R('render()');const f=n=>h.R(`vnw(${n})`);T3('1 винил, 2–4 винила, 5–20 и 11–14 винилов, 21 винил, 22 винила, 100 винилов',f(1)==='винил'&&f(2)==='винила'&&f(11)==='винилов'&&f(14)==='винилов'&&f(21)==='винил'&&f(22)==='винила'&&f(100)==='винилов','')});
console.log(out3.join('\n'));if(out3.some(x=>x.startsWith('BUG')))process.exitCode=1}
// v191: находки скаута трендов 22.10 (переход на слове, POV из города, сорвалось → получилось, хуки, ВК без ссылки на Telegram)
{const out4=[];const T4=(n,ok,i)=>out4.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));const S4=(n,f)=>{try{f()}catch(e){T4(n,false,'исключение: '+e.message)}};
const pl4=(g,role,city,face,lead,vp)=>{const h=boot(file);newUser(h,'Скаут');h.R('render()');h.R(`P().genre=${JSON.stringify(g)};P().role='${role}';P().stg=1;P().brief={city:${JSON.stringify(city)}};P().pos={arch:['hero'],face:${face},opn:1,plat:['ВК']}`);const D=h.R(`add(today(),${lead})`);return {D,L:JSON.parse(h.R(`JSON.stringify(mkTasks({name:'X',date:'${D}',type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,rid:'r',vp:${JSON.stringify(vp||['ВК','TikTok'])},rd:{}}))`)),h}};
const ad=(d,k)=>new Date(new Date(d+'T12:00:00Z').getTime()+k*864e5).toISOString().slice(0,10);
S4('переход на слове',()=>{const {D,L}=pl4('Рэп','voc','Ижевск',1,30);const t=L.find(x=>x.vf==='trans');T4('рэп: «Переход на слове» за 1–7 дней до релиза (ближе к 4-му, с учётом цели дня), с id и релизом',t&&t.date>=ad(D,-7)&&t.date<=ad(D,-1)&&t.id&&t.rid==='r'&&/Повтори переход на слове/.test(t.hint),t?t.date:'нет');
 const r=pl4('Рок','voc','',1,30);T4('рок: перехода на слове нет (не жанр формата)',!r.L.some(x=>x.vf==='trans'),'');
 const e=pl4('Электроника','el','',1,30);const te=e.L.find(x=>x.vf==='trans');T4('электроника: переход на дропе, без «слова» и «строчки»',te&&/на дропе/.test(te.hint)&&!/строчк|слово/.test(te.hint),'');
 const n=pl4('Поп','voc','',0,30);T4('без лица: переход без «ты в другом образе»',!/ты уже в другом образе/.test(n.L.find(x=>x.vf==='trans').hint),'');
 const s=pl4('Рэп','voc','',1,2);const ts=s.L.find(x=>x.vf==='trans');T4('релиз через 2 дня: переход не раньше сегодняшнего дня',(!ts||ts.date>=s.h.R('today()')),ts?ts.date:'нет')});
S4('POV из города',()=>{const c=(city,g)=>pl4(g||'Рэп','voc',city,1,30).L.find(x=>x.vf==='pov').hint.match(/POV: [^»]*/)[0];
 T4('город склоняется: Ижевск → из Ижевска, Вологда → из Вологды, Тверь → из Твери, Казань → из Казани',/из Ижевска$/.test(c('Ижевск'))&&/из Вологды$/.test(c('Вологда'))&&/из Твери$/.test(c('Тверь'))&&/из Казани$/.test(c('Казань, Россия')),'');
 T4('составное название — «из города …», без города — подсказка вписать',/из города Нижний Новгород$/.test(c('Нижний Новгород'))&&/из \[твой город\]$/.test(c('')),'');
 T4('жанр в винительном: «электронику»',/нашёл\(ла\) электронику/.test(c('Омск','Электроника')),'');
 const {D,L}=pl4('Рэп','voc','Омск',1,30);const p=L.find(x=>x.vf==='pov'),f=L.find(x=>x.vf==='fail');T4('POV — после выхода (с +6), «Сорвалось → получилось» — с +3 (в окне после релиза, с учётом цели дня)',p.date>=ad(D,6)&&p.date<=ad(D,16)&&f.date>=ad(D,3)&&f.date<=ad(D,16)&&p.ph==='post'&&f.ph==='post','')});
S4('ступень 0 и Telegram',()=>{const h=boot(file);newUser(h,'Ноль');h.R('render()');h.R(`P().genre='Рэп';P().stg=0`);const L=JSON.parse(h.R(`JSON.stringify(mkTasks({name:'X',date:add(today(),30),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,rid:'r',vp:['ВК','Telegram','TikTok'],rd:{}}))`)).filter(x=>['trans','pov','fail'].includes(x.vf));
 T4('ступень 0: новые форматы есть, но без Telegram',L.length===3&&L.every(x=>!x.pl.includes('Telegram')),L.map(x=>x.pl.join(',')).join(' | '))});
S4('тексты',()=>{const h=boot(file);newUser(h,'Т');h.R('render()');T4('идея «История» начинается с ситуации',/История: начни с ситуации/.test(h.R('JSON.stringify(IDEAS)')),'');
 T4('ВК: Telegram в списке внешних ссылок «в первый комментарий»',/BandLink, YouTube, Telegram, сайты/.test(require('fs').readFileSync(file,'utf8')),'');
 T4('новые форматы не попадают в «Эксперимент» (нет в VFH)',!h.R(`'trans' in VFH||'pov' in VFH||'fail' in VFH`)&&h.R(`!!VFN.trans&&!!VFN.pov&&!!VFN.fail`),'')});
console.log(out4.join('\n'));if(out4.some(x=>x.startsWith('BUG')))process.exitCode=1}
// v193: план учится на результатах, сезонный пакет второго года, годовые достижения, страх, «Подпись:» со строчной
{const out5=[];const T5=(n,ok,i)=>out5.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));const S5=(n,f)=>{try{f()}catch(e){T5(n,false,'исключение: '+e.message)}};
const hist=(h,nr,lipV,backV,lv)=>h.R(`P().genre='Рэп';P().stg=1;for(let i=0;i<${nr};i++){const id='o'+i,d=add(today(),-60*(i+1));P().releases.push({id,name:'Старый '+i,date:d,type:'Сингл'});P().tasks.push({id:id+'a',rid:id,title:'Слабый',vf:'${lv||'lip'}',type:'video',date:add(d,-3),done:true,m:{v:${lipV}}},{id:id+'b',rid:id,title:'Бэкстейдж',vf:'back',type:'video',date:add(d,2),done:true,m:{v:${backV}}})}`);
const pl5=h=>JSON.parse(h.R(`JSON.stringify(mkTasks({name:'Новый',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,rid:'r',vp:['ВК','TikTok','Instagram'],rd:{}}))`));
S5('формат-победитель',()=>{const h0=boot(file);newUser(h0,'Р0');h0.R('render()');h0.R(`P().genre='Рэп';P().stg=1`);const lv=(pl5(h0).find(t=>t.type==='video'&&t.vf&&!t.s3&&t.date>h0.R('add(today(),40)')&&!['hookt','teaser','sms','lyric','circle','viz','back','trans','pov','fail','cover','carou'].includes(t.vf))||{}).vf;
 const h=boot(file);newUser(h,'Р');h.R('render()');hist(h,3,800,4000,lv);const L=pl5(h),fb=L.filter(t=>t.fb);
 T5('слабый формат («'+lv+'», 800) заменён победителем (бэкстейдж 4K) с пояснением',!!lv&&fb.length>=1&&fb.every(t=>t.vf==='back'&&/работает лучше всего: в среднем 4K просмотров против 800/.test(t.hint)),fb.map(t=>t.title).join('; '));
 const h2=boot(file);newUser(h2,'Р2');h2.R('render()');hist(h2,3,3000,4000);T5('разница меньше чем в 1,5 раза — план не трогаем',!pl5(h2).some(t=>t.fb),'');
 const h3=boot(file);newUser(h3,'Р3');h3.R('render()');T5('без замеров — план не трогаем',!pl5(h3).some(t=>t.fb),'')});
S5('сезонный пакет',()=>{const h=boot(file);newUser(h,'С');h.R('render()');hist(h,7,800,900);const L=pl5(h),sp=L.filter(t=>t.sp);
 T5('опытный артист (7 релизов): 3 задачи «Сезон:», после выхода, с id',sp.length===3&&sp.every(t=>/^Сезон:/.test(t.title)&&t.id&&t.date>h.R('add(today(),40)')),sp.map(t=>t.title).join('; '));
 h.R(`P().tasks.push(...mkTasks({name:'Новый',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,rid:'r1',vp:['ВК','TikTok'],rd:{}}))`);
 T5('второй релиз в том же полугодии — пакета нет',h.R(`(()=>{const a=add(today(),45),r=(P().releases||[])[0];return !r||((a.slice(5,7)<'07')!==(r.date.slice(5,7)<'07'))||a.slice(0,4)!==r.date.slice(0,4)})()`)||!JSON.parse(h.R(`JSON.stringify(mkTasks({name:'Ещё',date:add(today(),45),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,rid:'r2',vp:['ВК','TikTok'],rd:{}}))`)).some(t=>t.sp),'');
 const h2=boot(file);newUser(h2,'Н');h2.R('render()');T5('новичок — пакета нет',!pl5(h2).some(t=>t.sp),'')});
S5('годовые достижения',()=>{const h=boot(file);newUser(h,'Г');h.R('render()');const ids=JSON.parse(h.R(`JSON.stringify(ACHL.map(a=>a[0]))`));T5('4 новых достижения g1–g4',['g1','g2','g3','g4'].every(k=>ids.includes(k)),'');
 h.R(`for(let i=0;i<5;i++){let d=add(today(),-30*(i+1));while(new Date(d+'T12:00:00').getDay()!==5)d=add(d,-1);P().releases.push({id:'f'+i,name:'П'+i,date:d,type:'Сингл'})}`);T5('5 релизов по пятницам подряд → «Пятничный ритм»',h.R(`achOk(ACHL.find(a=>a[0]==='g1'),P())`)===true,'')});
S5('страх и подписи',()=>{const h=boot(file);newUser(h,'Ф');h.R('render()');h.R(`P().genre='Поп';P().brief={fear:'выглядеть неуверенно',trt:['весёлый']};P().pos={arch:['jester'],face:1,opn:1,plat:['ВК']}`);
 T5('свой страх в анкете (старые профили) — тоже получает совет',/Страх «выглядеть неуверенно»\. Лекарство/.test(h.R('JSON.stringify(decData(P()))')),'');
 const L=pl5(h);T5('после «Подпись под фото:» и «Подпись:» — строчная буква',!L.some(t=>/^(Подпись под фото|Подпись): (?!Яндекс)[А-ЯЁ][а-яё]/m.test(t.hint||'')),'')});
console.log(out5.join('\n'));if(out5.some(x=>x.startsWith('BUG')))process.exitCode=1}
