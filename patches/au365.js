/*TMM-W365 звук из видео / записи экрана*/
function vkIsVid(f){return !!f&&(/^video\//.test(f.type||'')||/\.(mp4|mov|m4v|3gp|webm)$/i.test(f.name||''))&&!/\.(m4a|mp3|wav|aac|ogg|flac)$/i.test(f.name||'')}
// минимальный разбор MP4/MOV: дорожка звука AAC → WebCodecs AudioDecoder (если decodeAudioData не справился)
function vkMp4Aud(ab){const dv=new DataView(ab),u8=new Uint8Array(ab),N=ab.byteLength;const T=(o)=>String.fromCharCode(u8[o],u8[o+1],u8[o+2],u8[o+3]);
 function kids(s,e){const r=[];let o=s;while(o+8<=e){let sz=dv.getUint32(o),h=8;if(sz===1){sz=Number(dv.getBigUint64(o+8));h=16}else if(sz===0)sz=e-o;if(sz<h||o+sz>e)break;r.push({t:T(o+4),s:o,d:o+h,e:o+sz});o+=sz}return r}
 const find=(L,t)=>L.find(x=>x.t===t),sub=(b,t)=>b&&find(kids(b.d,b.e),t);
 const moov=find(kids(0,N),'moov');if(!moov)throw new Error('не видео MP4/MOV');
 for(const tr of kids(moov.d,moov.e).filter(x=>x.t==='trak')){const mdia=sub(tr,'mdia'),hd=sub(mdia,'hdlr');if(!hd||T(hd.d+8)!=='soun')continue;const mdhd=sub(mdia,'mdhd'),stbl=sub(sub(mdia,'minf'),'stbl');if(!stbl)continue;
  const v=u8[mdhd.d],ts=v===1?dv.getUint32(mdhd.d+20):dv.getUint32(mdhd.d+12);
  const stsd=sub(stbl,'stsd'),ent=stsd.d+8,fmt=T(ent+4);if(fmt!=='mp4a')throw new Error('звук в видео не AAC ('+fmt+')');
  const ver=dv.getUint16(ent+16),ch=dv.getUint16(ent+24),sr=dv.getUint32(ent+32)>>>16;let ce=ent+36+(ver===1?16:ver===2?36:0);let asc=null;
  const EL=[];const walk=(a2,b2)=>kids(a2,b2).forEach(k=>{if(k.t==='wave')walk(k.d,k.e);else EL.push(k)});walk(ce,ent+dv.getUint32(ent));for(const k of EL){if(k.t==='esds'){let p=k.d+4;const rl=()=>{let l=0,b;do{b=u8[p++];l=(l<<7)|(b&127)}while(b&128);return l};while(p<k.e){const tag=u8[p++],l=rl();if(tag===3){p+=3;continue}if(tag===4){p+=13;continue}if(tag===5){asc=u8.slice(p,p+l);break}p+=l}}}
  const sz=sub(stbl,'stsz'),fix=dv.getUint32(sz.d+4),cnt=dv.getUint32(sz.d+8),S=[];for(let i=0;i<cnt;i++)S.push(fix||dv.getUint32(sz.d+12+i*4));
  const co=sub(stbl,'stco')||sub(stbl,'co64'),c64=co.t==='co64',nc=dv.getUint32(co.d+4),C=[];for(let i=0;i<nc;i++)C.push(c64?Number(dv.getBigUint64(co.d+8+i*8)):dv.getUint32(co.d+8+i*4));
  const sc=sub(stbl,'stsc'),ns=dv.getUint32(sc.d+4),SC=[];for(let i=0;i<ns;i++)SC.push([dv.getUint32(sc.d+8+i*12),dv.getUint32(sc.d+12+i*12)]);
  const O=[];let si=0;for(let c=0;c<nc&&si<cnt;c++){let per=SC[0][1];for(const [f1,n] of SC)if(c+1>=f1)per=n;let off=C[c];for(let k=0;k<per&&si<cnt;k++){O.push([off,S[si]]);off+=S[si];si++}}
  return {sr:sr||ts,ch:ch||2,asc,ts,smp:O}}
 throw new Error('в видео нет звука')}
async function vkDecMp4(ab){if(!window.AudioDecoder)throw new Error('браузер не умеет доставать звук из видео');const A=vkMp4Aud(ab),u8=new Uint8Array(ab);const cfg={codec:'mp4a.40.2',sampleRate:A.sr,numberOfChannels:A.ch};if(A.asc)cfg.description=A.asc;
 const out=[];let err=null;const dec=new AudioDecoder({output:d=>{const n=d.numberOfFrames,c=d.numberOfChannels,ch=[];for(let k=0;k<c;k++){const a=new Float32Array(n);try{d.copyTo(a,{planeIndex:k,format:'f32-planar'})}catch(e){if(k===0){const all=new Float32Array(n*c);d.copyTo(all,{planeIndex:0,format:'f32'});for(let q=0;q<c;q++){const b=new Float32Array(n);for(let i=0;i<n;i++)b[i]=all[i*c+q];ch.push(b)}break}}ch.push(a)}out.push({sr:d.sampleRate,ch:ch.slice(0,c)});d.close()},error:e=>{err=e}});
 dec.configure(cfg);let t=0;const dur=Math.round(1024*1e6/A.sr);for(const [o,s] of A.smp){dec.decode(new EncodedAudioChunk({type:'key',timestamp:t,duration:dur,data:u8.subarray(o,o+s)}));t+=dur}await dec.flush();dec.close();if(err&&!out.length)throw err;if(!out.length)throw new Error('в видео нет звука');
 const sr=out[0].sr,nch=Math.max(1,Math.min(2,out[0].ch.length)),len=out.reduce((a,x)=>a+x.ch[0].length,0),AC=window.OfflineAudioContext?new OfflineAudioContext(nch,Math.max(1,len),sr):null;const buf=AC?AC.createBuffer(nch,len,sr):new AudioBuffer({numberOfChannels:nch,length:len,sampleRate:sr});
 for(let k=0;k<nch;k++){const dst=buf.getChannelData(k);let p=0;out.forEach(x=>{dst.set(x.ch[Math.min(k,x.ch.length-1)],p);p+=x.ch[0].length})}return buf}
async function vkDecAny(AC,ab,f){try{return await vkDec(AC,ab.slice(0))}catch(e){if(!vkIsVid(f))throw e;try{return await vkDecMp4(ab)}catch(e2){throw new Error(/нет звука|не AAC|не умеет/.test(e2.message||'')?e2.message:'не получилось достать звук из этого видео')}}}
// вместо тяжёлого видео в память телефона кладём только звук (WAV)
function vkWav(b){const nch=Math.min(2,b.numberOfChannels),sr=b.sampleRate,n=b.length,buf=new ArrayBuffer(44+n*nch*2),v=new DataView(buf),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};w(0,'RIFF');v.setUint32(4,36+n*nch*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,nch,true);v.setUint32(24,sr,true);v.setUint32(28,sr*nch*2,true);v.setUint16(32,nch*2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*nch*2,true);const C=[];for(let k=0;k<nch;k++)C.push(b.getChannelData(k));let o=44;for(let i=0;i<n;i++)for(let k=0;k<nch;k++){const x=Math.max(-1,Math.min(1,C[k][i]));v.setInt16(o,x<0?x*32768:x*32767,true);o+=2}return new Blob([buf],{type:'audio/wav'})}
