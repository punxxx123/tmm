// v227: «Трека пока нет» в знакомстве → главная с карточкой «Следующий шаг»: примерная дата в сетку или сетка релизов;
// трек в сетке → «🚀 Запустить план»; после первого релиза карточки нет. node nt227.js tmm.html
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const file=process.argv[2];let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+d:''))}};
(async()=>{const b=await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium')?{executablePath:'/opt/pw-browsers/chromium'}:{});
 for(const [w,h,mob] of [[390,844,true],[320,568,true],[1366,768,false]]){const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
  await pg.evaluate(()=>{AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S={p:[{id:'a',name:'Тест',genre:'Поп',role:'voc',stg:1,xp:0,vn:20,tasks:[],releases:[],stats:[],src:'Яндекс Музыка',grid:[]}],cur:'a',tut:1,hn:{rel:1,grid:1,tasks:1,prof:1,stat:1}};obMeD={face:'да',opn:'немного',trt:['дерзкий']};for(let i=1;i<=14;i++){OBM381='classic';ob=i;flow={name:'',date:'',vp:['ВК']};try{render()}catch(e){}if(/obRelSkip/.test(document.getElementById('app').innerHTML))break}});
  const btn=await pg.evaluate(()=>[...document.querySelectorAll('button')].map(x=>x.textContent.trim()).filter(t=>/Трека пока нет/.test(t)));ok(btn.length===1&&btn[0]==='Трека пока нет',`${w}px: на шаге «Твой трек» кнопка «Трека пока нет»`,JSON.stringify(btn));
  await pg.evaluate(()=>{obRelSkip()});await pg.waitForTimeout(500);await pg.evaluate(()=>{mod='';render()});
  let t=await pg.evaluate(()=>{const c=document.getElementById('ntc');return c?c.innerText:''});
ok(/Следующий шаг/.test(t)&&/Поставить примерную дату/.test(t)&&/Открыть сетку релизов/.test(t),`${w}px: на главной — «Следующий шаг» с примерной датой и сеткой`,t.slice(0,120));
  const top=await pg.evaluate(()=>{const c=document.getElementById('ntc').getBoundingClientRect();return c.top<innerHeight*1.6});ok(top,`${w}px: карточка видна без долгой прокрутки`);
  if(w===390)await pg.screenshot({path:'nt_home.png'});
  // поставить дату → модалка сетки → сохранить
  await pg.evaluate(()=>[...document.querySelectorAll('#ntc button')].find(x=>/примерную дату/.test(x.textContent)).click());await pg.waitForTimeout(200);
  ok(await pg.evaluate(()=>!!document.querySelector('.mod')&&!!gEd&&vd(gEd.date)&&gEd.date>today()),`${w}px: открылось добавление в сетку с датой по умолчанию`);
  await pg.evaluate(()=>{const i=[...document.querySelectorAll('.mod input')].find(x=>x.type!=='date');if(i)i.value='Новый сингл';gEd.name='Новый сингл';gSave()});await pg.waitForTimeout(200);
  t=await pg.evaluate(()=>{const c=document.getElementById('ntc');return c?c.innerText:''});
  ok(/Следующий трек/.test(t)&&/Новый сингл/.test(t)&&/Запустить план/.test(t)&&/Через \d+/.test(t),`${w}px: после даты — «Следующий трек» и «Запустить план»`,t.slice(0,160));
  if(w===390)await pg.screenshot({path:'nt_grid.png'});
  // открыть сетку
  await pg.evaluate(()=>[...document.querySelectorAll('#ntc button')].find(x=>/Открыть сетку/.test(x.textContent)).click());await pg.waitForTimeout(200);
  ok(await pg.evaluate(()=>tab==='rel'&&rv==='grid'&&/Новый сингл/.test(document.getElementById('app').innerText)),`${w}px: «Открыть сетку» ведёт в релизную сетку`);
  // запустить план
  await pg.evaluate(()=>{tab='home';render();[...document.querySelectorAll('#ntc button')].find(x=>/Запустить план/.test(x.textContent)).click()});await pg.waitForTimeout(200);
  ok(await pg.evaluate(()=>flow&&flow.name==='Новый сингл'&&!!flow.gid),`${w}px: «Запустить план» открывает форму релиза с датой из сетки`);
  await pg.evaluate(()=>{flow.vp=['ВК'];mkRel()});await pg.waitForTimeout(300);await pg.evaluate(()=>{mod='';tab='home';render()});
  ok(await pg.evaluate(()=>P().releases.length===1&&!document.getElementById('ntc')),`${w}px: после первого релиза карточки нет`);
  // пустая сетка — «Открыть сетку релизов»
  await pg.evaluate(()=>{P().releases=[];P().tasks=[];P().grid=[];tab='home';render();[...document.querySelectorAll('#ntc button')].find(x=>/Открыть сетку релизов/.test(x.textContent)).click()});await pg.waitForTimeout(200);
  ok(await pg.evaluate(()=>tab==='rel'&&rv==='grid'),`${w}px: «Открыть сетку релизов» из пустого состояния`);
  // прошедшая дата в сетке не считается следующим треком
  await pg.evaluate(()=>{P().grid=[{id:'g1',name:'Старый',type:'Сингл',date:add(today(),-10)}];tab='home';render()});t=await pg.evaluate(()=>document.getElementById('ntc').innerText);ok(/Следующий шаг/.test(t)&&!/Старый/.test(t),`${w}px: прошедшая дата в сетке — снова «Следующий шаг»`);
  ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${w}px: без горизонтальной прокрутки`);
  ok(!errs.length,`${w}px: без ошибок JS`,errs.join('; '));await ctx.close()}
 await b.close();console.log(bugs?`Итого ошибок: ${bugs}`:'Все проверки пройдены');process.exitCode=bugs?1:0})();
