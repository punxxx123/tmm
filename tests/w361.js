// v361: «Атмосфера» — поиск фонов через сервер, выбор, сборка с видео-фоном. node w361.js tmm.html fixture.json fake.json track.wav own.webm cover.png [out.png]
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [file,fx,fake,wav,own,cov,shot]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+String(d).slice(0,500):''))}};
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 const OWN=fs.readFileSync(own),COV=fs.readFileSync(cov);
 await ctx.route('https://cdn.test/**',r=>{const u=r.request().url();if(u.endsWith('.webm'))return r.fulfill({status:200,body:OWN,headers:{'content-type':'video/webm','access-control-allow-origin':'*'}});return r.fulfill({status:200,body:COV,headers:{'content-type':'image/png','access-control-allow-origin':'*'}})});
 await pg.goto('file://'+path.resolve(file)+'?dev=1');await pg.waitForTimeout(300);
 await pg.evaluate(([f,fk])=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['tg'],tok:'T'};S=d.S;ob=0;mod='';const F=JSON.parse(fk);window.VM_FAKE_AAC={sr:48000,ch:2,desc:new Uint8Array(F.desc),s:F.s.map(x=>new Uint8Array(x))};
  window.__q=[];api=async(m,p,body,tok)=>{if(p.startsWith('/api/stock')){__q.push({p,tok});const pg=+(new URL('http://x'+p).searchParams.get('page'));return {st:200,b:{ok:true,more:pg<2,items:[0,1,2].map(i=>({id:'c'+pg+i,kind:'video',w:1080,h:1920,dur:11,thumb:'https://cdn.test/t'+i+'.png',poster:'https://cdn.test/p'+i+'.png',src:'https://cdn.test/v'+i+'.webm',title:'Rain '+i}))}}}return {st:200,b:{}}};
  const p=P();p.releases.push({id:'rv',name:'2026',date:add(today(),10),type:'Сингл',vp:['TikTok']});p.tasks.push({id:'tl',rid:'rv',vf:'lyric',title:'x',type:'video',date:today(),ph:'pre',pl:['TikTok'],hint:'x',done:false});vkOpen('tl')},[fs.readFileSync(fx,'utf8'),fs.readFileSync(fake,'utf8')]);
 await pg.setInputFiles('input[accept^="audio"]',wav);await pg.waitForFunction(()=>VK.buf,null,{timeout:20000});await pg.evaluate(()=>{VK.own='Она такая клёвая\nУ нас осталось пять сигарет';VK.sts=[0];VK.st=0;render()});
 let h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Атмосфера/.test(h)&&!/следующим шагом/.test(h),'в «Фоне» есть «Атмосфера», старой заглушки нет');
 await pg.click('text=Атмосфера');h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Дождь/.test(h)&&/Плёнка/.test(h)&&/Видео: Coverr/.test(h)&&/в ролике подписи не будет/.test(h),'настроения и одна строка про Coverr');
 await pg.click('text=Дождь');await pg.waitForFunction(()=>(VK.atmR||[]).length===3,null,{timeout:5000});let q=await pg.evaluate(()=>__q[0]);ok(/kind=video&q=rain&page=1/.test(q.p)&&q.tok==='T','запрос на сервер с токеном',JSON.stringify(q));
 ok(await pg.evaluate(()=>document.querySelectorAll('#app button[aria-label^="Rain"]').length===3),'3 превью');
 await pg.evaluate(()=>tmAtmSearch(VK.atmQ,1));await pg.waitForFunction(()=>(VK.atmR||[]).length===6,null,{timeout:5000});ok(await pg.evaluate(()=>!document.body.innerText.includes('\nЕщё\n')||!VK.atmM),'«Ещё» догружает и пропадает на последней странице');
 await pg.click('button[aria-label="Rain 1"] >> nth=0');await pg.waitForFunction(()=>VK.atmV&&VK.atmV.vid,null,{timeout:20000});ok(await pg.evaluate(()=>VK.bg==='atm'&&VK.atm.id==='c11'&&/Фон выбран/.test(document.body.innerText)),'выбор: видео загружено, «✓ Фон выбран»');
 // превью рисует кадр фона
 const pv=await pg.evaluate(()=>{vkPv();const c=document.getElementById('vkpv');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=40)if(d[i]+d[i+1]+d[i+2]>30)n++;return n});ok(pv>50,'предпросмотр с фоном',pv);
 // сборка
 await pg.evaluate(()=>vkBuild(0));await pg.waitForFunction(()=>!VK.busy,null,{timeout:300000});const r=await pg.evaluate(()=>({e:VK.err,n:(VK.res3||[]).length,sz:VK.res3&&VK.res3[0]&&VK.res3[0].blob.size}));ok(!r.e&&r.n>=1&&r.sz>50000,'ролик с фоном «Атмосфера» собран',JSON.stringify(r));
 // без входа
 await pg.evaluate(()=>{AU.acc['t@t.ru']={pv:['email']};VK.atmR=[];tmAtmSearch('smoke')});await pg.waitForTimeout(200);ok(/tvoymuzmanager\.ru после входа через Telegram/.test(await pg.evaluate(()=>document.body.innerText)),'без входа — понятная подсказка');
 // память выбора
 await pg.evaluate(()=>vkSaveCfg());ok(await pg.evaluate(()=>{const v=P().releases.find(x=>x.id==='rv').vk;return v.bg==='atm'&&v.atm&&v.atm.id==='c11'}),'выбор фона запоминается для трека');
 if(shot){await pg.evaluate(()=>{AU.acc['t@t.ru']={pv:['tg'],tok:'T'};tmAtmSearch('rain')});await pg.waitForTimeout(400);const el=await pg.$('#atmq');await el.scrollIntoViewIfNeeded();await pg.screenshot({path:shot})}
 ok(!errs.length,'без ошибок JS',errs.join(';'));await b.close();console.log(bugs?'Итого ошибок: '+bugs:'Все проверки пройдены');process.exitCode=bugs?1:0})();
