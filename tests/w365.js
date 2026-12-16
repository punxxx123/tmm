// v365: звук из видео / записи экрана. node w365.js tmm.html fixture.json scr.mp4 scr.mov vid.webm silent.mp4
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [file,fx,mp4,mov,webm,sil]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+String(d).slice(0,300):''))}};
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
 await pg.evaluate(f=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['tg'],tok:'T'};S=d.S;ob=0;mod='';const p=P();const rv=p.releases.find(r=>r.date>today());p.tasks.push({id:'tl',rid:rv.id,vf:'lyric',title:'Лирик-видео',type:'video',date:today(),ph:'pre',pl:['TikTok'],hint:'x',done:false});vkOpen('tl')},fs.readFileSync(fx,'utf8'));
 let h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/или видео — например, запись экрана/.test(h)&&!/Звук из видео или записи экрана/.test(h),'одна кнопка загрузки: трек или видео (v385)');
 ok(await pg.evaluate(()=>/video\//.test(document.querySelector('input[accept^="audio"]').accept)),'кнопка открывает видео (на iPhone — галерея)');
 const load=async(f)=>{await pg.evaluate(()=>{VK.buf=null;VK.err=''});await pg.setInputFiles('input[accept^="audio"]',f);await pg.waitForFunction(()=>VK.buf||VK.err,null,{timeout:30000});return pg.evaluate(()=>({d:VK.buf&&VK.buf.duration,e:VK.err,n:VK.auN}))};
 let r=await load(webm);ok(r.d>19&&r.d<21&&/звук из видео/.test(r.n),'WebM: звук достан',JSON.stringify(r));
 // путь с разбором MP4 (как когда браузер не может decodeAudioData для видео)
 const aacDec=await pg.evaluate(async()=>{try{return !!(window.AudioDecoder&&(await AudioDecoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:22050,numberOfChannels:1})).supported)}catch(e){return false}});
 const prs=await pg.evaluate((b64)=>{const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const A=vkMp4Aud(u.buffer);return A.smp.length+' '+A.sr+' '+(A.asc?A.asc.length:0)},fs.readFileSync(mov).toString('base64'));ok(prs==='432 22050 5','MOV: дорожка звука найдена (432 пакета AAC)',prs);
 if(aacDec){await pg.evaluate(()=>{const o=AudioContext.prototype.decodeAudioData;AudioContext.prototype.decodeAudioData=function(ab,s,e){const er=new Error('x');if(e)e(er);return Promise.reject(er)}});r=await load(mp4);ok(r.d>19.5&&r.d<20.6,'MP4 без decodeAudioData — достан через разбор и AudioDecoder',JSON.stringify(r))}else console.log('--   в этом Chromium нет AAC-декодера — путь AudioDecoder проверяется на телефоне');
 r=await load(sil);ok(!r.d&&/нет звука|не получилось/i.test(r.e),'видео без звука — понятная ошибка',r.e);
 h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/mp3, wav, m4a или видео/.test(h),'подсказка про видео в ошибке');
 // в память телефона кладём WAV, а не видео
 r=await load(webm);await pg.waitForTimeout(600);const st=await pg.evaluate(async()=>{const x=await vkGet(VK.rid);return x&&x.blob?[x.blob.type,x.blob.size,x.name]:null});ok(st&&st[0]==='audio/wav'&&/звук из видео/.test(st[2]),'в память трека сохранён WAV, не видео',JSON.stringify(st));
 ok(/версия 3(6[5-9]|[7-9]\d)/.test(await pg.evaluate(()=>document.getElementById('app').innerText)),'версия 365');ok(!errs.length,'без ошибок JS',errs.join('|'));
 console.log(bugs?'BUGS '+bugs:'ALL OK');await b.close();process.exit(bugs?1:0)})();
