// Напоминания в Telegram (v205): карточка в Профиле, настройки уходят на сервер, пояс из телефона, пример.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const [file,fx]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+d:''))}};
(async()=>{const b=await chromium.launch(fs.existsSync('/opt/pw-browsers/chromium')?{executablePath:'/opt/pw-browsers/chromium'}:{});
 for(const [w,h,mob] of [[390,844,true],[1366,768,false]]){
 const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:mob,hasTouch:mob,timezoneId:'Asia/Novosibirsk'});await ctx.addInitScript(()=>{window.TMM_API='https://api.test'});
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>{window.__al=d.message();d.dismiss()});let lastAlert='';pg.on('dialog',d=>{lastAlert=d.message()});
 await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
 await pg.evaluate(f=>{window.CALLS=[];window.SRV={enabled:true,hour:10,evening:true,tz:'Europe/Moscow'};api=async(m,p,body,tok)=>{CALLS.push([m,p,body,tok]);if(p==='/api/remind'&&m==='GET')return{st:200,b:Object.assign({},SRV)};if(p==='/api/remind'&&m==='PUT'){if(body.hour!==undefined&&(body.hour<6||body.hour>22))return{st:400,b:{error:'bad_hour',message:'Час — от 6 до 22'}};Object.assign(SRV,body);return{st:200,b:Object.assign({},SRV)}}if(p==='/api/remind/test')return{st:200,b:{ok:true}};return{st:200,b:{}}};
  const d=JSON.parse(f);AU.cur='tg:1';AU.acc['tg:1']={pv:['tg'],tok:'TOK'};S=d.S;S.hn={rel:1,grid:1,tasks:1,prof:1,stat:1};ob=0;mod='';go('more');pgGo('set')},fs.readFileSync(fx,'utf8'));
 await pg.waitForTimeout(400);
 let r=await pg.evaluate(()=>({t:(document.getElementById('remc')||{}).innerText||'',calls:CALLS.filter(c=>/remind/.test(c[1])),srv:SRV}));
 ok(/Напоминания в Telegram/.test(r.t)&&/Утром в/.test(r.t)&&/20:00/.test(r.t)&&/Прислать пример/.test(r.t),`${w}: в Профиле карточка «Напоминания в Telegram» с часом, вечером и примером`,r.t.slice(0,160));
 ok(r.calls.some(c=>c[0]==='GET'&&c[3]==='TOK')&&r.srv.tz==='Asia/Novosibirsk',`${w}: настройки загружены с сервера, часовой пояс телефона отправлен`,JSON.stringify(r.calls.map(c=>c[0]+' '+JSON.stringify(c[2]))));
 ok(/Asia\/Novosibirsk/.test(await pg.evaluate(()=>document.getElementById('remc').innerText)),`${w}: в карточке показан пояс телефона`);
 await pg.selectOption('#remc select','8');await pg.waitForTimeout(150);ok(await pg.evaluate(()=>SRV.hour===8&&RM.hour===8),`${w}: смена часа сохраняется на сервере`);
 await pg.evaluate(()=>{[...document.querySelectorAll('#remc input[type=checkbox]')][1].click()});await pg.waitForTimeout(150);ok(await pg.evaluate(()=>SRV.evening===false),`${w}: вечернее напоминание выключается`);
 await pg.evaluate(()=>document.querySelector('#remc .ghost').click());await pg.waitForTimeout(150);ok(await pg.evaluate(()=>CALLS.some(c=>c[1]==='/api/remind/test')),`${w}: «Прислать пример» зовёт сервер`);
 await pg.evaluate(()=>{document.querySelector('#remc input[type=checkbox]').click()});await pg.waitForTimeout(150);r=await pg.evaluate(()=>({srv:SRV.enabled,t:document.getElementById('remc').innerText}));ok(r.srv===false&&/Выключены/.test(r.t)&&!/Утром в/.test(r.t),`${w}: выключение — сервер и карточка`,JSON.stringify(r));
 await pg.evaluate(()=>{SRV.enabled=true;api=async()=>({st:500,b:{message:'сбой'}});document.querySelector('#remc input[type=checkbox]').click()});await pg.waitForTimeout(200);ok(await pg.evaluate(()=>RM.enabled===false),`${w}: ошибка сервера — переключатель возвращается назад`);
 const ox=await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);ok(ox,`${w}: нет прокрутки вбок`);
 ok(!errs.length,`${w}: без ошибок JS`,errs.join('; '));await ctx.close()}
 // без входа через Telegram — прежняя карточка
 const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(200);
 const t=await pg.evaluate(f=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=d.S;ob=0;mod='';go('more');pgGo('set');return document.getElementById('app').innerText},fs.readFileSync(fx,'utf8'));
 ok(/Напоминания\n/.test(t)&&/через Telegram-бота/.test(t)&&!/Напоминания в Telegram/.test(t),'без входа через Telegram — карточка уведомлений браузера с подсказкой про бота');await ctx.close();
 await b.close();console.log(bugs?`\nИтого ошибок: ${bugs}`:'\nВсе проверки пройдены');process.exitCode=bugs?1:0})();
