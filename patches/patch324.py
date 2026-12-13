#!/usr/bin/env python3
"""ТММ v324 — видео, Этап 0: на iPhone новым способом нет звука («не проверить»). Звук кодируется устойчивее:
- AAC с ADTS-заголовком (как у части кодировщиков) — заголовок снимается, описание (ASC) берётся из него;
- кодировщик не отдал кусков с f32-planar → повтор с f32 (чередование), затем s16;
- частота: проверяется isConfigSupported для частоты трека, иначе пересэмплирование в 48 кГц (OfflineAudioContext);
- в отчёте строка «AAC: …» (кусков, частота, формат, описание, начало куска) для диагностики.
Маркер /*TMM-W324*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W324*/' in s: sys.exit('v324 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
old_start="if(window.VM_FAKE_AAC){A=window.VM_FAKE_AAC}else{"
i=s.find(old_start);j=s.find("A={sr,ch:2,desc:adesc,s:as.map(x=>x.d)}}",i)
if i<0 or j<0: sys.exit('аудио-блок не найден')
j+=len("A={sr,ch:2,desc:adesc,s:as.map(x=>x.d)}}")
s=s[:i]+"if(window.VM_FAKE_AAC){A=window.VM_FAKE_AAC;VM0.ainfo='подставной'}else{A=await vmAAC(ch,sr,L);if(!A.s.length)throw new Error('кодировщик AAC не отдал звук · '+VM0.ainfo)}"+s[j:]
rep("aud,src:VM0.au?'свой трек':'тестовый метроном',lag:0,how:'кодирование (WebCodecs)'}","aud,src:VM0.au?'свой трек':'тестовый метроном',lag:0,how:'кодирование (WebCodecs)',ainfo:VM0.ainfo||''}")
rep("' · способ: '+(r.how||'запись (MediaRecorder)')","' · способ: '+(r.how||'запись (MediaRecorder)')+(r.ainfo?' · AAC: '+r.ainfo:'')")
rep('\n</script><!--QA309b-->',r"""
/*TMM-W324*/
const vmHex=(u,n)=>Array.from((u||[]).slice?u.slice(0,n):[]).map(x=>x.toString(16).padStart(2,'0')).join('');
async function vmRes48(ch,sr,L){const n=Math.round(L*48000/sr),oc=new OfflineAudioContext(2,n,48000),b=oc.createBuffer(2,L,sr);b.copyToChannel(ch[0],0);b.copyToChannel(ch[1],1);const s=oc.createBufferSource();s.buffer=b;s.connect(oc.destination);s.start();const r=await oc.startRendering();return [r.getChannelData(0),r.getChannelData(1)]}
async function vmAAC(ch,sr,L){let info=[];try{let ok=false;try{ok=(await AudioEncoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:sr,numberOfChannels:2,bitrate:192000})).supported}catch(e){}
 if(!ok&&sr!==48000){ch=await vmRes48(ch,sr,L);L=ch[0].length;sr=48000;info.push('пересэмплировано в 48 кГц')}
 for(const fmt of ['f32-planar','f32','s16']){const as=[];let desc=null,err=null;
  try{const ae=new AudioEncoder({output:(c,m)=>{if(m&&m.decoderConfig&&m.decoderConfig.description&&!desc)desc=new Uint8Array(m.decoderConfig.description);const d=new Uint8Array(c.byteLength);c.copyTo(d);as.push({d,ts:c.timestamp})},error:e=>{err=e}});
   ae.configure({codec:'mp4a.40.2',sampleRate:sr,numberOfChannels:2,bitrate:192000});
   for(let i=0;i<L;i+=1024){const n=Math.min(1024,L-i);let data;if(fmt==='f32-planar'){data=new Float32Array(n*2);data.set(ch[0].subarray(i,i+n),0);data.set(ch[1].subarray(i,i+n),n)}else if(fmt==='f32'){data=new Float32Array(n*2);for(let k=0;k<n;k++){data[2*k]=ch[0][i+k];data[2*k+1]=ch[1][i+k]}}else{data=new Int16Array(n*2);for(let k=0;k<n;k++){data[2*k]=Math.max(-1,Math.min(1,ch[0][i+k]))*32767;data[2*k+1]=Math.max(-1,Math.min(1,ch[1][i+k]))*32767}}
    ae.encode(new AudioData({format:fmt,sampleRate:sr,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/sr*1e6),data}))}
   await ae.flush();ae.close()}catch(e){err=e}
  info.push(fmt+': '+as.length+' кусков'+(err?' (ошибка '+(err.message||err)+')':''));
  if(as.length){as.sort((a,b)=>a.ts-b.ts);let S=as.map(x=>x.d);const adts=S[0].length>7&&S[0][0]===0xff&&(S[0][1]&0xf6)===0xf0;
   if(adts){const h=S[0],prof=((h[2]>>6)&3)+1,fi=(h[2]>>2)&15,cc=((h[2]&1)<<2)|(h[3]>>6);desc=new Uint8Array([(prof<<3)|(fi>>1),((fi&1)<<7)|(cc<<3)]);S=S.map(d=>d.subarray((d[1]&1)?7:9));info.push('ADTS снят')}
   if(!desc||!desc.length){const fi=[96000,88200,64000,48000,44100,32000,24000,22050,16000,12000,11025,8000].indexOf(sr);desc=new Uint8Array([(2<<3)|(fi>>1),((fi&1)<<7)|(2<<3)]);info.push('описание собрано')}
   try{const FI=[96000,88200,64000,48000,44100,32000,24000,22050,16000,12000,11025,8000],fi2=((desc[0]&7)<<1)|(desc[1]>>7);if(FI[fi2]&&FI[fi2]!==sr){info.push('частота из описания '+FI[fi2]);sr=FI[fi2]}}catch(e){}info.push(sr+' Гц, описание '+vmHex(desc,8)+', начало '+vmHex(as[0].d,6));VM0.ainfo=info.join('; ');return {sr,ch:2,desc,s:S}}}
 }catch(e){info.push('ошибка '+(e.message||e))}VM0.ainfo=info.join('; ');return {sr,ch:2,desc:new Uint8Array(0),s:[]}}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
