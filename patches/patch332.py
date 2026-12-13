#!/usr/bin/env python3
"""ТММ v332 — «Видео за минуту», Этап 2 (владелец 13.12 «делаем»), только владелец:
1) «Собрать» — 3 варианта разом (как выбрал / другой стиль / другой фон), звук кодируется один раз; у каждого «Сохранить видео».
2) Стили «Заметки» (карточка как в «Заметках», строки печатаются) и «Слово за словом» (слова появляются по очереди, новое — жёлтым).
3) Трек сохраняется на устройстве для релиза (IndexedDB tmm_vk) — при следующем открытии подставляется сам, с прошлым отрезком.
4) Фон «Свои кадры»: до 6 фото (смена по ходу ролика) или одно видео (кадр за кадром, без звука).
Маркер /*TMM-W332*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W332*/' in s: sys.exit('v332 уже накатан')
JS=r"""
/*TMM-W332*/
const VKST=['Крупно по центру','Построчно снизу','Заметки','Слово за словом'],VKBG={cover:'обложка',color:'цвет',own:'свои кадры'};
function vkDB(){return new Promise((ok,no)=>{try{const r=indexedDB.open('tmm_vk',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('trk')}catch(e){}};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}})}
async function vkPut(k,v){try{const db=await vkDB();await new Promise((ok,no)=>{const tx=db.transaction('trk','readwrite');tx.objectStore('trk').put(v,k);tx.oncomplete=ok;tx.onerror=()=>no(tx.error)});db.close()}catch(e){}}
async function vkGet(k){try{const db=await vkDB();const r=await new Promise(ok=>{const tx=db.transaction('trk','readonly'),q=tx.objectStore('trk').get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)});db.close();return r}catch(e){return null}}
async function vkDecode(blob){const AC=new (window.AudioContext||window.webkitAudioContext)();const ab=await blob.arrayBuffer();const b=await new Promise((ok,no)=>AC.decodeAudioData(ab,ok,no));try{AC.close()}catch(e){}return b}
{const _po=vkPick;vkPick=async function(inp){const f=inp.files&&inp.files[0];await _po.apply(this,arguments);try{if(f&&VK&&VK.buf&&VK.rid)vkPut(VK.rid,{name:f.name,blob:f,off:VK.off})}catch(e){}}}
{const _op=vkOpen;vkOpen=function(tid){_op.apply(this,arguments);try{if(!VK||!VK.rid)return;const rid=VK.rid;vkGet(rid).then(async x=>{if(!x||!x.blob||!VK||VK.rid!==rid||VK.buf)return;try{VK.buf=await vkDecode(x.blob);VK.auN=x.name;VK.saved=1;VK.off=x.off!=null?Math.min(x.off,Math.max(0,VK.buf.duration-VK.D)):vkChorus(VK.buf,VK.D);if(pgr==='vmk')render()}catch(e){}})}catch(e){}}}
async function vkOwn(inp){const F=[...(inp.files||[])];if(!F.length)return;VK.err='';const v=F.find(f=>/^video\//.test(f.type));try{if(v){const el=document.createElement('video');el.muted=true;el.playsInline=true;el.preload='auto';el.src=URL.createObjectURL(v);await new Promise((ok,no)=>{el.onloadeddata=ok;el.onerror=()=>no(new Error('видео не открылось'));setTimeout(ok,8000)});VK.om={type:'vid',vid:el,n:1,name:v.name}}
 else{const ims=[];for(const f of F.filter(f=>/^image\//.test(f.type)).slice(0,6)){const im=new Image();im.src=URL.createObjectURL(f);await new Promise(ok=>{im.onload=ok;im.onerror=ok});if(im.width)ims.push(im)}if(!ims.length)throw new Error('не получилось открыть фото');VK.om={type:'img',ims,n:ims.length}}VK.bg='own'}catch(e){VK.err=e.message||String(e)}render()}
function vkSeek(v,x){return new Promise(res=>{let d=0;const h=()=>{if(d)return;d=1;v.removeEventListener('seeked',h);res()};v.addEventListener('seeked',h);try{v.currentTime=x}catch(e){h()}setTimeout(h,700)})}
async function vkBgFor(bg){const r=vkRel();if(bg==='own'&&VK.om){if(VK.om.type==='img')return {ims:VK.om.ims,pal:vkPal(VK.om.ims[0])};const v=VK.om.vid,c=document.createElement('canvas'),k=Math.min(1,1080/Math.max(1,v.videoWidth));c.width=Math.max(2,Math.round(v.videoWidth*k));c.height=Math.max(2,Math.round(v.videoHeight*k));return {vid:v,vfr:c,pal:{acc:'#ffd23f',dark:'#111'}}}
 if(bg==='cover'&&r&&r.cover){const im=await new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=r.cover});if(im)return {im,pal:vkPal(im)}}
 let pal={acc:'#7a5cff',dark:'#141428'};if(r&&r.cover){const im=await new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=r.cover});if(im)pal=vkPal(im)}return {im:null,pal}}
function vkRR(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function vkNotes(g,t,D,o){const W=1080,x=90,y=560,w=900,h=860;g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=40;g.fillStyle='rgba(255,253,246,.97)';vkRR(g,x,y,w,h,44);g.fill();g.shadowBlur=0;g.textAlign='left';g.fillStyle='#e0a800';g.font='700 40px system-ui,-apple-system,sans-serif';g.fillText('‹ Заметки',x+44,y+76);g.fillStyle='#8e8e93';g.font='500 30px system-ui,-apple-system,sans-serif';g.fillText(new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long'}),x+44,y+124);
 g.font='600 54px system-ui,-apple-system,sans-serif';g.fillStyle='#1c1c1e';const rows=[];o.T.forEach(([a,b],i)=>{if(t<a)return;let tx=o.L[i];const cur=t<b;if(cur){const k=Math.min(1,(t-a)/0.7);tx=tx.slice(0,Math.ceil(tx.length*k))}vmWrap(g,tx||' ',w-88).forEach((l,j,A)=>rows.push([l,cur&&j===A.length-1]))});
 const max=10,R=rows.slice(-max);R.forEach(([l,c],i)=>{const yy=y+200+i*64;g.fillText(l,x+44,yy);if(c&&Math.floor(t*2)%2===0){const ww=g.measureText(l).width;g.fillStyle='#e0a800';g.fillRect(x+48+ww,yy-46,5,56);g.fillStyle='#1c1c1e'}});g.restore()}
function vkWords(g,t,D,o){const W=1080,H=1920,cur=o.T.findIndex(x=>t>=x[0]&&t<x[1]);if(cur<0)return;const [a,b]=o.T[cur],Ws=o.L[cur].split(/\s+/).filter(Boolean),rev=Math.max(0.5,Math.min(b-a,(b-a)*0.7)),k=Math.min(Ws.length,Math.ceil(Ws.length*Math.min(1,(t-a)/rev)));
 g.save();g.font='800 92px system-ui,-apple-system,sans-serif';g.textAlign='left';g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=24;const sp=g.measureText(' ').width,lines=[[]];let lw=0;Ws.forEach(wd=>{const ww=g.measureText(wd).width;if(lw&&lw+sp+ww>W-170){lines.push([]);lw=0}lines[lines.length-1].push([wd,ww]);lw+=(lw?sp:0)+ww});
 let n=0;lines.forEach((L,li)=>{const tw=L.reduce((s,[,ww])=>s+ww,0)+sp*(L.length-1);let xx=(W-tw)/2;const yy=H*0.52+(li-(lines.length-1)/2)*112;L.forEach(([wd,ww])=>{if(n<k){const isNew=n===k-1&&(t-a)<rev+0.05;g.fillStyle=isNew?'#ffd23f':'#fff';g.fillText(wd,xx,yy)}xx+=ww+sp;n++})});g.restore()}
function vkDraw2(g,t,D,lv,o){let o2=o;if(o.ims&&o.ims.length){const k=Math.min(o.ims.length-1,Math.floor(t/(D/o.ims.length)));o2=Object.assign({},o,{im:o.ims[k]})}if(o.vfr)o2=Object.assign({},o2,{im:o.vfr});
 if(o.st>=2){vkDraw(g,t,D,lv,Object.assign({},o2,{L:[],T:[],st:0}));(o.st===2?vkNotes:vkWords)(g,t,D,o)}else vkDraw(g,t,D,lv,o2)}
function vkVars(){const st=VK.st||0,bg=VK.bg||'cover',r=vkRel(),hasC=!!(r&&r.cover),V=[{st,bg,label:'Как выбрал'}];
 const st2=[3,0,2,1].find(x=>x!==st);V.push({st:st2,bg,label:'Стиль: '+VKST[st2]});
 const bgs=['cover','own','color'].filter(x=>x!==bg&&(x!=='cover'||hasC)&&(x!=='own'||VK.om));const bg3=bgs[0];if(bg3)V.push({st,bg:bg3,label:'Фон: '+VKBG[bg3]});else{const s3=[2,3,0,1].find(x=>x!==st&&x!==st2);V.push({st:s3,bg,label:'Стиль: '+VKST[s3]})}return V}
async function vkEnc(o,lvA,N,FPS,say,pre){const vs=[];let vdesc=null,verr=null;const ve=new VideoEncoder({output:(c,m)=>{if(m&&m.decoderConfig&&m.decoderConfig.description&&!vdesc)vdesc=new Uint8Array(m.decoderConfig.description);const d=new Uint8Array(c.byteLength);c.copyTo(d);vs.push({d,k:c.type==='key',ts:c.timestamp})},error:e=>{verr=e}});
 ve.configure({codec:'avc1.640028',width:1080,height:1920,bitrate:1e7,framerate:FPS,avc:{format:'avc'}});const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const g=cv.getContext('2d');const vx=o.vfr&&o.vfr.getContext('2d');
 for(let f=0;f<N;f++){if(verr)throw verr;const t=f/FPS;if(o.vid){await vkSeek(o.vid,(t+(VK.voff||0))%Math.max(0.1,o.vid.duration||1));try{vx.drawImage(o.vid,0,0,o.vfr.width,o.vfr.height)}catch(e){}}vkDraw2(g,t,N/FPS,lvA[f],o);const fr=new VideoFrame(cv,{timestamp:Math.round(f*1e6/FPS),duration:Math.round(1e6/FPS)});ve.encode(fr,{keyFrame:f%(FPS*2)===0});fr.close();while(ve.encodeQueueSize>3)await new Promise(r=>setTimeout(r,5));if(f%15===0){say(pre+Math.round(f/N*100)+'%');await new Promise(r=>setTimeout(r,0))}}
 await ve.flush();ve.close();if(verr)throw verr;if(!vdesc)throw new Error('кодировщик не отдал описание видео');vs.sort((a,b)=>a.ts-b.ts);return {vs,vdesc}}
vkBuild=async function(mute){if(VK.busy||!VK.buf)return;VK.busy=1;VK.res=null;VK.res3=null;VK.err='';vkStop();render();const say=x=>{const e=document.getElementById('vkp');if(e)e.textContent=x};
 try{const D=VK.D,FPS=30,N=D*FPS,t0=performance.now(),buf=VK.buf,sr=buf.sampleRate,s0=Math.round(VK.off*sr),Ln=Math.round(D*sr);try{if(VK.rid)vkGet(VK.rid).then(x=>{if(x){x.off=VK.off;vkPut(VK.rid,x)}})}catch(e){}
  const ch=[0,1].map(k=>{const src=buf.getChannelData(Math.min(k,buf.numberOfChannels-1)),o=new Float32Array(Ln);for(let i=0;i<Ln;i++){const t=i/sr,f=Math.min(1,t/0.25,(D-t)/0.5);o[i]=(src[s0+i]||0)*Math.max(0,f)}return o});
  const lvA=new Float32Array(N);for(let f=0;f<N;f++){const a=Math.round(f/FPS*sr),b=Math.min(Ln,a+Math.round(sr/FPS));let s=0;for(let i=a;i<b;i+=8)s+=ch[0][i]*ch[0][i];lvA[f]=Math.min(1,Math.sqrt(s/Math.max(1,(b-a)/8))*3)}{let e=0;for(let f=0;f<N;f++){const x=lvA[f];e=x>e?e+(x-e)*0.35:e+(x-e)*0.06;lvA[f]=e}}
  const L0=vkSel(),L=VK.times&&VK.times.length?L0.slice(0,VK.times.length):L0,T=vkTimes(L,D),hook=String(VK.hook||'').trim(),hall=VK.hall!==0;
  let A=null;if(!mute){say('Кодирую звук…');A=window.VM_FAKE_AAC||await vmAAC(ch,sr,Ln);if(!A.s.length)throw new Error('кодировщик AAC не отдал звук · '+(VM0.ainfo||''))}
  const V=vkVars(),out=[];for(let i=0;i<V.length;i++){const v=V[i],B=await vkBgFor(v.bg),o=Object.assign({},B,{L,T,st:v.st,hook,hall});const {vs,vdesc}=await vkEnc(o,lvA,N,FPS,say,'Вариант '+(i+1)+' из '+V.length+': ');const mp4=vmMux({w:1080,h:1920,fps:FPS,desc:vdesc,s:vs},A),blob=new Blob([mp4],{type:'video/mp4'});out.push({blob,url:URL.createObjectURL(blob),label:v.label,size:blob.size})}
  (VK.res3||[]).forEach(x=>{try{URL.revokeObjectURL(x.url)}catch(e){}});VK.res3=out;VK.blob=out[0].blob;VK.url=out[0].url;
  VK.res={size:out[0].size,sec:(performance.now()-t0)/1000,mute:!!mute,lines:L.length,synced:!!(VK.times&&VK.times.length),drop:L0.length-L.length,n:out.length}}
 catch(e){VK.err=(e&&e.name?e.name+': ':'')+(e&&e.message||String(e))}VK.busy=0;render()};
async function vkSave3(i){const x=VK.res3&&VK.res3[i];if(!x)return;VK.blob=x.blob;VK.url=x.url;return vkSave()}
function vkRes3H(){const R=VK.res3;if(!R||!R.length)return '';const r=VK.res;return `<div class="mut" style="font-size:13px;margin:8px 0">${R.length} варианта · ${VK.D} с · собрано за ${r.sec.toFixed(1)} с${r.mute?' · без звука':''}${r.lines&&!r.synced?' · строки равномерно':''}${r.drop?' · без '+r.drop+' неотмеченн'+(r.drop===1?'ой строки':'ых строк'):''}</div>`+R.map((x,i)=>`<div style="margin:0 0 14px"><b style="display:block;margin-bottom:6px">${i+1}. ${esc(x.label)}</b><video src="${x.url}" controls playsinline style="width:100%;max-height:56vh;border-radius:14px;background:#000"></video><button class="btn" style="margin-top:6px" onclick="vkSave3(${i})">💾 Сохранить видео</button></div>`).join('')+`<div class="mut" style="font-size:13px">Выложи и вставь ссылку в задачу — она засчитается как обычно.</div>`}
{const _v332=vkV;vkV=function(){const keep=VK.res;if(VK.res3)VK.res=null;let h;try{h=_v332.apply(this,arguments)}finally{VK.res=keep}
 const chip=(on,tx,js)=>`<button class="chip${on?' on':''}" style="${on?'background:var(--y,#ffd23f);color:#111;':''}width:auto;padding:8px 14px;margin:0 6px 6px 0" onclick="${js}">${tx}</button>`;
 h=h.replace(/(Построчно снизу<\/button>)/,'$1'+chip(VK.st===2,'Заметки','VK.st=2;render()')+chip(VK.st===3,'Слово за словом','VK.st=3;render()'));
 h=h.replace(/(>Цвет<\/button>)/,'$1'+chip(VK.bg==='own','Свои кадры',"VK.bg='own';render()"));
 h=h.replace('«Атмосфера» (готовые кадры по настроению) и свои кадры — следующим шагом.',(VK.bg==='own'?`<label style="margin-top:6px">${VK.om?'✓ '+(VK.om.type==='vid'?'видео: '+esc(VK.om.name||''):VK.om.n+' фото')+' · заменить':'Выбери до 6 фото или одно видео'}<input type="file" accept="image/*,video/*" multiple onchange="vkOwn(this)"></label>${VK.om?'':'<div class="mut" style="font-size:13px">Пока кадров нет — в варианте будет цветной фон.</div>'}`:'')+'«Атмосфера» (готовые кадры по настроению) — следующим шагом.');
 h=h.replace('>🎬 Собрать</button>','>🎬 Собрать 3 варианта</button>').replace('>Собрать без звука</button>','>Собрать 3 варианта без звука</button>');
 if(VK.saved)h=h.replace(esc(VK.auN)+' · ',esc(VK.auN)+' · сохранён на телефоне · ');
 h=h.replace('<div id="vkp" class="mut" style="margin-top:8px;min-height:20px"></div>','<div id="vkp" class="mut" style="margin-top:8px;min-height:20px"></div>'+vkRes3H());return h}}
"""
a='\n</script><!--QA309b-->'
if s.count(a)!=1: sys.exit('якорь')
s=s.replace(a,'\n'+JS+a)
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
