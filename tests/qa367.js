// QA367: вернувшийся пользователь (данные уже в localStorage) — первый показ без «Что-то сломалось»; зона «он/она» в профиле.
// Ловит ошибки порядка объявлений (TDZ) на первом render() — тесты, которые кладут состояние ПОСЛЕ загрузки, их не видят.
// node qa367.js tmm.html fixtures/profile_v132.json
const {chromium,devices}=require('playwright');const fs=require('fs');let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+d:''))}};
(async()=>{const b=await chromium.launch();const fx=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
for(const [w,h] of [[390,844],[320,568],[1366,768]]){const ctx=await b.newContext({viewport:{width:w,height:h}});
 await ctx.addInitScript(F=>{try{if(!localStorage.getItem('tmm_auth')){localStorage.setItem('tmm_auth',JSON.stringify({cur:'t@t.ru',acc:{'t@t.ru':{pv:['email']}}}));localStorage.setItem('tmm2:t@t.ru',JSON.stringify(F.S))}}catch(e){}},fx);
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto('file://'+require('path').resolve(process.argv[2]));await pg.waitForTimeout(1000);
 const t=await pg.evaluate(()=>document.getElementById('app').innerText);
 ok(!errs.length,w+'px: загрузка с сохранёнными данными без ошибок JS',errs.join('|'));ok(!/Что-то сломалось/.test(t)&&/Привет/.test(t),w+'px: вместо «Что-то сломалось» — главная');
 await pg.evaluate(()=>{go('more')});await pg.waitForTimeout(300);
 const r=await pg.evaluate(()=>{if(typeof prEd395==='function')prEd395();return [...document.querySelectorAll('#app a[role=button]')].filter(a=>/^(он|она)$/.test(a.innerText.trim())).map(a=>{const i=a.querySelector('i').getBoundingClientRect();return Math.round(i.width)+'x'+Math.round(i.height)})});
 ok(r.length===2&&r.every(s=>+s.split('x')[1]>=40&&+s.split('x')[0]>=30),w+'px: зона касания «он/она» ≥ 30×40',JSON.stringify(r));await ctx.close()}
console.log(bugs?'BUGS '+bugs:'ALL OK');await b.close();process.exit(bugs?1:0)})();
