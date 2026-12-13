#!/usr/bin/env python3
"""ТММ v322 — «Видео за минуту», Этап 0 (владелец 13.12, claude/spec-video-maker.md): прототип сборки
15-сек ролика 1080×1920 со звуком прямо в браузере (Canvas + MediaRecorder), замеры и отчёт.
Видно ТОЛЬКО владельцу: tgDev() (?dev=1) или admin:true из /api/me (ADMIN_TG_IDS на сервере; кэш localStorage tmm_adm —
нужен для iPhone «Домой», где своё хранилище). Бета-тестерам карточки нет. WN не трогаем. Маркер /*TMM-W322*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W322*/' in s: sys.exit('v322 уже накатан')
JS=r"""
/*TMM-W322*/
const VM0={au:null,auN:'',img:null,imgN:'',off:30,busy:0,res:null,wc:null,err:''};
function vmDev(){try{return tgDev()||localStorage.getItem('tmm_adm')==='1'}catch(e){return false}}
function vmAdm(){try{const a=tgAcc();if(!a||!a.tok||window.__vmA)return;window.__vmA=1;api('GET','/api/me',undefined,a.tok).then(r=>{if(!r||r.st!==200)return;const was=localStorage.getItem('tmm_adm')==='1';if(r.b&&r.b.admin)localStorage.setItem('tmm_adm','1');else localStorage.removeItem('tmm_adm');if(was!==(r.b&&!!r.b.admin)&&tab==='more'&&!sub&&!mod)render()}).catch(()=>{})}catch(e){}}
function vmStand(){try{return !!(navigator.standalone||matchMedia('(display-mode: standalone)').matches)}catch(e){return false}}
function vmMimes(){const L=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,mp4a','video/mp4','video/webm;codecs=h264,opus','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];try{return window.MediaRecorder&&MediaRecorder.isTypeSupported?L.filter(m=>MediaRecorder.isTypeSupported(m)):[]}catch(e){return []}}
function vmEnv(){const ua=navigator.userAgent;const dev=/iPhone|iPad/.test(ua)?'iPhone/iPad':/Android/.test(ua)?'Android':/Mac/.test(ua)?'Mac':/Windows/.test(ua)?'Windows':'другое';const br=/YaBrowser/.test(ua)?'Яндекс Браузер':/CriOS|Chrome/.test(ua)&&!/Edg/.test(ua)?'Chrome':/Edg/.test(ua)?'Edge':/Firefox|FxiOS/.test(ua)?'Firefox':/Safari/.test(ua)?'Safari':'?';return {dev,br,st:vmStand(),mr:!!window.MediaRecorder,cs:!!HTMLCanvasElement.prototype.captureStream,mimes:vmMimes(),ua}}
async function vmWC(){try{if(!window.VideoEncoder){VM0.wc='нет';return}const v=await VideoEncoder.isConfigSupported({codec:'avc1.640028',width:1080,height:1920,bitrate:8e6,framerate:30});let a=false;try{a=window.AudioEncoder?(await AudioEncoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:192000})).supported:false}catch(e){}VM0.wc='H.264 1080×1920: '+(v.supported?'да':'нет')+', AAC: '+(a?'да':'нет')}catch(e){VM0.wc='ошибка: '+e.message}}
function vmPick(inp,k){const f=inp.files&&inp.files[0];if(!f)return;if(k==='au'){VM0.au=f;VM0.auN=f.name}else{const im=new Image();im.onload=()=>{VM0.img=im;render()};im.src=URL.createObjectURL(f);VM0.imgN=f.name}render()}
function vmMetro(AC,D){const sr=AC.sampleRate,b=AC.createBuffer(2,Math.ceil(sr*D),sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++){const t=i/sr;d[i]=0.06*Math.sin(2*Math.PI*220*t)*(0.6+0.4*Math.sin(2*Math.PI*0.25*t))}for(let k=0;k*0.5<D;k++){const f=k%4===0?1500:1000,s0=Math.floor(k*0.5*sr);for(let i=0;i<0.04*sr&&s0+i<d.length;i++)d[s0+i]+=0.7*Math.sin(2*Math.PI*f*i/sr)*Math.exp(-i/(0.008*sr))}}return b}
function vmWrap(g,t,w){const W=t.split(' '),L=[];let l='';W.forEach(x=>{const n=l?l+' '+x:x;if(g.measureText(n).width>w&&l){L.push(l);l=x}else l=n});if(l)L.push(l);return L}
const VM0L=['Это проверка ТММ','Собираю ролик прямо в телефоне','Текст идёт под музыку','Если ты это видишь — работает'];
let VM0N=null;function vmNoise(){if(VM0N)return VM0N;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);return VM0N=c}
function vmDraw(g,t,D,lv,beat){const W=1080,H=1920;g.save();g.fillStyle='#0b0b14';g.fillRect(0,0,W,H);
 if(VM0.img){const im=VM0.img,z=1.08+0.10*(t/D)+0.02*lv,s=Math.max(W/im.width,H/im.height)*z,dx=(W-im.width*s)/2+Math.sin(t*0.4)*20,dy=(H-im.height*s)/2;g.drawImage(im,dx,dy,im.width*s,im.height*s);g.fillStyle='rgba(8,8,20,.45)';g.fillRect(0,0,W,H)}
 else{const h=(250+t*6)%360,gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,`hsl(${h},55%,22%)`);gr.addColorStop(1,`hsl(${(h+60)%360},60%,10%)`);g.fillStyle=gr;g.fillRect(0,0,W,H)}
 const r=260+520*lv,rg=g.createRadialGradient(W/2,H*0.58,10,W/2,H*0.58,r);rg.addColorStop(0,`rgba(255,200,90,${0.18+0.5*lv})`);rg.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=rg;g.fillRect(0,0,W,H);
 g.globalAlpha=0.07;g.fillStyle=g.createPattern(vmNoise(),'repeat');g.translate((Math.random()*256)|0,(Math.random()*256)|0);g.fillRect(-256,-256,W+512,H+512);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 if(beat){g.fillStyle='rgba(255,255,255,.85)';g.fillRect(0,0,W,24);g.fillRect(0,H-24,W,24)}
 if(t<2.2){g.globalAlpha=Math.min(1,(2.2-t)/0.4);g.fillStyle='#ffd23f';g.font='800 64px system-ui,-apple-system,sans-serif';g.textAlign='center';vmWrap(g,'Тест ТММ: видео за минуту',W-160).forEach((l,i)=>g.fillText(l,W/2,260+i*78));g.globalAlpha=1}
 const n=VM0L.length,seg=D/n,i=Math.min(n-1,Math.floor(t/seg)),p=(t-i*seg)/seg;g.globalAlpha=Math.min(1,p*5,(1-p)*6+0.2);g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=24;g.font='800 92px system-ui,-apple-system,sans-serif';g.textAlign='center';const L=vmWrap(g,VM0L[i],W-180);L.forEach((l,k)=>g.fillText(l,W/2,H*0.5+(k-(L.length-1)/2)*110));g.shadowBlur=0;g.globalAlpha=1;
 g.fillStyle='rgba(255,255,255,.75)';g.font='600 40px ui-monospace,Menlo,monospace';g.textAlign='left';g.fillText('t='+t.toFixed(2)+'с',60,H-90);g.fillStyle='#ffd23f';g.fillRect(60,H-60,(W-120)*Math.min(1,t/D),10);g.restore()}
async function vmRun(){if(VM0.busy)return;VM0.busy=1;VM0.res=null;VM0.err='';const P=()=>document.getElementById('vm0p'),say=x=>{const e=P();if(e)e.textContent=x};let wl=null;
 try{try{wl=navigator.wakeLock?await navigator.wakeLock.request('screen'):null}catch(e){}
  const D=15,t0=performance.now(),AC=new (window.AudioContext||window.webkitAudioContext)();await AC.resume();say('Готовлю звук…');
  let buf;if(VM0.au){const ab=await VM0.au.arrayBuffer();buf=await new Promise((ok,no)=>AC.decodeAudioData(ab,ok,no))}else buf=vmMetro(AC,D);
  const off=VM0.au?Math.max(0,Math.min(+VM0.off||0,buf.duration-D)):0;
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const g=cv.getContext('2d');vmDraw(g,0,D,0,0);
  const src=AC.createBufferSource();src.buffer=buf;const gn=AC.createGain(),an=AC.createAnalyser();an.fftSize=1024;const dst=AC.createMediaStreamDestination();src.connect(gn);gn.connect(an);gn.connect(dst);gn.connect(AC.destination);
  const vs=cv.captureStream(30),ms=new MediaStream([...vs.getVideoTracks(),...dst.stream.getAudioTracks()]),M=vmMimes(),mime=M[0]||'';
  const rec=new MediaRecorder(ms,mime?{mimeType:mime,videoBitsPerSecond:8e6,audioBitsPerSecond:192e3}:{});const ch=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};const stop=new Promise(r=>rec.onstop=r);
  const tb=new Uint8Array(an.fftSize);let fr=0,last=-1,beat0=-1;const pre=setInterval(()=>{try{vmDraw(g,0,D,0,0)}catch(e){}},33);const rs0=performance.now();await new Promise(r=>{rec.onstart=r;rec.start(500);setTimeout(r,2000)});await new Promise(r=>setTimeout(r,350));clearInterval(pre);VM0.lag=(performance.now()-rs0)/1000;const st=AC.currentTime+0.15;gn.gain.setValueAtTime(0,st);gn.gain.linearRampToValueAtTime(1,st+0.3);gn.gain.setValueAtTime(1,st+D-0.6);gn.gain.linearRampToValueAtTime(0,st+D);src.start(st,off,D);const tr0=performance.now();
  await new Promise(res=>{const f=()=>{const t=AC.currentTime-st;if(t>=D+0.4){res();return}an.getByteTimeDomainData(tb);let s=0;for(let i=0;i<tb.length;i++){const v=(tb[i]-128)/128;s+=v*v}const lv=Math.min(1,Math.sqrt(s/tb.length)*3);const bk=Math.floor(Math.max(0,t)/0.5),beat=!VM0.au&&t>=0&&t-bk*0.5<0.08;vmDraw(g,Math.max(0,Math.min(D,t)),D,lv,beat);fr++;if(fr%15===0)say('Собираю: '+Math.max(0,Math.min(D,t)).toFixed(1)+' из '+D+' с');requestAnimationFrame(f)};requestAnimationFrame(f)});
  const real=(performance.now()-tr0)/1000;rec.stop();await stop;try{src.stop()}catch(e){}ms.getTracks().forEach(x=>x.stop());
  const type=(rec.mimeType||mime||'video/webm').split(';')[0],blob=new Blob(ch,{type:rec.mimeType||type});say('Проверяю файл…');
  const url=URL.createObjectURL(blob);const meta=await new Promise(ok=>{const v=document.createElement('video');v.preload='metadata';v.muted=true;v.playsInline=true;let d=0;const fin=x=>{if(!d){d=1;ok(x)}};v.onloadedmetadata=()=>fin({w:v.videoWidth,h:v.videoHeight,d:v.duration});v.onerror=()=>fin({w:0,h:0,d:0,e:1});setTimeout(()=>fin({w:v.videoWidth||0,h:v.videoHeight||0,d:v.duration||0,to:1}),6000);v.src=url});
  let aud='не проверить';try{const AC2=new (window.AudioContext||window.webkitAudioContext)();const ab=await blob.arrayBuffer();const b2=await new Promise((ok,no)=>AC2.decodeAudioData(ab,ok,no));let pk=0;const c=b2.getChannelData(0);for(let i=0;i<c.length;i+=64)pk=Math.max(pk,Math.abs(c[i]));aud=pk>0.01?'есть ('+b2.duration.toFixed(1)+' с)':'дорожка тихая';AC2.close()}catch(e){aud='не проверить в браузере'}
  AC.close();if(VM0.url)URL.revokeObjectURL(VM0.url);VM0.url=url;VM0.blob=blob;
  VM0.res={type:rec.mimeType||type,size:blob.size,w:meta.w,h:meta.h,dur:meta.d,fps:fr/real,real,total:(performance.now()-t0)/1000,aud,src:VM0.au?'свой трек':'тестовый метроном',lag:VM0.lag||0};
 }catch(e){VM0.err=(e&&e.name?e.name+': ':'')+(e&&e.message||String(e))}
 try{wl&&wl.release()}catch(e){}VM0.busy=0;render()}
function vmExt(){const t=(VM0.res&&VM0.res.type)||'';return /mp4/.test(t)?'mp4':/webm/.test(t)?'webm':'mp4'}
async function vmSave(){if(!VM0.blob)return;const n='tmm_test_'+Date.now()+'.'+vmExt();try{const f=new File([VM0.blob],n,{type:VM0.blob.type.split(';')[0]});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}const a=document.createElement('a');a.href=VM0.url;a.download=n;document.body.appendChild(a);a.click();a.remove()}
function vmRep(){const e=vmEnv(),r=VM0.res;return ['ТММ · Видео за минуту · Этап 0','Версия: '+(typeof WNV!=='undefined'?WNV:'?')+' · '+new Date().toLocaleString('ru-RU'),'Устройство: '+e.dev+' · '+e.br+' · '+(e.st?'с экрана «Домой»':'во вкладке браузера'),'MediaRecorder: '+(e.mr?'есть':'нет')+' · captureStream: '+(e.cs?'есть':'нет'),'Форматы записи: '+(e.mimes.join(', ')||'нет'),'WebCodecs: '+(VM0.wc||'не проверено'),
 r?'Итог: '+r.type+' · '+(r.size/1048576).toFixed(1)+' МБ · '+r.w+'×'+r.h+' · длительность '+(isFinite(r.dur)?r.dur.toFixed(1)+' с':'не видна (Infinity)')+' · кадров/с '+r.fps.toFixed(1)+' · сборка '+r.total.toFixed(1)+' с · звук: '+r.aud+' · источник: '+r.src+' · старт записи '+(r.lag||0).toFixed(2)+' с':'Итог: '+(VM0.err?'ошибка — '+VM0.err:'не собирали'),'UA: '+e.ua].join('\n')}
function vmCopy(){const t=vmRep();try{navigator.clipboard.writeText(t).then(()=>alert('Отчёт скопирован — пришли его в чат разработки'),()=>prompt('Скопируй отчёт',t))}catch(e){prompt('Скопируй отчёт',t)}}
function vm0V(){const e=vmEnv(),r=VM0.res;if(VM0.wc===null){VM0.wc='проверяю…';vmWC().then(()=>{if(pgr==='vm0'&&!VM0.busy)render()})}
 const cod=r&&/mp4/.test(r.type)&&!/vp8|vp9|av01|opus/i.test(r.type),ok=r&&r.w===1080&&r.h===1920&&/есть/.test(r.aud)&&cod;
 return `<button class="ghost" style="width:auto;padding:8px 14px" onclick="pgGo('')">← Профиль</button><h1>🎬 Видео за минуту — проверка</h1>
 <div class="c"><b>Этап 0. Видно только тебе.</b><p class="mut" style="margin:6px 0 0">Проверяем, может ли телефон сам собрать вертикальный ролик 15 сек со звуком. Пока идёт сборка — не сворачивай приложение и не выключай экран (15–20 сек).</p></div>
 <div class="c"><div class="mut" style="font-size:14px">${esc(e.dev)} · ${esc(e.br)} · ${e.st?'с экрана «Домой»':'во вкладке браузера'}<br>Запись: ${e.mr&&e.cs?esc(e.mimes[0]||'формат не найден'):'<b style="color:var(--bad)">не поддерживается</b>'}<br>WebCodecs: ${esc(VM0.wc||'')}</div></div>
 <div class="c"><label>Трек (mp3, wav, m4a) — по желанию<input type="file" accept="audio/*,.mp3,.wav,.m4a" onchange="vmPick(this,'au')"></label><div class="mut" style="font-size:13px;margin:-4px 0 10px">${VM0.auN?'✓ '+esc(VM0.auN):'Без трека соберу на тестовом метрономе: по краям кадра мигают полосы в такт щелчкам — так видно, совпадает ли звук.'}</div>
 ${VM0.au?`<label>С какой секунды трека<input type="number" min="0" step="1" value="${+VM0.off||0}" oninput="VM0.off=+this.value||0"></label>`:''}
 <label>Обложка — по желанию<input type="file" accept="image/*" onchange="vmPick(this,'img')"></label><div class="mut" style="font-size:13px;margin:-4px 0 10px">${VM0.imgN?'✓ '+esc(VM0.imgN):'Без обложки — цветной фон.'}</div>
 <button class="btn" ${VM0.busy?'disabled':''} onclick="vmRun()">${VM0.busy?'Собираю…':'🎬 Собрать 15 сек'}</button><div id="vm0p" class="mut" style="margin-top:8px;min-height:20px"></div></div>
 ${VM0.err?`<div class="c" style="border-color:var(--bad)"><b>Не получилось</b><p class="mut" style="margin:6px 0 0">${esc(VM0.err)}</p></div>`:''}
 ${r?`<div class="c"><video src="${VM0.url}" controls playsinline style="width:100%;max-height:60vh;border-radius:14px;background:#000"></video>
 <p style="margin:10px 0 4px"><b>${ok?'✅ Собралось как нужно':'⚠️ Собралось, но есть вопросы'}</b></p><div class="mut" style="font-size:14px">Формат: ${esc(r.type)}${cod?' ✓':' — для TikTok и Reels нужен MP4 с H.264 и AAC'}<br>Размер кадра: ${r.w}×${r.h}${r.w===1080&&r.h===1920?' ✓':' — нужно 1080×1920'}<br>Длительность: ${isFinite(r.dur)?r.dur.toFixed(1)+' с':'не видна'} · ${(r.size/1048576).toFixed(1)} МБ<br>Кадров в секунду: ${r.fps.toFixed(0)} · сборка ${r.total.toFixed(0)} с<br>Звук в файле: ${esc(r.aud)}</div>
 <p class="mut" style="font-size:13px">Проверь сам: звук слышен? ${VM0.au?'':'Полосы мигают ровно со щелчками? '}Сохрани и попробуй загрузить в TikTok, Reels и VK Клипы (можно не публиковать — дойти до экрана публикации).</p>
 <button class="btn" onclick="vmSave()">💾 Сохранить видео</button></div>`:''}
 <button class="ghost" onclick="vmCopy()">📋 Скопировать отчёт</button>`}
{const _m322=more;more=function(p){const h=_m322.apply(this,arguments);try{if(sub||pgr)return h;vmAdm();if(!vmDev())return h;return h.replace('<h1>Профиль</h1>','<h1>Профиль</h1><button class="c" style="display:block;width:100%;text-align:left;border-color:#ffd23f" onclick="pgGo(\'vm0\')"><b>🎬 Видео за минуту — проверка</b><div class="mut" style="font-size:13px;margin-top:4px">Этап 0 · видно только тебе</div></button>')}catch(e){return h}}}
{const _pv322=pgV;pgV=function(p){try{if(pgr==='vm0'){if(!vmDev()){pgr=null;return more(p)}return vm0V()}}catch(e){}return _pv322.apply(this,arguments)}}
</script><!--QA309b-->"""
a='\n</script><!--QA309b-->'
if s.count(a)!=1: sys.exit('якорь')
s=s.replace(a,JS)
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
