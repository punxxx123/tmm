// v363: «Живой фон» вместо «Атмосферы» — 9 категорий × 10, превью, сборка. node w363.js tmm.html fixture.json fake.json track.wav [shot.png]
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [file,fx,fake,wav,shot]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+String(d).slice(0,400):''))}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+path.resolve(file)+'?dev=1');await pg.waitForTimeout(300);
 await pg.evaluate(([f,fk])=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['tg'],tok:'T'};S=d.S;ob=0;mod='';const F=JSON.parse(fk);window.VM_FAKE_AAC={sr:48000,ch:2,desc:new Uint8Array(F.desc),s:F.s.map(x=>new Uint8Array(x))};window.__net=[];api=async(m,p)=>{__net.push(p);return {st:200,b:{}}};
  const p=P();p.releases.push({id:'rv',name:'2026',date:add(today(),10),type:'Сингл',vp:['TikTok']});p.tasks.push({id:'tl',rid:'rv',vf:'lyric',title:'x',type:'video',date:today(),ph:'pre',pl:['TikTok'],hint:'x',done:false});vkOpen('tl')},[fs.readFileSync(fx,'utf8'),fs.readFileSync(fake,'utf8')]);
 await pg.setInputFiles('input[accept^="audio"]',wav);await pg.waitForFunction(()=>VK.buf,null,{timeout:20000});await pg.evaluate(()=>{VK.own='Она такая клёвая\nУ нас осталось пять сигарет';VK.sts=[0];VK.st=0;render()});
 let h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(!/Атмосфера/.test(h)&&/Живой фон/.test(h),'«Атмосферы» нет, есть «Живой фон»');
 await pg.click('text=Живой фон');h=await pg.evaluate(()=>document.getElementById('app').innerText);
 ok(['Лоу-фай','Ночной город','Тачки','Неон','Клуб','Дождь','Снег'].every(x=>h.includes(x))&&await pg.evaluate(()=>FXCAT.length===7),'7 категорий (v375: VHS и «Плёнка» — эффекты, «Аниме» → «Лоу-фай»)');
 ok(await pg.evaluate(()=>FXCAT.every(c=>c[2].length===10)),'по 10 вариантов в каждой');
 await pg.waitForFunction(()=>[...document.querySelectorAll('img[data-fx]')].every(i=>i.src&&i.src.startsWith('data:')),null,{timeout:15000});ok(true,'превью вариантов нарисованы');
 // все 90 рисуются без ошибок и не чёрные
 const bad=await pg.evaluate(()=>{const out=[];for(const C of FXCAT)C[2].forEach((P,i)=>{try{const G=tmFxMake(C[0]+':'+i,null);G.draw(1.7,0.5);const d=G.cv.getContext('2d').getImageData(0,0,720,1280).data;let n=0;for(let k=0;k<d.length;k+=4*997)if(d[k]+d[k+1]+d[k+2]>40)n++;if(n<15)out.push(C[0]+':'+i+' тёмный '+n);const a=G.cv.getContext('2d').getImageData(0,0,720,1280).data;G.draw(2.3,0.5);const b2=G.cv.getContext('2d').getImageData(0,0,720,1280).data;let df=0;for(let k=0;k<a.length;k+=4*509)df+=Math.abs(a[k]-b2[k]);if(df<200)out.push(C[0]+':'+i+' не двигается '+df)}catch(e){out.push(C[0]+':'+i+' '+e.message)}});return out});ok(!bad.length,'все 90 фонов рисуются, видны и двигаются',bad.join('; '));
 await pg.click('text=Клуб');await pg.click('button[aria-label="Лазеры"]');h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Фон: Клуб · Лазеры/.test(h)&&await pg.evaluate(()=>VK.fx==='club:1'&&VK.bg==='fx'),'выбор «Клуб · Лазеры»');
 const pv=await pg.evaluate(()=>{vkPv();const c=document.getElementById('vkpv'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let gr=0;for(let i=0;i<d.length;i+=4*7)if(d[i+1]>120&&d[i]<120)gr++;return gr});ok(pv>20,'в предпросмотре зелёные лазеры',pv);
 ok(await pg.evaluate(()=>{const p=vkColPal();return p.acc==='#2bff6a'}),'цвета плашки берутся из фона');
 if(shot){await pg.evaluate(()=>{const e=document.querySelector('.tmfxg');e&&e.scrollIntoView({block:'center'})});await pg.waitForTimeout(400);await pg.screenshot({path:shot})}
 await pg.evaluate(()=>vkBuild(0));await pg.waitForFunction(()=>!VK.busy,null,{timeout:300000});const r=await pg.evaluate(()=>({e:VK.err,n:(VK.res3||[]).length,sz:VK.res3&&VK.res3[0]&&VK.res3[0].blob.size}));ok(!r.e&&r.n>=1&&r.sz>50000,'ролик с живым фоном собран',JSON.stringify(r));
 {const n=await pg.evaluate(()=>__net.filter(p=>/stock/.test(p)));ok(!n.length,'никаких запросов к стокам',n.join(','))}
 ok(await pg.evaluate(()=>{const k=VKKEEP.includes('fx');return k}),'выбор фона запоминается для трека');
 // старое состояние «Атмосфера» → обложка
 ok(await pg.evaluate(()=>{VK.bg='atm';vkOpen('tl');return VK.bg!=='atm'}),'старый выбор «Атмосфера» сбрасывается');
 ok(/версия 3(6[3-9]|[7-9]\d)/.test(await pg.evaluate(()=>document.getElementById('app').innerText)),'версия 363');ok(!errs.length,'без ошибок JS',errs.join('|'));
 console.log(bugs?'BUGS '+bugs:'ALL OK');await b.close();process.exit(bugs?1:0)})();
