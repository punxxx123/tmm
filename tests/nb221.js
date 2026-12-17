// v221: «📌 Что сделать сегодня» на главной + визуал подстилей «инди». (v391: проверяет логику карточки «Что сделать сегодня» на старой главной — HV=old; на новой главной она внутри «Настроить»)
// node nb221.js tmm.html fixtures/profile_v132.json [папка_скриншотов]
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const {boot,newUser}=require('./harness');
const [file,fx,shots]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+d:''))}};
// ---- визуал в Node
{const h=boot(file);newUser(h,'В');const v={};for(const g of ['Лоу-фай','Бэдрум-поп','Фолк','Инди-фолк','Акустика','Эмбиент','Дрим-поп','Джаз','Блюз','Классика','Саундтрек','Инди','Инди-поп','Авторская песня','Рэп','Хаус','Синтвейв','Рок','Поп','Шансон','','Другое'])v[g]=h.R(`dVis(${JSON.stringify(g)})`);
 ok(v['Лоу-фай']!==v['Фолк']&&/ночн/.test(v['Лоу-фай'])&&/винил|кассет/.test(v['Лоу-фай']),'лоу-фай: свой визуал (ночь, винил), не как у фолка',v['Лоу-фай']);
 ok(v['Бэдрум-поп']===v['Лоу-фай'],'бэдрум-поп = лоу-фай');ok(v['Инди-фолк']===v['Фолк']&&v['Акустика']===v['Фолк']&&v['Авторская песня']===v['Фолк'],'фолк, инди-фолк, акустика, авторская — один визуал');
 ok(new Set([v['Лоу-фай'],v['Фолк'],v['Эмбиент'],v['Джаз'],v['Классика'],v['Инди']]).size===6,'шесть подстилей инди различаются');
 ok(v['Дрим-поп']===v['Эмбиент']&&v['Блюз']===v['Джаз']&&v['Саундтрек']===v['Классика']&&v['Инди-поп']===v['Инди'],'пары подстилей совпадают');
 ok(v['Рэп']===h.R('DVIS.rap')&&/тёплый клубный свет/.test(v['Хаус'])&&v['Синтвейв']===h.R('DVIS.club')&&v['Рок']===h.R('DVIS.rock')&&v['Поп']===h.R('DVIS.pop')&&v['Шансон']===h.R('DVIS.estr'),'другие семейства — как раньше');
 ok(v['']===''&&v['Другое']==='','без жанра — без строки «База под жанр»');
 // расшифровка лоу-фай битмейкера содержит новый визуал
 const t=h.R(`(()=>{const p=P();p.genre='Лоу-фай';p.role='el';p.brief={face:'нет',opn:'закрытый',goal:['слушатели'],weak:'перфекционизм',fear:'застрять',hum:'нет',trt:['таинственный']};try{p.pos=posBuild?posBuild(p):p.pos}catch(e){}tab='more';sub='pos';render();return document.getElementById('app').innerHTML})()`);
 console.log('INFO расшифровка лоу-фай: '+(/ночная комната/.test(t)?'новый визуал виден':'визуал не найден (расшифровка не собрана в этом прогоне — проверка через dVis выше)'));
}
(async()=>{const b=await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium')?{executablePath:'/opt/pw-browsers/chromium'}:{});
 for(const [w,hh,mob] of [[320,568,true],[390,844,true],[1366,768,false]]){
 const ctx=await b.newContext({viewport:{width:w,height:hh},isMobile:mob,hasTouch:mob});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.dismiss());
 await pg.clock.setFixedTime(new Date('2026-12-01T12:00:00+03:00'));await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);await pg.evaluate(()=>{window.HV='old'});
 await pg.evaluate(f=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=d.S;S.hn={rel:1,grid:1,tasks:1,prof:1,stat:1};S.tut=1;ob=0;mod='';tipOff=false;
  const p=P();const T='https://www.tiktok.com/@artist/video/';[3,4].forEach((ag,i)=>p.tasks.push({id:'ms'+i,title:'Рилс '+i,type:'video',done:true,date:add(today(),-ag),dd:add(today(),-ag),link:T+i}));
  S.cloudOn=false;S.bkTs=null;S.bkSnz=null;S.chOk=0;S.chSnz=null;p.stg=null;p.stgSnz=null;p.sm=null;go('home')},fs.readFileSync(fx,'utf8'));
 await pg.waitForTimeout(250);
 let r=await pg.evaluate(()=>{const a=document.getElementById('app'),nb=a.querySelectorAll('.nb');const loose=[...a.querySelectorAll('.c')].filter(c=>!c.closest('.nb')&&/Пора внести просмотры|Сохрани копию данных|С какой точки|Соцсети оформлены|Новости ТММ/.test(c.innerText)).length;const n=nb[0];return {nb:nb.length,cnt:n?+n.dataset.nb:0,rows:n?n.querySelectorAll('.nbr').length:0,first:n?(n.querySelector('.nbi .nbt')||{}).innerText:'',loose,txt:n?n.innerText:''}});
 ok(r.nb===1&&r.cnt>=4&&r.rows===r.cnt-1&&r.loose===0,`${w}: одна карточка «Что сделать сегодня», остальные дела строками, без отдельных карточек`,JSON.stringify({nb:r.nb,cnt:r.cnt,rows:r.rows,loose:r.loose}));
 ok(/Пора внести просмотры/.test(r.first),`${w}: первым развёрнуто «Пора внести просмотры»`,r.first);
 ok(/Сохрани копию данных/.test(r.txt)&&/С какой точки/.test(r.txt)&&/Соцсети оформлены/.test(r.txt),`${w}: копия, ступень, соцсети — строками в той же карточке`,r.txt.slice(0,200));
 if(w!==1366){const yt=await pg.evaluate(()=>{const e=[...document.querySelectorAll('#app h2')].find(x=>/^Задачи на сегодня/.test(x.innerText));return e?Math.round(e.getBoundingClientRect().top):-1});ok(yt>=0&&yt<hh,`${w}: «Задачи на сегодня» на первом экране`,String(yt))}
 if(shots)await pg.evaluate(()=>{const n=document.querySelector('.nb');n&&n.scrollIntoView()}),await pg.screenshot({path:`${shots}/nb_${w}.png`});
 // раскрытие строки
 await pg.evaluate(()=>{[...document.querySelectorAll('.nbr')].find(b=>/Сохрани копию данных/.test(b.innerText)).click()});await pg.waitForTimeout(120);
 r=await pg.evaluate(()=>{const n=document.querySelector('.nb');return {open:(n.querySelector('.nbi .nbt')||{}).innerText,btn:[...n.querySelectorAll('.nbi button')].map(b=>b.innerText.trim()),ms:[...n.querySelectorAll('.nbr')].some(b=>/Пора внести просмотры/.test(b.innerText))}});
 ok(/Сохрани копию данных/.test(r.open)&&r.btn.includes('Сохранить копию')&&r.btn.includes('Позже')&&r.ms,`${w}: нажатие на строку раскрывает дело с его кнопками, прошлое сворачивается`,JSON.stringify(r));
 await pg.evaluate(()=>{[...document.querySelectorAll('.nbi button')].find(b=>/^Позже$/.test(b.innerText.trim())).click()});await pg.waitForTimeout(120);
 r=await pg.evaluate(()=>({t:document.querySelector('.nb')?document.querySelector('.nb').innerText:'',open:(document.querySelector('.nb .nbi .nbt')||{}).innerText}));
 ok(!/Сохрани копию данных/.test(r.t)&&/Пора внести просмотры/.test(r.open),`${w}: «Позже» убирает дело, раскрывается следующее по важности`,JSON.stringify(r).slice(0,200));
 // внести просмотры из карточки
 await pg.evaluate(()=>{[...document.querySelectorAll('.nbi button')].find(b=>/^Внести$/.test(b.innerText.trim())).click()});await pg.waitForTimeout(150);ok(await pg.evaluate(()=>tab==='stat'),`${w}: «Внести» из карточки ведёт в «Статистику»`);
 // одно дело — обычная карточка без обёртки
 await pg.evaluate(()=>{const p=P();S.chOk=1;p.stgSnz=today();p.sm={ob:1,snz:add(today(),30)};S.bkTs=today();S.inst=1;p.tasks=p.tasks.filter(t=>!/^ms/.test(t.id));p.pnag=1;p.grid=[];p.catRv=today();p.liveRv=today();go('home')});await pg.waitForTimeout(150);
 r=await pg.evaluate(()=>({nb:document.querySelectorAll('.nb').length}));ok(r.nb===0,`${w}: одно или ноль дел — без обёртки «Что сделать сегодня»`,JSON.stringify(r));
 const o=await pg.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}));ok(o.sw<=o.cw+1,`${w}: без прокрутки вбок`,JSON.stringify(o));
 ok(!errs.length,`${w}: без ошибок на странице`,errs.join('; '));await ctx.close()}
 // высота главной (сравнение со старой версией задаёт второй аргумент окружения OLD)
 const hgt=async f=>{const pg=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});await pg.clock.setFixedTime(new Date('2026-12-01T12:00:00+03:00'));await pg.goto('file://'+path.resolve(f));await pg.waitForTimeout(250);await pg.evaluate(f=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=d.S;S.hn={rel:1,grid:1,tasks:1,prof:1,stat:1};S.tut=1;ob=0;mod='';tipOff=false;go('home')},fs.readFileSync(fx,'utf8'));await pg.waitForTimeout(200);const v=await pg.evaluate(()=>document.documentElement.scrollHeight);await pg.close();return v};
 if(process.env.OLD){const a=await hgt(process.env.OLD),c=await hgt(file);console.log(`WARN высота главной (эталон v132, 390px): было ${a}, стало ${c} (${Math.round((c-a)/a*100)}%)`)}
 await b.close();console.log(bugs?`Итого ошибок: ${bugs}`:'Все проверки пройдены');process.exit(bugs?1:0)})();
