#!/usr/bin/env python3
"""ТММ v323 — «Видео за минуту», Этап 0, второй способ сборки (владелец 13.12: на iPhone ролик собрался,
но в TikTok звук рвётся — в файле MediaRecorder Safari звук с провалами ~9 с).
Новый способ (по умолчанию, если есть WebCodecs H.264 + AAC): кадры рисуются по одному ровно 30 к/с → VideoEncoder H.264,
звук — прямо из файла трека → AudioEncoder AAC, свой упаковщик MP4 (vmMux, moov в начале). Без записи в реальном времени:
звук без провалов, кадры ровные, быстрее. Старый способ (запись) — второй кнопкой для сравнения. Проверка звука: ищем провалы.
Только для владельца, как v322. Маркер /*TMM-W323*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W323*/' in s: sys.exit('v323 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
MUX=open('/home/claude/t/vmux.js',encoding='utf-8').read()
JS=MUX+r"""
/*TMM-W323*/
async function vmWCok(){try{if(!window.VideoEncoder||!window.AudioEncoder||!window.VideoFrame||!window.AudioData)return false;const v=await VideoEncoder.isConfigSupported({codec:'avc1.640028',width:1080,height:1920,bitrate:8e6,framerate:30});if(!v.supported)return false;if(window.VM_FAKE_AAC)return true;const a=await AudioEncoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,bitrate:192000});return !!a.supported}catch(e){return false}}
function vmGaps(b){try{const c=b.getChannelData(0),sr=b.sampleRate,w=Math.round(sr*0.05),R=[];for(let i=0;i+w<=c.length;i+=w){let s=0;for(let j=i;j<i+w;j+=4)s+=c[j]*c[j];R.push(Math.sqrt(s/(w/4)))}const mx=Math.max(...R,1e-9);let g=0,run=0;for(let i=1;i<R.length-1;i++){if(R[i]<mx*0.01){run++}else{if(run>=4)g+=run;run=0}}return {gap:g*0.05,mx}}catch(e){return null}}
async function vmRunWC(){if(VM0.busy)return;VM0.busy=1;VM0.res=null;VM0.err='';const say=x=>{const e=document.getElementById('vm0p');if(e)e.textContent=x};
 try{const D=15,FPS=30,N=D*FPS,t0=performance.now(),AC=new (window.AudioContext||window.webkitAudioContext)();say('Готовлю звук…');
  let buf;if(VM0.au){const ab=await VM0.au.arrayBuffer();buf=await new Promise((ok,no)=>AC.decodeAudioData(ab,ok,no))}else buf=vmMetro(AC,D);
  const sr=buf.sampleRate,off=VM0.au?Math.max(0,Math.min(+VM0.off||0,buf.duration-D)):0,s0=Math.round(off*sr),L=Math.round(D*sr);
  const ch=[0,1].map(k=>{const src=buf.getChannelData(Math.min(k,buf.numberOfChannels-1)),o=new Float32Array(L);for(let i=0;i<L;i++){const v=src[s0+i]||0,t=i/sr,f=Math.min(1,t/0.3,(D-t)/0.6);o[i]=v*Math.max(0,f)}return o});
  const lvA=new Float32Array(N);for(let f=0;f<N;f++){const a=Math.round(f/FPS*sr),b=Math.min(L,a+Math.round(sr/FPS));let s=0;for(let i=a;i<b;i+=8)s+=ch[0][i]*ch[0][i];lvA[f]=Math.min(1,Math.sqrt(s/Math.max(1,(b-a)/8))*3)}
  // видео
  const vs=[];let vdesc=null,verr=null;const ve=new VideoEncoder({output:(c,m)=>{if(m&&m.decoderConfig&&m.decoderConfig.description&&!vdesc)vdesc=new Uint8Array(m.decoderConfig.description);const d=new Uint8Array(c.byteLength);c.copyTo(d);vs.push({d,k:c.type==='key',ts:c.timestamp})},error:e=>{verr=e}});
  ve.configure({codec:'avc1.640028',width:1080,height:1920,bitrate:8e6,framerate:FPS,avc:{format:'avc'}});
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const g=cv.getContext('2d');
  for(let f=0;f<N;f++){if(verr)throw verr;const t=f/FPS,bk=Math.floor(t/0.5),beat=!VM0.au&&t-bk*0.5<0.08;vmDraw(g,t,D,lvA[f],beat);const fr=new VideoFrame(cv,{timestamp:Math.round(f*1e6/FPS),duration:Math.round(1e6/FPS)});ve.encode(fr,{keyFrame:f%(FPS*2)===0});fr.close();
   while(ve.encodeQueueSize>3)await new Promise(r=>setTimeout(r,5));if(f%15===0){say('Собираю: кадр '+f+' из '+N);await new Promise(r=>setTimeout(r,0))}}
  await ve.flush();ve.close();if(verr)throw verr;vs.sort((a,b)=>a.ts-b.ts);
  // звук
  say('Кодирую звук…');let A=null;
  if(window.VM_FAKE_AAC){A=window.VM_FAKE_AAC}else{const as=[];let adesc=null,aerr=null;const ae=new AudioEncoder({output:(c,m)=>{if(m&&m.decoderConfig&&m.decoderConfig.description&&!adesc)adesc=new Uint8Array(m.decoderConfig.description);const d=new Uint8Array(c.byteLength);c.copyTo(d);as.push({d,ts:c.timestamp})},error:e=>{aerr=e}});
   ae.configure({codec:'mp4a.40.2',sampleRate:sr,numberOfChannels:2,bitrate:192000});
   for(let i=0;i<L;i+=1024){const n=Math.min(1024,L-i),pl=new Float32Array(n*2);pl.set(ch[0].subarray(i,i+n),0);pl.set(ch[1].subarray(i,i+n),n);ae.encode(new AudioData({format:'f32-planar',sampleRate:sr,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/sr*1e6),data:pl}))}
   await ae.flush();ae.close();if(aerr)throw aerr;as.sort((a,b)=>a.ts-b.ts);if(!adesc){const fi=[96000,88200,64000,48000,44100,32000,24000,22050,16000,12000,11025,8000].indexOf(sr);adesc=new Uint8Array([(2<<3)|(fi>>1),((fi&1)<<7)|(2<<3)])}
   A={sr,ch:2,desc:adesc,s:as.map(x=>x.d)}}
  if(!vdesc)throw new Error('кодировщик не отдал описание видео (avcC)');
  say('Упаковываю MP4…');const mp4=vmMux({w:1080,h:1920,fps:FPS,desc:vdesc,s:vs},A);AC.close();
  const blob=new Blob([mp4],{type:'video/mp4'}),url=URL.createObjectURL(blob);
  const meta=await new Promise(ok=>{const v=document.createElement('video');v.preload='metadata';v.muted=true;v.playsInline=true;let d=0;const fin=x=>{if(!d){d=1;ok(x)}};v.onloadedmetadata=()=>fin({w:v.videoWidth,h:v.videoHeight,d:v.duration});v.onerror=()=>fin({w:0,h:0,d:0});setTimeout(()=>fin({w:v.videoWidth||0,h:v.videoHeight||0,d:v.duration||0}),6000);v.src=url});
  let aud='не проверить';try{const AC2=new (window.AudioContext||window.webkitAudioContext)();const b2=await new Promise((ok,no)=>AC2.decodeAudioData(mp4.buffer.slice(0),ok,no));const G=vmGaps(b2);aud=G&&G.mx>0.01?'есть ('+b2.duration.toFixed(1)+' с'+(G.gap>=0.2?', провалы '+G.gap.toFixed(1)+' с':', без провалов')+')':'дорожка тихая';AC2.close()}catch(e){aud='не проверить в браузере'}
  if(VM0.url)URL.revokeObjectURL(VM0.url);VM0.url=url;VM0.blob=blob;
  VM0.res={type:'video/mp4; codecs=avc1.640028,mp4a.40.2',size:blob.size,w:meta.w,h:meta.h,dur:meta.d,fps:FPS,real:0,total:(performance.now()-t0)/1000,aud,src:VM0.au?'свой трек':'тестовый метроном',lag:0,how:'кодирование (WebCodecs)'}
 }catch(e){VM0.err=(e&&e.name?e.name+': ':'')+(e&&e.message||String(e))+' · способ: кодирование'}
 VM0.busy=0;render()}
"""
rep('\n</script><!--QA309b-->','\n'+JS+'\n</script><!--QA309b-->')
# отчёт и страница
rep("' · источник: '+r.src+' · старт записи '+(r.lag||0).toFixed(2)+' с':","' · источник: '+r.src+' · способ: '+(r.how||'запись (MediaRecorder)')+(r.how?'':' · старт записи '+(r.lag||0).toFixed(2)+' с'):")
rep("aud,src:VM0.au?'свой трек':'тестовый метроном',lag:VM0.lag||0};","aud,src:VM0.au?'свой трек':'тестовый метроном',lag:VM0.lag||0,how:''};")
# проверка провалов и в старом способе
rep("aud=pk>0.01?'есть ('+b2.duration.toFixed(1)+' с)':'дорожка тихая';","const G=vmGaps(b2);aud=pk>0.01?'есть ('+b2.duration.toFixed(1)+' с'+(G&&G.gap>=0.2?', провалы '+G.gap.toFixed(1)+' с':', без провалов')+')':'дорожка тихая';")
rep("ok=r&&r.w===1080&&r.h===1920&&/есть/.test(r.aud)&&cod;","ok=r&&r.w===1080&&r.h===1920&&/есть/.test(r.aud)&&!/провалы/.test(r.aud)&&cod;")
rep("""<button class="btn" ${VM0.busy?'disabled':''} onclick="vmRun()">${VM0.busy?'Собираю…':'🎬 Собрать 15 сек'}</button>""",
    """${VM0.wcok===undefined?(VM0.wcok=null,vmWCok().then(x=>{VM0.wcok=x;if(pgr==='vm0'&&!VM0.busy)render()}),''):''}<button class="btn" ${VM0.busy||!VM0.wcok?'disabled':''} onclick="vmRunWC()">${VM0.busy?'Собираю…':'🎬 Собрать 15 сек'}</button>${VM0.wcok===false?'<div class="mut" style="font-size:13px">Новый способ здесь не поддерживается — только запись.</div>':''}<button class="ghost" ${VM0.busy?'disabled':''} onclick="vmRun()">Собрать старым способом (запись)</button>""")
rep("<br>Звук в файле: ${esc(r.aud)}</div>","<br>Звук в файле: ${esc(r.aud)}<br>Способ: ${esc(r.how||'запись (MediaRecorder)')}</div>")
rep("Кадров в секунду: ${r.fps.toFixed(0)} · сборка ${r.total.toFixed(0)} с","Кадров в секунду: ${r.fps.toFixed(0)} · сборка ${r.total.toFixed(1)} с")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
