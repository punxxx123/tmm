// Прототип анализа мастера: WAV → формат, LUFS (BS.1770-4), LRA, true peak (4×), клиппинг, тишина, моно, DC.
function wavParse(buf){const dv=new DataView(buf);const tag=o=>String.fromCharCode(dv.getUint8(o),dv.getUint8(o+1),dv.getUint8(o+2),dv.getUint8(o+3));
 if(buf.byteLength<44||tag(0)!=='RIFF'||tag(8)!=='WAVE')return {err:'Это не WAV-файл'};let o=12,fmt=null,data=null;
 while(o+8<=buf.byteLength){const id=tag(o),sz=dv.getUint32(o+4,true);if(id==='fmt '){let f=dv.getUint16(o+8,true);const ch=dv.getUint16(o+10,true),sr=dv.getUint32(o+12,true),bits=dv.getUint16(o+22,true);if(f===0xFFFE&&sz>=26)f=dv.getUint16(o+32,true);fmt={f,ch,sr,bits}}else if(id==='data'){data={o:o+8,sz:Math.min(sz,buf.byteLength-o-8)}}o+=8+sz+(sz&1)}
 if(!fmt||!data)return {err:'Файл повреждён: нет описания звука'};if(!(fmt.f===1||fmt.f===3))return {err:'Сжатый WAV (не PCM) — экспортируй мастер как PCM WAV',fmt};
 const bps=fmt.bits/8,n=Math.floor(data.sz/(bps*fmt.ch)),C=[];for(let c=0;c<fmt.ch;c++)C.push(new Float32Array(n));
 let p=data.o;for(let i=0;i<n;i++)for(let c=0;c<fmt.ch;c++){let v;if(fmt.f===3)v=bps===4?dv.getFloat32(p,true):dv.getFloat64(p,true);else if(bps===2)v=dv.getInt16(p,true)/32768;else if(bps===3){let x=dv.getUint8(p)|(dv.getUint8(p+1)<<8)|(dv.getInt8(p+2)<<16);v=x/8388608}else if(bps===4)v=dv.getInt32(p,true)/2147483648;else v=(dv.getUint8(p)-128)/128;C[c][i]=v;p+=bps}
 return {fmt,C,n}}
function bq(x,b,a){const y=new Float32Array(x.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=x[i],r=b[0]*v+b[1]*x1+b[2]*x2-a[1]*y1-a[2]*y2;x2=x1;x1=v;y2=y1;y1=r;y[i]=r}return y}
function kw(sr){const sh=(()=>{const G=4,Q=1/Math.SQRT2,fc=1500,A=Math.pow(10,G/40),w=2*Math.PI*fc/sr,al=Math.sin(w)/(2*Q),c=Math.cos(w),s=2*Math.sqrt(A)*al;const a0=(A+1)-(A-1)*c+s;return [[A*((A+1)+(A-1)*c+s)/a0,-2*A*((A-1)+(A+1)*c)/a0,A*((A+1)+(A-1)*c-s)/a0],[1,2*((A-1)-(A+1)*c)/a0,((A+1)-(A-1)*c-s)/a0]]})();
 const hp=(()=>{const fc=38,Q=0.5,w=2*Math.PI*fc/sr,al=Math.sin(w)/(2*Q),c=Math.cos(w),a0=1+al;return [[(1+c)/2/a0,-(1+c)/a0,(1+c)/2/a0],[1,-2*c/a0,(1-al)/a0]]})();return [sh,hp]}
function loud(C,sr){const [sh,hp]=kw(sr),Z=C.slice(0,2).map(x=>{const y=bq(bq(x,sh[0],sh[1]),hp[0],hp[1]);for(let i=0;i<y.length;i++)y[i]*=y[i];return y});
 const n=C[0].length,step=Math.round(sr*0.1),sub=[];for(let s=0;s+step<=n;s+=step){let t=0;for(const z of Z){let a=0;for(let i=s;i<s+step;i++)a+=z[i];t+=a/step}sub.push(t)}
 const L=v=>-0.691+10*Math.log10(v),blk=k=>{const B=[];for(let i=0;i+k<=sub.length;i++){let a=0;for(let j=i;j<i+k;j++)a+=sub[j];B.push(a/k)}return B};
 const M=blk(4).filter(v=>L(v)>-70);let I=-Infinity;if(M.length){const g=L(M.reduce((a,b)=>a+b,0)/M.length)-10,M2=M.filter(v=>L(v)>g);I=L(M2.reduce((a,b)=>a+b,0)/M2.length)}
 const S=blk(30).filter(v=>L(v)>-70);let LRA=0;if(S.length){const g=L(S.reduce((a,b)=>a+b,0)/S.length)-20,S2=S.filter(v=>L(v)>g).map(L).sort((a,b)=>a-b);if(S2.length>1){const q=p=>S2[Math.min(S2.length-1,Math.max(0,Math.round(p*(S2.length-1))))];LRA=q(0.95)-q(0.10)}}
 let Smax=-Infinity;blk(30).forEach(v=>{const l=L(v);if(l>Smax)Smax=l});return {I,LRA,Smax}}
const TPK=(()=>{const P=4,N=12,h=[];for(let ph=1;ph<P;ph++){const r=[];for(let k=-N+1;k<=N;k++){const t=k-ph/P,x=Math.PI*t,s=t===0?1:Math.sin(x)/x,w=0.5+0.5*Math.cos(Math.PI*t/N);r.push(s*w)}h.push(r)}return {P,N,h}})();
function tpeak(x){let m=0;const {N,h}=TPK;for(let i=0;i<x.length;i++){const a=Math.abs(x[i]);if(a>m)m=a}
 // оверсэмплинг только около громких мест — быстро и на телефоне
 const thr=m*0.7;for(let i=N;i<x.length-N;i++){if(Math.abs(x[i])<thr&&Math.abs(x[i+1])<thr)continue;for(const r of h){let s=0;for(let k=0;k<r.length;k++)s+=r[k]*x[i-N+1+k];const a=Math.abs(s);if(a>m)m=a}}return m}
function wavAnalyze(buf){const W=wavParse(buf);if(W.err)return W;const {fmt,C,n}=W,sr=fmt.sr,dB=v=>v>0?20*Math.log10(v):-Infinity;
 const lu=loud(C,sr);let tp=0,clip=0,dc=0;C.forEach(x=>{tp=Math.max(tp,tpeak(x));let run=0,s=0;for(let i=0;i<x.length;i++){s+=x[i];if(Math.abs(x[i])>=0.9999){run++;if(run===3)clip++}else run=0}dc=Math.max(dc,Math.abs(s/x.length))});
 const sil=(x,dir)=>{let k=0;const L=x.length;for(let j=0;j<L;j++){const i=dir>0?j:L-1-j;let q=0;for(const c of C)q=Math.max(q,Math.abs(c[i]));if(q>0.001)break;k++}return k/sr};
 let mono=C.length===1;if(C.length>1){let d=0;for(let i=0;i<n;i+=7)d=Math.max(d,Math.abs(C[0][i]-C[1][i]));mono=d<1e-4}
 return {sr,bits:fmt.bits,float:fmt.f===3,ch:fmt.ch,dur:n/sr,I:lu.I,LRA:lu.LRA,Smax:lu.Smax,TP:dB(tp),PLR:dB(tp)-lu.I,clip,dc,head:sil(C[0],1),tail:sil(C[0],-1),mono}}
if(typeof module!=='undefined')module.exports={wavAnalyze};
