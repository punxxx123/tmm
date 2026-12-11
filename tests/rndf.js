// случайные нажатия на свежем аккаунте (без эталонного профиля): node rndf.js tmm.html N
const {chromium}=require('playwright');const path=require('path');const file=path.resolve(process.argv[2]||'tmm.html'),N=+process.argv[3]||3000;
(async()=>{const b=await chromium.launch();const errs=[],bad=[];let tot=0;
for(const [seed,setup] of [[4,0],[9,1]]){const ctx=await b.newContext({viewport:{width:390,height:844},timezoneId:'Europe/Moscow',hasTouch:true,isMobile:true});const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.dismiss());
await pg.addInitScript(()=>{try{if(!localStorage.getItem('tmm_auth'))localStorage.setItem('tmm_auth',JSON.stringify({cur:'n@t.ru',acc:{'n@t.ru':{pv:['email']}}}))}catch(e){}});
await pg.goto('file://'+file);await pg.waitForTimeout(400);
if(setup)await pg.evaluate(()=>{S={p:[{id:'a',name:'Дима',genre:'Лоу-фай',role:'ins',xp:0,vn:20,tasks:[],releases:[],stats:[],pnag:1,tour:1,stg:0,pos:{arch:['sage','creator'],face:0,opn:0}}],cur:'a',goal:2,wn:9999};ob=0;flow={name:'Ночь',date:add(today(),30),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['Instagram','ВК'],rd:{trk:0}};mkRel();save();render()});
let s=seed;const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};
for(let i=0;i<N/2;i++){try{await pg.evaluate(rv=>{const els=[...document.querySelectorAll('button,[onclick],.chip,.tc,.t,input[type=checkbox]')].filter(e=>{const r=e.getBoundingClientRect();return typeof e.click==='function'&&r.width>0&&r.height>0&&!e.disabled&&!/Выйти из аккаунта|Удалить всё|Стереть/.test(e.innerText||'')});if(!els.length)return 0;els[Math.floor(rv*els.length)].click();return 1},rnd());tot++;
if(i%80===0){const c=await pg.evaluate(()=>{const t=document.body.innerText;return{u:(t.match(/undefined|NaN|\bnull\b/g)||[]).length,hs:document.documentElement.scrollWidth>innerWidth+1}});if(c.u||c.hs)bad.push(seed+':'+i+JSON.stringify(c))}}catch(e){errs.push('drv:'+e.message.slice(0,80))}}
await ctx.close()}
console.log('TOTAL',tot,'errors',[...new Set(errs)].slice(0,5),'bad',bad.slice(0,5));await b.close()})();
