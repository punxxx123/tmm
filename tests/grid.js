// Релизная сетка: автозаполнение, ручное добавление, правка, удаление, запуск плана, напоминание,
// предупреждения, оценка темпа, связь с планом и достижениями, отрисовка по годам.
// Запуск: node grid.js tmm.html — все строки OK.
const {boot,newUser,doToday,mkRel}=require('./harness');
const file=process.argv[2]||'tmm.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
const safe=(n,f)=>{try{f()}catch(e){T(n,false,'исключение: '+e.message)}};
const fresh=()=>{const h=boot(file);newUser(h,'Сетка');h.R('render()');return h};
const inp=(h,o)=>{for(const k in o)h.els['#'+k]={value:o[k],checked:false}};
// 1. автозаполнение с разным ритмом
for(const st of [4,6,8,12])safe('автозаполнение '+st,()=>{const h=fresh(),R=h.R;R(`gFill();gf2.st=${st};gf2.to=add(today(),730)`);const ds=JSON.parse(R('JSON.stringify(gfPlan())'));R('gfGo()');
 const g=JSON.parse(R('JSON.stringify(P().grid)')),fri=g.every(x=>R(`isFri('${x.date}')`)),hl=g.filter(x=>R(`hol('${x.date}')`)),gaps=g.slice(1).map((x,i)=>R(`dd('${g[i].date}','${x.date}')`)),close=gaps.filter(x=>x<21);
 const w=JSON.parse(R('JSON.stringify(gWarn(P()))')),wr=Object.values(w).flat(),rasp=wr.filter(m=>/Распаковка/.test(m)).length,gapw=wr.filter(m=>/кампании наложатся/.test(m)).length;
 T('автозаполнение раз в '+st+' нед.: даты по пятницам, без праздников, не ближе 3 недель',g.length===ds.length&&g.length>0&&fri&&!hl.length&&!close.length,g.length+' релизов за 2 года'+(hl.length?', праздники: '+hl.map(x=>x.date):'')+(close.length?', близко: '+close:''));
 T('автозаполнение раз в '+st+' нед. не создаёт даты, на которые сетка сама ругается (итоги года, наложение)',!rasp&&!gapw,'предупреждений «Распаковка»: '+rasp+', «наложатся»: '+gapw);
 const pz=wr.filter(m=>/пауза/.test(m)).length;if(st<=6)T('автозаполнение раз в '+st+' нед.: нет предупреждений о паузе (пауза через Новый год не считается)',!pz,'предупреждений о паузе: '+pz);T('оценка темпа для '+st+' нед.',true,R('gVerdict(P()).e')+' '+R('gVerdict(P()).t').slice(0,60))});
// 2. повторное заполнение не задваивает и уважает уже запланированное
safe('повторное автозаполнение',()=>{const h=fresh(),R=h.R;R(`gFill();gf2.st=4;gf2.to=add(today(),365);gfGo()`);const n1=+R('P().grid.length');R(`gFill();gf2.st=4;gf2.to=add(today(),365);`);const ds=JSON.parse(R('JSON.stringify(gfPlan())'));const before=+R('P().grid.length');if(ds.length)R('gfGo()');const g=JSON.parse(R('JSON.stringify(P().grid.map(x=>x.date))')),dup=g.filter((d,i)=>g.indexOf(d)!==i);
 T('повторное автозаполнение не задваивает даты',!dup.length,n1+' → '+g.length+' в сетке')});
// 3. ручное добавление, правка, удаление
safe('ручная работа',()=>{const h=fresh(),R=h.R;R(`gNew('')`);inp(h,{gn:'Мой сингл',gt:'EP',gd:R('nFri(add(today(),60))')});R('gSave()');let g=JSON.parse(R('JSON.stringify(P().grid)'));
 T('ручное добавление в сетку',g.length===1&&g[0].name==='Мой сингл'&&g[0].type==='EP','');
 R(`gOpen('${g[0].id}')`);inp(h,{gn:'Новое имя',gt:'Сингл',gd:R('nFri(add(today(),90))')});R('gSave()');g=JSON.parse(R('JSON.stringify(P().grid)'));
 T('правка релиза в сетке',g.length===1&&g[0].name==='Новое имя'&&g[0].date===R('nFri(add(today(),90))'),'');
 R(`gNew('')`);inp(h,{gn:'',gt:'Сингл',gd:R('nFri(add(today(),120))')});R('gSave()');g=JSON.parse(R('JSON.stringify(P().grid)'));T('пустое название получает автоимя',g.length===2&&!!g[1].name,g[1]&&g[1].name);
 R(`gDel('${g[0].id}')`);T('удаление из сетки',+R('P().grid.length')===1,'')});
// 4. запуск плана из сетки
safe('запуск из сетки',()=>{const h=fresh(),R=h.R;R(`P().grid=[{id:'g1',name:'Из сетки',type:'Сингл',date:nFri(add(today(),33))}]`);
 const nag=R('smNag;gNag(P())');T('напоминание на главной за 40 дней до даты из сетки',/Из сетки/.test(nag),'');
 R(`gEd={...P().grid[0]};gLaunch()`);const fl=JSON.parse(R('JSON.stringify(flow)'));T('запуск открывает форму релиза с данными из сетки',fl&&fl.name==='Из сетки'&&fl.gid==='g1',fl?fl.name:'нет формы');
 R(`flow.vp=flow.vp&&flow.vp.length?flow.vp:['TikTok','ВК'];mkRel()`);const g=JSON.parse(R('JSON.stringify(P().grid[0])')),rel=JSON.parse(R('JSON.stringify(P().releases)'));
 T('после запуска релиз создан и связан с сеткой',rel.length===1&&g.rid===rel[0].id&&+R(`P().tasks.filter(t=>t.rid==='${rel[0].id}').length`)>20,'задач '+R(`P().tasks.filter(t=>t.rid==='${rel[0].id}').length`));
 T('запущенный релиз не задваивается в сетке',+R('gAll(P()).length')===1,'в сетке '+R('gAll(P()).length'));
 T('после запуска напоминание пропадает',R('gNag(P())')==='','')});
// 5. связь сетки с планом: опрос про обложку следующего трека и итоги через 7 дней
safe('план и следующий релиз',()=>{const h=fresh(),R=h.R;R(`P().grid=[{id:'g2',name:'Следующий',type:'Сингл',date:nFri(add(today(),75))}]`);mkRel(h,'Текущий',40,['ВК','Instagram']);
 const ts=JSON.parse(R('JSON.stringify(P().tasks.map(t=>t.title+" | "+(t.hint||"")))'));
 T('в плане есть опрос про обложку следующего трека из сетки',ts.some(t=>/обложка следующего/.test(t)),'');
 T('итоги через 7 дней ссылаются на следующий релиз из сетки',ts.some(t=>/^Итоги через 7 дней.*Следующий/.test(t)),'')});
// 6. предупреждения
safe('предупреждения',()=>{const h=fresh(),R=h.R;const y=+R('today().slice(0,4)')+1;
 R(`P().grid=[{id:'a',name:'Праздник',type:'Сингл',date:'${y}-01-01'},{id:'b',name:'Четверг',type:'Сингл',date:'${y}-03-05'},{id:'c',name:'Близко',type:'Сингл',date:'${y}-03-13'},{id:'e',name:'Летняя пауза',type:'Сингл',date:'${y}-06-26'},{id:'d',name:'Ноябрь',type:'Сингл',date:'${y}-11-27'}]`);
 const w=JSON.parse(R('JSON.stringify(gWarn(P()))')),all=Object.values(w).flat().join(' | ');
 T('предупреждения: праздник, не пятница, наложение, итоги года, долгая пауза летом',/попадает на/.test(all)&&/в пятницу/.test(all)&&/наложатся/.test(all)&&/Распаковка/.test(all)&&/пауза/.test(all),Object.keys(w).length+' релизов с предупреждениями')});
// 7. отрисовка по годам и статусы
safe('отрисовка',()=>{const h=fresh(),R=h.R;R(`gFill();gf2.st=4;gf2.to=add(today(),900);gfGo()`);mkRel(h,'Вышедший',10,['ВК']);h.setDay(15);R('render()');R(`P().grid.push({id:'old',name:'Пропущенный',type:'Сингл',date:add(today(),-3)})`);
 const fails=[];for(let i=0;i<3;i++){try{const y=+R('today().slice(0,4)')+i;R(`gy=${y};gPast=1;tab='rel';rv='grid';relV=null;sub=null;render()`);const html=R("document.getElementById('app').innerHTML");if(/undefined|NaN/.test(html.replace(/<[^>]+>/g,'')))fails.push(y+': undefined/NaN');if(i===0&&!/пропущен/.test(html))fails.push('нет статуса «пропущен»')}catch(e){fails.push(e.message)}}
 T('сетка рисуется на 3 года без ошибок, со статусами',!fails.length,fails.join('; '));
 T('достижение «Год вперёд» (6 релизов в сетке) открывается',R("(achCheck(P(),true),(P().ach||[]).includes('a4'))"),'')});
// 8. сроки отгрузки и пресейва: UPC приходит за 1–4 дня, модерация до 1–2 недель
for(const L of [5,9,14,20,30,35,45,60])safe('сроки '+L,()=>{const h=fresh(),R=h.R;mkRel(h,'Сроки'+L,L,['ВК','TikTok']);const g=re=>R(`(P().tasks.find(t=>${re}.test(t.title))||{}).date||''`),up=g('/^Отгрузка дистрибьютору/'),ps=g('/^Создай пресейв/'),D=R('add(today(),'+L+')'),gap=R(`dd('${up}','${ps}')`),bef=R(`dd('${ps}','${D}')`);
 T('релиз через '+L+' дн.: отгрузка '+(L<=35?'сегодня или завтра (v209: «Проверка хуков» первой)':'за 3–4 недели')+(L<14?', пресейв между отгрузкой и выходом':', пресейв не раньше чем через 7 дней после неё и не позже чем за 7 дней до выхода'),(L<=35?R(`dd('${R('today()')}','${up}')`)<=1:R(`dd('${up}','${D}')`)>=21)&&(L<14?gap>=1&&bef>=1:gap>=6&&bef>=7),'отгрузка '+up+', пресейв '+ps+' (+'+gap+' дн., за '+bef+' дн. до выхода)')});
// 9. фирменные форматы и тексты плана (правило 14, повторы, устаревшие тексты)
safe('форматы',()=>{const h=fresh(),R=h.R;const miss=[],dup=[],old=[];for(const rh of ['r','w','d','x'])for(const L of [7,10,14,30,40])for(const vp of [['Telegram'],['TikTok'],['TikTok','Telegram','ВК']]){const ts=JSON.parse(R(`JSON.stringify(mkTasks({name:'x',date:add(today(),${L}),pitch:true,rid:'r',vp:${JSON.stringify(vp)},rh:'${rh}',lv:'p',rd:{}}).map(t=>({t:t.title,vf:t.vf})))`));const k=rh+L+'/'+vp.join('+');
 if(vp.includes('Telegram')&&!ts.some(t=>t.vf==='circle'))miss.push('кружок '+k);if(vp.includes('TikTok')&&!ts.some(t=>t.vf==='lyric'))miss.push('лирик '+k);
 const tt=ts.map(t=>t.t).filter(t=>/^Комьюнити/.test(t));if(tt.length!==new Set(tt).size)dup.push(k);if(ts.some(t=>/^Бэкстейдж: процесс.*после выхода/.test(t.t)))old.push(k)}
 T('кружок Telegram и лирик-видео TikTok есть в каждом плане с этими площадками',!miss.length,miss.slice(0,5).join(', '));
 T('задачи «Комьюнити» в плане не повторяются',!dup.length,dup.slice(0,5).join(', '));
 T('нет кривого названия «Бэкстейдж: процесс (видео) после выхода»',!old.length,old.slice(0,5).join(', '))});
safe('итоги и темп',()=>{const h=fresh(),R=h.R;mkRel(h,'Первый',20,['ВК']);mkRel(h,'Второй',45,['ВК']);const x=JSON.parse(R(`JSON.stringify(P().tasks.find(t=>t.title==='Итоги через 7 дней'&&t.rid===P().releases[0].id))`));R(`taskOpen('${x.id}')`);
 T('«Итоги через 7 дней» видят следующий релиз, созданный без сетки',/«Второй»/.test(R(`P().tasks.find(t=>t.id==='${x.id}').hint`)),'');
 const v0=R('gVerdict(P()).t');R(`for(let i=0;i<7;i++)P().releases.push({id:'old'+i,name:'Старый '+i,date:add(today(),-10-30*i),type:'Сингл'})`);const v1=R('gVerdict(P()).t');
 T('оценка темпа не называет опытного артиста начинающим',!/начинающ/.test(v0+v1)&&/У тебя уже 7 релизов/.test(v1),v1.slice(0,90))});
// 10. день релиза: сторис с анимированной обложкой и стикером трека, подготовка анимации заранее
safe('сторис с обложкой',()=>{const h=fresh(),R=h.R;mkRel(h,'Обложка',30,['ВК','TikTok']);const ts=JSON.parse(R(`JSON.stringify(P().tasks.map(t=>({t:t.title,d:t.date,h:t.hint||''})))`)),D=R('add(today(),30)');
 const st=ts.find(t=>/^Сторис: анимированная обложка/.test(t.t)),pr=ts.find(t=>/^Анимированная обложка для сторис/.test(t.t));
 T('в день релиза — сторис с анимированной обложкой и стикером «Музыка» (ВК)',!!st&&st.d===D&&/стикер «Музыка»/.test(st.h),st?st.d:'нет задачи');
 T('анимированная обложка готовится заранее, до релиза, без названия трека в кадре',!!pr&&pr.d<D&&/не пиши/.test(pr.h),pr?pr.d:'нет задачи');
 const h2=fresh();h2.R(`P().releases.push({id:'r0',name:'Старый',date:add(today(),10),type:'Сингл'});P().tasks.push({id:'s0',rid:'r0',title:'Сторис с треком сразу после выхода',date:add(today(),10),type:'story',ph:'rel',hint:'Фрагмент трека',pl:['ВК'],done:false});mig32()`);
 T('старые планы: сторис обновилась, подготовка анимации добавилась',/^Сторис: анимированная/.test(h2.R(`P().tasks.find(t=>t.id==='s0').title`))&&+h2.R(`P().tasks.filter(t=>t.title==='Анимированная обложка для сторис').length`)===1,'')});
// EP и альбом: «трек» только там, где речь о фокус-треке
{const h3=fresh();for(const ty of ['EP','Альбом']){const L=JSON.parse(h3.R(`JSON.stringify(mkTasks({name:'Сборник',date:add(today(),40),type:'${ty}',rh:'w',lv:'p',pitch:true,vp:['ВК','TikTok','Instagram','Telegram']}).map(t=>t.title+' | '+(t.hint||'')))`)),txt=L.join('\n'),N=ty==='EP'?'EP':'альбом';
 const bad=[/трек вышел/i,/трек уже вышел/,/Новый трек скоро/,/названия? трека/,/как называется трек/,/[Оо] чём трек/,/работы? над треком/,/: трек, обложка/,/трек играет целиком/,/ссылка на трек в шапке/,/новый трек/].filter(r=>r.test(txt));
 T(`${ty}: в задачах о релизе целиком нет «трек вышел», «новый трек», «название трека» и т.п.`,!bad.length,bad.join(' '));
 T(`${ty}: «${N} вышел», «О чём ${N}», треки в отгрузке и проверке`,new RegExp(N+' вышел','i').test(txt)&&/треки, обложка/.test(txt)&&/все треки играют целиком/.test(txt),'');
 T(`${ty}: выбор фокус-трека для сниппетов`,L.some(x=>/^Выбери кусок для сниппетов \| Сначала выбери фокус-трек/.test(x)),'')}
 const S1=h3.R(`JSON.stringify(mkTasks({name:'Сингл',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,vp:['ВК','TikTok']}).map(t=>t.title+' '+(t.hint||'')))`);T('сингл: тексты про трек не тронуты',/Трек вышел|трек вышел/.test(S1)&&!/фокус-трек/.test(S1),'');
 h3.R(`P().releases.push({id:'e1',name:'Старый EP',date:add(today(),20),type:'EP',v2:1,m23:1,m24:1,m25:1,ck1:1,ck5:1,rh:'w',lv:'p',vp:['TikTok']});P().tasks.push({id:'e1t',rid:'e1',title:'Релизное видео: трек уже вышел',date:add(today(),20),type:'video',hint:'Цель: сообщить, что трек вышел.',pl:['TikTok']},{id:'e1d',rid:'e1',done:true,title:'Релизное видео: трек уже вышел',date:add(today(),-1),type:'video',hint:'трек вышел'});save();render()`);
 T('старые EP-планы: невыполненные задачи исправлены миграцией, выполненные не тронуты',/EP уже вышел/.test(h3.R(`P().tasks.find(t=>t.id==='e1t').title`))&&/трек уже вышел/.test(h3.R(`P().tasks.find(t=>t.id==='e1d').title`)),'')}
// статистика: «ни одной выполненной задачи» только если задачи были
{const h4=fresh();h4.R(`P().releases.push({id:'n1',name:'Новый',date:add(today(),40),type:'Сингл'});P().tasks=mkTasks({rid:'n1',name:'Новый',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,vp:['ВК']}).map(t=>Object.assign(t,{date:t.date<today()?today():t.date}))`);
 T('статистика: в первые дни нет упрёка «ни одной выполненной задачи за неделю»',!/ни одной выполненной/.test(h4.R(`JSON.stringify(stTips(P()))`)),'');
 h4.R(`P().tasks.slice(0,3).forEach(t=>t.date=add(today(),-3))`);T('статистика: упрёк есть, если задачи к сроку были и не сделаны',/ни одной выполненной/.test(h4.R(`JSON.stringify(stTips(P()))`)),'');
 h4.R(`tab='stat';render()`);const st=h4.R(`document.getElementById('app').innerHTML`);T('блок «Слушатели» (с v214 вместо черновика): без выдуманных цифр',!/3\.2K|\+8%/.test(st)&&/Слушатели/.test(st),'')}
// баланс рубрик: «Трек» 55 / Процесс 25 / Личность 10 / Слушатели 10
{const h5=fresh();const bal1=(opn,rh,DL)=>{h5.R(`P().pos={arch:['creator','lover'],opn:${opn},face:1,plat:['ВК','TikTok']};P().rbk=null`);return JSON.parse(h5.R(`(()=>{const t=mkTasks({rid:'z',name:'Т',date:add(today(),${DL}),type:'Сингл',rh:'${rh}',lv:'p',pitch:true,vp:['ВК','TikTok','Instagram']});if(typeof proc316==='function'){const tp=Object.assign({},P(),{releases:[{id:'z',name:'Т',date:add(today(),${DL}),type:'Сингл'}],tasks:t});proc316(tp,'z')}/*v316: как в реальном плане*/const s=rbStats(t);const L=t.filter(x=>!x.fx&&rbBlockOf(x)).sort((a,b)=>a.date<b.date?-1:1);let mx=0,c=0;L.forEach(x=>{if(rbBlockOf(x)==='mus'){c++;mx=Math.max(mx,c)}else c=0});return JSON.stringify({p:Object.fromEntries(Object.entries(s.c).map(([k,v])=>[k,v/s.n])),run:mx,persR:t.filter(x=>/^Рубрика:/.test(x.title)&&x.rbb==='pers').length})})()`))};
 T('блок «Музыка» переименован в «Трек», цели 55 / 25 / 10 / 10',h5.R("RBB.mus[1]+RBB.mus[2]+RBB.proc[2]+RBB.pers[2]+RBB.fan[2]")==='Трек55251010','');
 const bal=(opn,rh)=>{const A=[34,38,42,46,50].map(DL=>bal1(opn,rh,DL)),p={};A.forEach(a=>Object.entries(a.p).forEach(([k,v])=>p[k]=(p[k]||0)+v/A.length));return{p,run:Math.max(...A.map(a=>a.run)),persR:Math.max(...A.map(a=>a.persR))}};/*среднее по 5 датам: один рубрик ±1 от дня недели и праздников*/
 const w=bal(1,'w'),x=bal(1,'x'),r=bal(1,'r');T('обычный темп: трек 50–62%, процесс ≥15%',w.p.mus>=.5&&w.p.mus<=.62&&w.p.proc>=.15,JSON.stringify(w.p));
 T('насыщенный темп: трек 45–58%',x.p.mus>=.45&&x.p.mus<=.58,JSON.stringify(x.p));T('лёгкий темп: трек не больше 70%',r.p.mus<=.7,JSON.stringify(r.p));
 T('не больше 6 публикаций про трек подряд (кроме релизного дня)',w.run<=6&&x.run<=6,'обычный '+w.run+', насыщенный '+x.run);
 const c=bal(0,'w');T('«только музыку»: рубрики про личность не добавляются, процесс больше',c.persR===0&&c.p.proc>=w.p.proc-.01,JSON.stringify(c));
 h5.R(`P().releases.push({id:'b1',name:'Старый',date:add(today(),20),type:'Сингл',v2:1,m23:1,m24:1,m25:1,ck1:1,ck5:1});P().tasks.push({id:'b1r',rid:'b1',title:'Видео-ответ на комментарий',date:add(today(),21),type:'video',vf:'reply',rbb:'mus'},{id:'b1c',rid:'b1',title:'Фотодамп: как шла работа над треком',date:add(today(),5),type:'post',vf:'carou',rbb:'mus'});save();render()`);
 T('старые планы: видео-ответ → слушатели, фотодамп → процесс',h5.R(`P().tasks.find(t=>t.id==='b1r').rbb+P().tasks.find(t=>t.id==='b1c').rbb`)==='fanproc','')}
// отчёты QA 14.10: площадки по умолчанию, дата в сетке, тексты
{const h6=fresh();h6.R(`P().pos=null;P().releases.push({id:'v1',name:'Прошлый',date:add(today(),-30),type:'Сингл',vp:['ВК','TikTok','Telegram'],v2:1,m23:1,m24:1,m25:1,ck1:1,ck5:1})`);
 T('без брифа площадки нового плана берутся из прошлого релиза',h6.R('JSON.stringify(recVp())')==='["ВК","TikTok","Telegram"]',h6.R('JSON.stringify(recVp())'));
 h6.R(`P().releases.push({id:'v2',name:'Скоро',date:nFri(add(today(),38)),type:'Сингл',vp:['ВК'],v2:1,m23:1,m24:1,m25:1,ck1:1,ck5:1});gNew()`);const gd=h6.R('gEd.date'),near=+h6.R(`Math.min(...P().releases.map(r=>Math.abs((new Date(r.date+'T12:00:00')-new Date(gEd.date+'T12:00:00'))/864e5)))`);
 T('«Добавить релиз в сетку»: дата по умолчанию — пятница не ближе 3 недель к другим релизам',near>=21&&String(h6.R(`isFri(gEd.date)`))==='true',gd+', ближайший релиз в '+near+' дн.');
 const sh=h6.R(`(()=>{let t='';const ns=navigator.share;try{navigator.share=x=>{t=x.text;return Promise.resolve()}}catch(e){}shareRel('v2');return t})()`);T('«Поделиться релизом» без «Слушай!» — с вопросом',!/Слушай!/.test(h6.R("shareRel.toString()"))&&/строчка зацепит/.test(h6.R("shareRel.toString()")),sh);
 T('названия площадок с заглавной: «кружок в Telegram», «на YouTube»',!/в telegram|на youtube/.test(h6.R('JSON.stringify(GD)')),'');
 T('опытному: «первый релиз в ТММ», без «для начинающего»',/первый релиз в ТММ/.test(h6.R('TUT[TUT.length-1].x({releases:[]})'))&&!/Продвижение для начинающего/.test(h6.R('decData.toString()')),'')}
// отчёты QA 14.10 (вечер): окно теста хука, конфликт характера и архетипа, ревизия каталога
for(const gap of [0,4,7,10,13,20])safe('тест хука при соседнем релизе через '+gap+' дн.',()=>{const h=fresh();mkRel(h,'Первый',40);mkRel(h,'Второй',40+gap);
 const r=JSON.parse(h.R(`(()=>{const r=P().releases.find(x=>x.name==='Второй'),L=P().tasks.filter(t=>t.rid===r.id&&t.vf==='hookt').sort((a,b)=>a.date<b.date?-1:1);return JSON.stringify({D:r.date,L:L.map(t=>[t.title,t.date,t.hint])})})()`));
 const lo=h.R(`add('${r.D}',-16)`),hi=h.R(`add('${r.D}',-9)`),n=r.L.length;
 T('тест хука (соседний релиз через '+gap+' дн.): окно 16–9 дней до выхода, 2–3 ролика в разные дни, нумерация и финальный ролик верны',n>=2&&r.L.every(x=>x[1]>=lo&&x[1]<=hi)&&r.L.every((x,i)=>x[0]==='Тест хука '+(i+1)+'/'+n&&(i===0||x[1]>r.L[i-1][1]))&&(n===0||/выбор победителя/.test(r.L[n-1][2]))&&(n!==2||/второй кусок/.test(r.L[1][2])),JSON.stringify(r.L.map(x=>x[0]+' '+x[1]))+' окно '+lo+'…'+hi)});
{const h=fresh();h.R(`P().brief={trt:['ироничный','упорный'],goal:['концерты'],wk:''};P().pos={arch:['hero','innocent'],face:1,opn:1,plat:['ВК']}`);const d=h.R('JSON.stringify(decData(P()))');
 T('расшифровка: ироничному не предлагаются «окно, солнце, кофе» Простодушного, есть оговорка про искренность',!/окно, солнце, кофе/.test(d)&&/только искренность/.test(d),'');
 const ids=JSON.parse(d).find(x=>x[0]==='Что снимать')[1];T('расшифровка: при конфликте всё равно 5 идей',ids.length===5,ids.length+'');
 h.R(`P().brief={trt:['спокойный'],wk:''}`);T('расшифровка: без конфликта идеи Простодушного остаются',/окно, солнце, кофе/.test(h.R('JSON.stringify(decData(P()))')),'');
 h.R(`P().brief={insp:'Земфира'}`);T('«Ориентиры»: обложки не относятся к «как общаются»',!/\): обложки|строят статус: обложки|фанатами: обложки/.test(h.R('JSON.stringify(decData(P()))')),'')}
{const h=fresh();h.R(`for(let i=0;i<5;i++)P().releases.push({id:'c'+i,name:'Трек '+i,date:add(today(),-60-i*40),type:'Сингл',vp:['ВК'],v2:1,m23:1,m24:1,m25:1,ck1:1,ck5:1});P().tasks.push({id:'cv',rid:'c2',title:'Сниппет',date:add(today(),-100),type:'video',done:true,m:{v:5400}});save();render()`);
 const html=()=>h.R(`document.getElementById('app').innerHTML`);
 T('ревизия каталога: карточка на главной у артиста с 4+ вышедшими релизами, лучший трек первым',/Ревизия каталога/.test(h.R('catNag(P())'))&&/«Трек 2» \(5[.,]4K\)/.test(h.R('catNag(P())')),'');
 h.R('catAdd()');const t=JSON.parse(h.R(`JSON.stringify(P().tasks.find(t=>/^Ревизия каталога/.test(t.title)))`));
 T('ревизия каталога: «В задачи» добавляет одну задачу на 3 трека, карточка скрывается',t&&t.title==='Ревизия каталога: 3 трека'&&/Трек 2/.test(t.hint)&&t.cu===1&&h.R('catNag(P())')==='','');
 h.setDay(91);h.R(`P().tasks.forEach(t=>{if(/^Ревизия/.test(t.title))t.done=true})`);T('ревизия каталога: снова через квартал',/Ревизия каталога/.test(h.R('catNag(P())')),'');
 h.R('catLater()');T('ревизия каталога: «Позже» скрывает на квартал',h.R('catNag(P())')==='','');
 const h2=fresh();h2.R(`for(let i=0;i<3;i++)P().releases.push({id:'c'+i,name:'Т'+i,date:add(today(),-60-i*40),type:'Сингл',v2:1,m23:1,m24:1,m25:1,ck1:1,ck5:1})`);T('ревизия каталога: при 3 релизах карточки нет',h2.R('catNag(P())')==='','')}
console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
