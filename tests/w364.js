// v364: «Видео за минуту» для всех, владелец — как все. node w364.js tmm.html fixture.json track.wav
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [file,fx,wav]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+String(d).slice(0,300):''))}};
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
 await pg.evaluate(f=>{localStorage.setItem('tmm_adm','1');const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['tg'],tok:'T'};S=d.S;ob=0;mod='';const p=P();const rv=p.releases.find(r=>r.date>today());p.tasks.push({id:'tl',rid:rv.id,vf:'lyric',title:'Лирик-видео',type:'video',date:today(),ph:'pre',pl:['TikTok'],hint:'x',done:false});taskOpen('tl');window.__m=String(mod||'');mod='';vkOpen('tl')},fs.readFileSync(fx,'utf8'));
 ok(await pg.evaluate(()=>!tgDev()),'обычный пользователь (не dev)');
 ok(await pg.evaluate(()=>/vkOpen\(/.test(__m)&&/Сделать в ТММ/.test(__m)),'в задаче «Лирик-видео» есть «Сделать в ТММ» у всех');
 let h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/1\. Трек/.test(h)&&!/только тебе/.test(h),'экран видео открывается, без «видно только тебе»',h.slice(0,200));
 ok(/версия 3(6[4-9]|[7-9]\d)/.test(h),'версия в шапке');
 await pg.evaluate(()=>{pgr=null;tab='more';sub=null;render()});h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(!/Этап 0|проверка/.test(h),'в профиле нет прототипа «Этап 0» даже у админа');
 ok(await pg.evaluate(()=>WNV>=364&&WN.some(x=>x[1]==='Видео за минуту')),'«Что нового»: Видео за минуту');
 // браузер без WebCodecs
 await pg.evaluate(()=>{pgr='vmk';render()});await pg.setInputFiles('input[accept^="audio"]',wav);await pg.waitForFunction(()=>VK.buf,null,{timeout:20000});
 await pg.evaluate(async()=>{window.VideoEncoder=undefined;await vkBuild(0)});h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/браузер не умеет собирать видео/.test(h)&&await pg.evaluate(()=>!VK.busy),'без WebCodecs — понятная ошибка, не зависает');
 ok(!errs.length,'без ошибок JS',errs.join('|'));console.log(bugs?'BUGS '+bugs:'ALL OK');await b.close();process.exit(bugs?1:0)})();
