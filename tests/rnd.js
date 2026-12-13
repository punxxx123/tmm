const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const F=JSON.parse(fs.readFileSync('fixtures/profile_v132.json','utf8'));let tot=0,allerr=[],bad=[];
for(const [name,N,seed] of [['fixture',1800,3],['fresh',1800,4]]){const ctx=await b.newContext({viewport:{width:390,height:844},timezoneId:'Europe/Moscow',hasTouch:true,isMobile:true});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
if(name==='fixture')await pg.addInitScript(F=>{try{if(!localStorage.getItem('tmm_auth')){localStorage.setItem('tmm_auth',JSON.stringify({cur:'t@t.ru',acc:{'t@t.ru':{pv:['email']}}}));localStorage.setItem('tmm2:t@t.ru',JSON.stringify(F.S))}}catch(e){}},F);
else await pg.addInitScript(()=>{try{if(!localStorage.getItem('tmm_auth'))localStorage.setItem('tmm_auth',JSON.stringify({cur:'n@t.ru',acc:{'n@t.ru':{pv:['email']}}}))}catch(e){}});
await pg.goto('file:///home/claude/qa/tmm.html');await pg.waitForTimeout(400);let s=seed;const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};
for(let i=0;i<N;i++){try{const r=await pg.evaluate(rv=>{const els=[...document.querySelectorAll('button,[onclick],.chip,.tc,.t,input[type=checkbox]')].filter(e=>{const r=e.getBoundingClientRect();return typeof e.click==='function'&&r.width>0&&r.height>0&&!e.disabled&&!/Выйти из аккаунта|Удалить всё|Стереть/.test(e.innerText||'')});if(!els.length)return 0;const e=els[Math.floor(rv*els.length)];e.click();return 1},rnd());tot++;
if(i%80===0){const c=await pg.evaluate(()=>{const t=document.body.innerText;return{u:(t.match(/undefined|NaN|\bnull\b/g)||[]).length,hs:document.documentElement.scrollWidth>innerWidth+1}});if(c.u||c.hs)bad.push(name+i+JSON.stringify(c))}
}catch(e){errs.push('drv:'+e.message.slice(0,80))}
if(i%200===0){await pg.evaluate(()=>{window.scrollTo(0,0)}).catch(()=>{})}}
console.log(name,'clicks',N,'errors',errs.length,[...new Set(errs)].slice(0,5));allerr.push(...errs);await ctx.close()}
console.log('TOTAL',tot,'bad',bad.slice(0,6));await b.close()})();
