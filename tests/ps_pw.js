// Статистика по ссылкам (v206): время ссылки, подтягивание с сервера, сумма по ссылкам на 3-й день, ручные не трогаем, блок в задаче, подсказки.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const [file,fx]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+d:''))}};
(async()=>{const b=await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium')?{executablePath:'/opt/pw-browsers/chromium'}:{});
 for(const [w,h,mob] of [[390,844,true],[1366,768,false]]){
 const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob});await ctx.addInitScript(()=>{window.TMM_API='https://api.test'});
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.dismiss());
 await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
 await pg.evaluate(f=>{window.CALLS=[];window.ITEMS=[];api=async(m,p,body,tok)=>{CALLS.push([m,p]);if(p==='/api/stats')return{st:200,b:{keys:{tg:true,yt:true,vk:false},items:ITEMS}};if(p==='/api/remind')return{st:200,b:{enabled:true,hour:10,evening:true,tz:'Europe/Moscow'}};return{st:200,b:{}}};
  const d=JSON.parse(f);AU.cur='tg:1';AU.acc['tg:1']={pv:['tg'],tok:'TOK'};S=d.S;S.hn={rel:1,grid:1,tasks:1,prof:1,stat:1};ob=0;mod='';go('home')},fs.readFileSync(fx,'utf8'));
 // выполнить видео-задачу с двумя ссылками
 const id=await pg.evaluate(()=>{const t=P().tasks.find(x=>!x.done&&x.type==='video');t.pl=['ВК','TikTok'];openDone(t.id);return t.id});
 const dlg=await pg.evaluate(()=>(document.querySelector('.mod')||{}).innerText||'');ok(/подтянутся сами/.test(dlg),`${w}: в окне выполнения — подсказка, что цифры подтянутся сами`,dlg.slice(0,200));
 await pg.evaluate(()=>{const ins=[...document.querySelectorAll('.ml')];ins[0].value='https://vk.com/clip-1_2';ins[1].value='https://www.tiktok.com/@a/video/1'});await pg.evaluate(id=>doneT(id),id);
 const t=await pg.evaluate(id=>{const t=P().tasks.find(x=>x.id===id);return {lt:t.lt,links:t.links,done:t.done}},id);ok(t.done&&t.lt&&Math.abs(Date.parse(t.lt)-Date.now())<6e4&&t.links.length===2,`${w}: при выполнении сохраняется время ссылки`,JSON.stringify(t));
 // сервер отдал цифры
 const key=await pg.evaluate(id=>P().id+':'+id,id);
 await pg.evaluate(([key])=>{ITEMS=[{key,url:'https://vk.com/clip-1_2',platform:'vk',h1:{v:100,l:5},d1:{v:900,l:30,c:4},d3:null,d7:null,error:null},{key:'нет:такой',url:'https://t.me/x/1',platform:'tg',h1:{v:1}}];psPull(true)},[key]);await pg.waitForTimeout(200);
 let m=await pg.evaluate(id=>{const t=P().tasks.find(x=>x.id===id);return {m:t.m,ps:t.ps}},id);ok(!m.m&&m.ps&&Object.values(m.ps)[0].d1,`${w}: до 3-го дня основной замер пуст (час и сутки видны в задаче, но не сравниваются)`,JSON.stringify(m.m));
 await pg.evaluate(([key])=>{ITEMS=[{key,url:'https://vk.com/clip-1_2',platform:'vk',h1:{v:100},d1:{v:900},d3:{v:2000,l:50,c:6,r:2},d7:{v:3500,l:70},error:null},{key,url:'https://www.youtube.com/shorts/abcdefghijk',platform:'yt',h1:{v:10},d1:{v:40},d3:{v:500,l:9},d7:{v:700}}];psPull(true)},[key]);await pg.waitForTimeout(200);
 m=await pg.evaluate(id=>{const t=P().tasks.find(x=>x.id===id);return {m:t.m,m7:t.m7}},id);ok(m.m.v===2500&&m.m.l===59&&m.m7.v===4200,`${w}: сумма по ссылкам на 3-й и 7-й день`,JSON.stringify(m));
 await pg.evaluate(id=>taskOpen(id),id);let tx=await pg.evaluate(()=>(document.querySelector('.mod')||{}).innerText||'');
 ok(/Статистика публикации/.test(tx)&&/24 ч/.test(tx)&&/3 дня/.test(tx)&&/👁 2K|👁 2[.,]0K|👁 2000/.test(tx)&&/YouTube/.test(tx),`${w}: в окне задачи — блок «Статистика публикации» по каждой ссылке`,tx.slice(0,300));
 ok(!/undefined|NaN/.test(tx),`${w}: без undefined/NaN в окне задачи`);
 // ручное число не перезаписывается
 const id2=await pg.evaluate(()=>{const t=P().tasks.find(x=>x.done&&x.link&&x.m);t.m={v:777};return t.id});const k2=await pg.evaluate(id=>P().id+':'+id,id2);
 await pg.evaluate(([k2])=>{ITEMS=[{key:k2,url:'https://t.me/x/5',platform:'tg',h1:{v:5},d1:{v:50},d3:{v:120}}];psPull(true)},[k2]);await pg.waitForTimeout(200);
 const man=await pg.evaluate(id=>{const t=P().tasks.find(x=>x.id===id);return {m:t.m,ps:!!t.ps}},id2);ok(man.m.v===777&&!man.m.auto&&man.ps,`${w}: ручное число не перезаписывается, точки сохраняются`,JSON.stringify(man));
 await pg.evaluate(id=>taskOpen(id),id2);tx=await pg.evaluate(()=>(document.querySelector('.mod')||{}).innerText||'');ok(/внёс\(ла\) вручную/.test(tx),`${w}: в задаче видно, что считается ручное число`);
 // ошибка и ожидание ключа
 await pg.evaluate(([key])=>{ITEMS=[{key,url:'https://vk.com/clip-1_2',platform:'vk',wait:true},{key,url:'https://t.me/x/404',platform:'tg',error:'Пост не найден или канал закрытый',h1:{}}];P().tasks.forEach(t=>{if(t.ps&&t.m&&t.m.auto){delete t.m}delete t.ps});psPull(true)},[key]);await pg.waitForTimeout(200);
 await pg.evaluate(id=>taskOpen(id),id);tx=await pg.evaluate(()=>(document.querySelector('.mod')||{}).innerText||'');ok(/Подключаем ВК/.test(tx)&&/Пост не найден/.test(tx),`${w}: ожидание ключа и ошибка показаны понятно`,tx.slice(0,300));
 // Статистика: подсказка
 await pg.evaluate(()=>{mod='';go('stat')});tx=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Цифры по ссылкам/.test(tx)&&/ВК скоро подключим/.test(tx)&&/TikTok, Instagram, посты ВК и остальные: на 3-й день бот спросит просмотры/.test(tx),`${w}: в «Статистике» — где цифры сами, где вручную`,(tx.match(/Цифры по ссылкам[\s\S]{0,300}/)||[''])[0]);
 // не чаще раза в 10 минут
 const n0=await pg.evaluate(()=>CALLS.filter(c=>c[1]==='/api/stats').length);await pg.evaluate(()=>{psPull();psPull();ping()});await pg.waitForTimeout(100);ok(await pg.evaluate(()=>CALLS.filter(c=>c[1]==='/api/stats').length)===n0,`${w}: сервер спрашивается не чаще раза в 10 минут`);
 ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${w}: нет прокрутки вбок`);
 ok(!errs.length,`${w}: без ошибок JS`,errs.join('; '));await ctx.close()}
 // без Telegram — подсказок нет, сервер не спрашиваем
 const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(200);
 const r=await pg.evaluate(f=>{let n=0;api=async()=>{n++;return{st:200,b:{}}};const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=d.S;ob=0;go('stat');psPull(true);return {t:/Цифры по ссылкам/.test(document.getElementById('app').innerText),n}},fs.readFileSync(fx,'utf8'));
 ok(!r.t&&r.n===0,'без входа через Telegram — ручной ввод как раньше, сервер не спрашиваем',JSON.stringify(r));await ctx.close();
 await b.close();console.log(bugs?`\nИтого ошибок: ${bugs}`:'\nВсе проверки пройдены');process.exitCode=bugs?1:0})();
