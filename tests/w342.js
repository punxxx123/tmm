// v342: память настроек по треку, живой предпросмотр, зоны TikTok, фото в ритм, «Опубликовать». node w342.js tmm.html fixture.json fake.json beat.wav cover.png p1.png p2.png
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [file,fx,fake,wav,cov,p1,p2]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+String(d).slice(0,400):''))}};
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const pg=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.dismiss());await pg.goto('file://'+path.resolve(file)+'?dev=1');await pg.waitForTimeout(300);
 await pg.evaluate(([f,fk,cv])=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=d.S;ob=0;mod='';const F=JSON.parse(fk);window.VM_FAKE_AAC={sr:48000,ch:2,desc:new Uint8Array(F.desc),s:F.s.map(x=>new Uint8Array(x))};const p=P();p.releases.push({id:'rv',name:'2026',date:add(today(),10),type:'Сингл',vp:['TikTok'],cover:cv});go('tasks');p.tasks.push({id:'tl',rid:'rv',vf:'lyric',title:'Лирик-видео',type:'video',date:today(),ph:'pre',pl:['TikTok'],hint:'x',done:false});vkOpen('tl')},[fs.readFileSync(fx,'utf8'),fs.readFileSync(fake,'utf8'),'data:image/png;base64,'+fs.readFileSync(cov).toString('base64')]);
 await pg.setInputFiles('input[accept^="audio"]',wav);await pg.waitForFunction(()=>VK.buf,null,{timeout:10000});
 // 1 память
 await pg.evaluate(()=>{VK.own='Раз два три\nЧетыре пять';VK.times=[0.6,5.2];VK.hook='Мой хук';VK.hc='y';VK.sts=[5,7];VK.st=5;VK.fnt='cav';VK.efx='film';VK.inc='Ты спишь?';VK.to='Лиза';VK.off=12.5;render()});await pg.waitForTimeout(1200);
 await pg.evaluate(()=>{vkBack()});await pg.waitForTimeout(400);ok(await pg.evaluate(()=>{const r=P().releases.find(x=>x.id==='rv');return !!(r.vk&&r.vk.hook==='Мой хук'&&r.vk.times.length===2)}),'настройки сохранены в релизе');
 await pg.evaluate(()=>{mod='';VK=null;vkOpen('tl')});await pg.waitForFunction(()=>VK&&VK.buf,null,{timeout:10000});await pg.waitForTimeout(600);
 let r=await pg.evaluate(()=>({own:VK.own,times:VK.times,hook:VK.hook,hc:VK.hc,sts:VK.sts,fnt:VK.fnt,efx:VK.efx,inc:VK.inc,to:VK.to,off:VK.off,t:document.getElementById('app').innerText}));
 ok(r.own==='Раз два три\nЧетыре пять'&&JSON.stringify(r.times)==='[0.6,5.2]'&&r.hook==='Мой хук'&&r.hc==='y'&&JSON.stringify(r.sts)==='[5,7]'&&r.fnt==='cav'&&r.efx==='film'&&r.inc==='Ты спишь?'&&r.to==='Лиза'&&r.off===12.5,'при новом открытии всё восстановлено (строки, тапы, отрезок, хук, форматы, оформление, входящее)',JSON.stringify(Object.assign({},r,{t:0})));
 ok(/Настройки прошлой сборки для этого трека восстановлены/.test(r.t),'есть отметка о восстановлении');
 // 2 живой предпросмотр
 await pg.evaluate(()=>{VK.sts=[0];VK.st=0;VK.hook='';VK.efx='no';VK.fnt='sys';render()});await pg.click('#vkpvb');await pg.waitForTimeout(300);ok(await pg.evaluate(()=>!!VKPP&&document.getElementById('vkpvb').textContent==='■ Стоп'),'«▶ Проиграть» — играет, кнопка «Стоп»');
 const fr=async()=>pg.evaluate(()=>{const c=document.getElementById('vkpv');return c.toDataURL().length+':'+c.getContext('2d').getImageData(0,0,270,480).data.reduce((a,x,i)=>i%97?a:a+x,0)});const f1=await fr();await pg.waitForTimeout(1500);const f2=await fr();ok(f1!==f2,'кадры предпросмотра меняются (движение)');
 await pg.click('#vkpvb');await pg.waitForTimeout(200);ok(await pg.evaluate(()=>!VKPP),'«Стоп» останавливает');
 // 3 зоны
 ok(await pg.evaluate(()=>!/Зоны TikTok/.test(document.getElementById('app').innerHTML)),'кнопки «Зоны TikTok» нет (убрана в v352)');
 // 4 ритм
 await pg.evaluate(()=>{VK.bg='own';VK.sz=0;render()});await pg.setInputFiles('input[accept="image/*,video/*"]',[p1,p2,cov]);await pg.waitForFunction(()=>VK.om&&VK.om.n===3,null,{timeout:10000});
 const t=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Смена фото:/.test(t)&&/в ритм/.test(t),'переключатель «в ритм / равномерно»');
 const C=await pg.evaluate(()=>vkCuts());ok(C.length>=5&&C.every(c=>Math.abs(c-Math.round(c*2)/2)<0.08),'смены фото подтянуты к долям (биты каждые 0,5 с)',JSON.stringify(C));
 await pg.click('text=🎬 Собрать');await pg.waitForFunction(()=>!VK.busy&&(VK.res||VK.err),null,{timeout:300000});ok(await pg.evaluate(()=>!VK.err&&VK.res3.length===1),'сборка со своими фото в ритм',await pg.evaluate(()=>VK.err));
 // 5 опубликовать
 const t2=await pg.evaluate(()=>document.getElementById('app').innerText);ok(!/Опубликовать/.test(t2)&&/💾 Сохранить видео/.test(t2)&&/Вставить ссылку в задачу/.test(t2),'«Сохранить» и «Вставить ссылку в задачу»');
 await pg.evaluate(()=>{window.__sh=null;navigator.canShare=()=>true;navigator.share=async d=>{window.__sh=d.files&&d.files[0]?{n:d.files[0].name,t:d.files[0].type,sz:d.files[0].size}:null}});await pg.click('text=💾 Сохранить видео');await pg.waitForTimeout(400);r=await pg.evaluate(()=>window.__sh);ok(r&&r.t==='video/mp4'&&r.sz>10000&&/\.mp4$/.test(r.n),'«Сохранить видео» отдаёт mp4 (раньше v342 затёр сохранение)',JSON.stringify(r));
 await pg.click('text=🔗 Вставить ссылку в задачу');await pg.waitForTimeout(600);r=await pg.evaluate(()=>({tab,link:/class="ml"|ссылк/i.test(String(mod))}));ok(r.tab==='tasks'&&r.link,'переход к вставке ссылки в задаче',JSON.stringify(r));
 ok(!errs.length,'без ошибок JS',errs.join(';'));await b.close();console.log(bugs?'Итого ошибок: '+bugs:'Все проверки пройдены');process.exitCode=bugs?1:0})();
