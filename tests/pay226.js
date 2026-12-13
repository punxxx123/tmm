// v226: оплата ЮKassa в Профиле — карточка, цена основателя, галочка автопродления, переход на оплату,
// возврат (?pay=done) и проверка платежа, отключение автопродления, без ЮKassa/без входа — карточки нет.
// node pay226.js tmm.html fixtures/profile_v132.json — все строки OK.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const [file,fx]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+d:''))}};
const PLAN={enabled:true,recurring:true,paywall:false,prices:{month:290,year:2390,pass:790,founder:true,regular:{month:490,year:3990,pass:790}},plan:null,until:null,active:false,autopay:false,method:null,passes:0};
(async()=>{const b=await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium')?{executablePath:'/opt/pw-browsers/chromium'}:{});
 for(const [w,h,mob] of [[390,844,true],[320,568,true],[1366,768,false]]){
  const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob});await ctx.addInitScript(()=>{window.TMM_API='https://api.test';window.alert=m=>{const a=JSON.parse(sessionStorage.ALS||'[]');a.push(String(m));sessionStorage.ALS=JSON.stringify(a)};window.confirm=()=>true});
  // «форма ЮKassa» и API подменяем на уровне сети
  await ctx.route('https://api.test/**',r=>r.abort());await ctx.route('https://yk.test/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<h1>ЮKassa</h1>'}));
  const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));const AL=async()=>{try{return await pg.evaluate(()=>{const e=document.getElementById('toast');return e&&e.textContent&&getComputedStyle(e).opacity!=='0'?[e.textContent]:[]})}catch(e){return[]}};
  const boot=async(plan,extra)=>{await pg.evaluate(([f,plan,extra])=>{window.CALLS=[];window.PLAN=plan;api=async(m,p,body,tok)=>{CALLS.push([m,p,body,tok]);
    if(p==='/api/plan')return{st:200,b:Object.assign({},PLAN)};if(p==='/api/pay')return{st:200,b:{id:'pay_1',url:window.NOURL?'':'https://yk.test/pay?o=1'}};
    if(p==='/api/pay/check')return{st:200,b:{status:window.CK||'succeeded',plan:Object.assign({},PLAN,{active:true,plan:'month',until:'2026-12-03T10:00:00Z',autopay:true,method:'Bank card *4444'})}};
    if(/^\/api\/data/.test(p))return{st:503,b:{}};if(p==='/api/autopay')return{st:200,b:Object.assign({},PLAN,{active:true,plan:'month',until:'2026-12-03T10:00:00Z',autopay:false})};return{st:200,b:{}}};
    const d=JSON.parse(f);if(!extra.noLogin){AU.cur='tg:1';AU.acc['tg:1']={pv:['tg'],tok:'TOK'}}S=d.S;S.hn={rel:1,grid:1,tasks:1,prof:1,stat:1};ob=0;mod='';PL=null;PLl=0;go('more');pgGo('acc')},[fs.readFileSync(fx,'utf8'),plan,extra||{}]);await pg.waitForTimeout(250)};
  await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
  await boot(PLAN);
  let t=await pg.evaluate(()=>{const c=document.getElementById('payc');return c?c.innerText:''});
  ok(/Подписка/.test(t)&&/290\s₽/.test(t)&&/490\s₽/.test(t)&&/2\s390\s₽/.test(t)&&/790\s₽/.test(t),`${w}px: карточка «Подписка» с ценой основателя и зачёркнутой обычной`,t.slice(0,160));
  ok(/бета — всё открыто бесплатно/.test(t)&&/Цена основателя/.test(t)&&/оферту/.test(t)&&/Продлевать подписку автоматически/.test(t),`${w}px: бета бесплатна, оферта, галочка автопродления`);
  const ov=await pg.evaluate(()=>{const c=document.getElementById('payc');return c.scrollWidth<=c.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1});ok(ov,`${w}px: карточка не вылезает за экран`);
  // выбрать месяц с автопродлением
  await pg.evaluate(()=>payGo('month'));await pg.waitForURL(/yk\.test/,{timeout:4000}).catch(()=>{});
  ok(/yk\.test\/pay/.test(pg.url()),`${w}px: «Месяц» открывает форму ЮKassa`,pg.url());
  await pg.goBack();await pg.waitForTimeout(300);
  // возврат с формы: ?pay=done
  await pg.goto('file://'+path.resolve(file)+'?pay=done');await pg.waitForTimeout(200);
  await boot(PLAN);await pg.waitForTimeout(400);await pg.evaluate(()=>{PAYCK=0;payPoll(1)});await pg.waitForTimeout(400);
  ok((await AL()).some(a=>/Оплата прошла 🎉 Подписка до/.test(a)),`${w}px: после возврата — «Оплата прошла» и срок`,(await AL()).join(' | '));
  t=await pg.evaluate(()=>{render();return document.getElementById('payc').innerText});
  ok(/Подписка на месяц до/.test(t)&&/Автопродление включено \(Bank card \*4444\)/.test(t)&&/Продлить на месяц/.test(t),`${w}px: статус подписки и автопродления`,t.slice(0,200));
  ok(await pg.evaluate(()=>!localStorage.getItem('tmm_pid')),`${w}px: номер платежа после проверки забыт`);
  if(w===390){
   await pg.evaluate(()=>payAuto(0));await pg.waitForTimeout(200);
   t=await pg.evaluate(()=>document.getElementById('payc').innerText);ok(/Автопродление выключено/.test(t),'«Отключить» выключает автопродление (с подтверждением)',t.slice(0,160));
   // без галочки — autopay:false; пасс — без автопродления
   await boot(PLAN);await pg.evaluate(()=>{NOURL=1;PAYA=false;payGo('year')});await pg.waitForTimeout(300);
   let L=await pg.evaluate(()=>CALLS.filter(x=>x[1]==='/api/pay').map(x=>x[2]));ok(L[0]&&L[0].plan==='year'&&L[0].autopay===false,'без галочки — оплата без автопродления',JSON.stringify(L));
   await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(200);await boot(PLAN);await pg.evaluate(()=>{NOURL=1;PAYA=true;payGo('pass')});await pg.waitForTimeout(300);
   L=await pg.evaluate(()=>CALLS.filter(x=>x[1]==='/api/pay').map(x=>x[2]));ok(L[0]&&L[0].plan==='pass'&&L[0].autopay===false,'релиз-пасс — всегда без автопродления',JSON.stringify(L));
   await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(200);
   // отменённый платёж в фоне — молча, при возврате — с сообщением
   await pg.evaluate(()=>{const e=document.getElementById('toast');if(e)e.textContent=''});await boot(PLAN);await pg.evaluate(()=>{localStorage.setItem('tmm_pid','pay_2');window.CK='canceled';payPoll()});await pg.waitForTimeout(300);
   ok(!(await AL()).filter(x=>/не прошла/.test(x)).length&&await pg.evaluate(()=>!localStorage.getItem('tmm_pid')),'брошенный платёж в фоне забывается молча',(await AL()).join('|'));
   await pg.evaluate(()=>{localStorage.setItem('tmm_pid','pay_3');payPoll(1)});await pg.waitForTimeout(300);ok((await AL()).some(a=>/не прошла/.test(a)),'при возврате с формы — «Оплата не прошла»');
   await pg.evaluate(()=>{window.CK='pending';localStorage.setItem('tmm_pid','pay_4');payPoll(1)});await pg.waitForTimeout(300);ok((await AL()).some(a=>/ещё обрабатывается/.test(a))&&await pg.evaluate(()=>!!localStorage.getItem('tmm_pid')),'платёж в обработке — номер остаётся до подтверждения');
   await pg.evaluate(()=>{localStorage.removeItem('tmm_pid');window.CK=''});
   // ЮKassa не подключена / нет входа через Telegram — карточки нет
   await boot(Object.assign({},PLAN,{enabled:false}));ok(await pg.evaluate(()=>!document.getElementById('payc')),'без ЮKassa на сервере карточки нет');
   await pg.evaluate(()=>{AU.cur=null});await boot(PLAN,{noLogin:1});ok(await pg.evaluate(()=>!document.getElementById('payc')),'без входа через Telegram карточки нет');
   // обычный пользователь (не основатель) — без зачёркнутой цены
   await boot(Object.assign({},PLAN,{prices:{month:490,year:3990,pass:790,founder:false,regular:{month:490,year:3990,pass:790}}}));t=await pg.evaluate(()=>document.getElementById('payc').innerText);
   ok(/490\s₽/.test(t)&&!/Цена основателя/.test(t)&&!/290/.test(t),'не основатель: обычные цены');
   // возврат в Safari без приложения (нет номера платежа) — объясняем, куда вернуться
   await pg.evaluate(()=>{const e=document.getElementById('toast');if(e)e.textContent=''});await pg.goto('file://'+path.resolve(file)+'?pay=done');await pg.waitForTimeout(200);await pg.evaluate(()=>{AU.cur=null;payBack()});await pg.waitForTimeout(600);
   ok((await AL()).some(a=>/Вернись в приложение ТММ/.test(a)),'возврат без приложения: подсказка вернуться в ТММ',(await AL()).join('|'));
  }
  ok(!errs.length,`${w}px: без ошибок JS`,errs.join('; '));
  await ctx.close()}
 await b.close();console.log(bugs?`Итого ошибок: ${bugs}`:'Все проверки пройдены');process.exitCode=bugs?1:0})();
