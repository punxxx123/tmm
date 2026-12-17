// v207 в браузере: карточка «Пора внести просмотры» на главной, блок ввода в «Статистике», ввод и сохранение, 320/390/1366 без прокрутки вбок. (v394: ввод — в листе «Внеси просмотры», открывается кнопкой)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const [file,fx,shots]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+d:''))}};
(async()=>{const b=await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium')?{executablePath:'/opt/pw-browsers/chromium'}:{});
 for(const [w,h,mob] of [[320,568,true],[390,844,true],[1366,768,false]]){
 const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.dismiss());
 await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
 await pg.evaluate(f=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=d.S;S.hn={rel:1,grid:1,tasks:1,prof:1,stat:1};ob=0;mod='';
  const p=P();p.tasks.forEach(t=>{if(t.done&&t.link&&!t.m)t.mskip=1});try{nbK='ms'}catch(e){}const T='https://www.tiktok.com/@artist/video/';[3,4,6].forEach((ag,i)=>p.tasks.push({id:'ms'+i,title:['Рилс с припевом крупным планом','Пост: история одной строчки','Тизер 15 секунд'][i],type:i===1?'post':'video',done:true,date:add(today(),-ag),dd:add(today(),-ag),link:i===1?'https://vk.com/wall-1_'+i:T+i}));go('home')},fs.readFileSync(fx,'utf8'));
 await pg.waitForTimeout(200);
 const home=await pg.evaluate(()=>document.querySelector('#app').innerText);ok(/Пора внести просмотры/.test(home)&&/У 2 публикаций прошло 3 дня/.test(home),`${w}: карточка на главной`,home.slice(0,300));
 const sw=async n=>{const o=await pg.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}));ok(o.sw<=o.cw+1,`${w}: ${n} без прокрутки вбок`,JSON.stringify(o))};await sw('главная');
 await pg.evaluate(()=>{[...document.querySelectorAll('#app button')].find(b=>/^Внести$/.test(b.innerText.trim())).click()});await pg.waitForTimeout(200);
 const st=await pg.evaluate(()=>document.querySelector('#app').innerText);ok(/Внеси просмотры/.test(st)&&/на 3-й день после публикации/.test(st),`${w}: «Внести» ведёт в «Статистику» к блоку ввода`);
 await sw('статистика');
 await pg.evaluate(()=>{if(typeof msSheet394==='function')msSheet394()});await pg.waitForTimeout(100);
 const sz=await pg.evaluate(()=>[...document.querySelectorAll('.mv input:not([type=checkbox]),.mv button')].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.height),Math.round(r.right)]}));
 ok(sz.every(x=>x[0]>=40&&x[1]<=w),`${w}: поля и кнопки ≥40px и в пределах экрана`,JSON.stringify(sz));
 if(shots){await pg.evaluate(()=>{const e=[...document.querySelectorAll('#app b')].find(b=>/Внеси просмотры/.test(b.innerText));e.scrollIntoView()});await pg.screenshot({path:`${shots}/ms_${w}.png`})}
 await pg.fill('#mv_ms0','1500');await pg.fill('#mc_ms0','12');await pg.evaluate(()=>stSave('ms0'));await pg.waitForTimeout(150);
 const m=await pg.evaluate(()=>P().tasks.find(t=>t.id==='ms0').m);ok(m&&m.v===1500&&m.c===12&&m.ag===3&&!m.late,`${w}: сохранили основной замер`,JSON.stringify(m));
 await pg.evaluate(()=>stSkip('ms1'));const left=await pg.evaluate(()=>stPend(P()).map(t=>t.id));ok(JSON.stringify(left)==='["ms2"]',`${w}: «Не получилось» убрала из списка`,JSON.stringify(left));
 await pg.evaluate(()=>go('home'));const h2=await pg.evaluate(()=>document.querySelector('#app').innerText);ok(!/Пора внести просмотры/.test(h2),`${w}: после ввода карточка на главной исчезла`);
 ok(!errs.length,`${w}: без ошибок на странице`,errs.join('; '));await ctx.close()}
 await b.close();console.log(bugs?`Итого ошибок: ${bugs}`:'Все проверки пройдены');process.exit(bugs?1:0)})();
