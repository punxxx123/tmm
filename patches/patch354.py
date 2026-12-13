import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
rep("const VKVER='353';","const VKVER='354';")
JS=r'''
/*TMM-W354*/
// «2. Отрезок» — волна трека с прозрачным окном отрезка: тянешь окно пальцем, во время прослушивания бежит курсор
function vkPeaks(){const b=VK&&VK.buf;if(!b)return null;if(VK._wpb===b&&VK._wp)return VK._wp;const c=b.getChannelData(0),c2=b.numberOfChannels>1?b.getChannelData(1):null,N=260,step=Math.max(1,Math.floor(c.length/N)),P=new Float32Array(N);let mx=0;
 for(let i=0;i<N;i++){let m=0,s=0,n=0;const a=i*step,e=Math.min(c.length,a+step),st=Math.max(1,Math.floor(step/400));for(let j=a;j<e;j+=st){const v=Math.abs(c[j])+(c2?Math.abs(c2[j]):0);if(v>m)m=v;s+=v*v;n++}P[i]=0.55*m+0.45*Math.sqrt(s/Math.max(1,n))*1.6;if(P[i]>mx)mx=P[i]}
 for(let i=0;i<N;i++)P[i]=Math.pow(P[i]/(mx||1),0.8);const Q=new Float32Array(N);for(let i=0;i<N;i++)Q[i]=(P[Math.max(0,i-1)]+2*P[i]+P[Math.min(N-1,i+1)])/4;VK._wp=Q;VK._wpb=b;return Q}
function vkWaveDraw(){const el=document.getElementById('vkwave');if(!el||!VK||!VK.buf)return;const dpr=Math.min(3,window.devicePixelRatio||1),cw=el.clientWidth||300,ch=el.clientHeight||110;if(el.width!==Math.round(cw*dpr)||el.height!==Math.round(ch*dpr)){el.width=Math.round(cw*dpr);el.height=Math.round(ch*dpr)}
 const g=el.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,cw,ch);const P=vkPeaks();if(!P)return;const dur=VK.buf.duration,D=Math.min(VK.D||15,dur),off=Math.max(0,Math.min(VK.off||0,Math.max(0,dur-D))),pad=6,W=cw-pad*2,mid=ch/2,amp=ch*0.42,X=t=>pad+W*t/dur,x0=X(off),x1=X(off+D);
 g.fillStyle='rgba(255,255,255,.035)';vkRR(g,0,0,cw,ch,16);g.fill();
 const path=()=>{g.beginPath();const n=P.length;g.moveTo(pad,mid);for(let i=0;i<n;i++){const x=pad+W*(i+0.5)/n;g.lineTo(x,mid-Math.max(1.2,P[i]*amp))}g.lineTo(pad+W,mid);for(let i=n-1;i>=0;i--){const x=pad+W*(i+0.5)/n;g.lineTo(x,mid+Math.max(1.2,P[i]*amp))}g.closePath()};
 path();g.fillStyle='rgba(255,255,255,.17)';g.fill();
 // окно
 g.save();vkRR(g,x0,3,Math.max(8,x1-x0),ch-6,12);g.fillStyle='rgba(122,92,255,.16)';g.fill();g.clip();const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'#8f6bff');gr.addColorStop(0.55,'#c58cff');gr.addColorStop(1,'#ffd23f');path();g.shadowColor='rgba(160,120,255,.7)';g.shadowBlur=10;g.fillStyle=gr;g.globalAlpha=0.95;g.fill();
 let ph=-1;try{if(VKP&&VKP.ac&&VKP.t0!=null){const tt=VKP.ac.currentTime-VKP.t0;if(tt>=0&&tt<=D)ph=X(off+tt)}}catch(e){}
 if(ph>=0){g.shadowBlur=0;g.globalAlpha=1;g.fillStyle='rgba(20,16,40,.45)';g.fillRect(ph,0,x1-ph,ch)}g.restore();
 g.strokeStyle='rgba(255,210,63,.9)';g.lineWidth=2;vkRR(g,x0,3,Math.max(8,x1-x0),ch-6,12);g.stroke();
 g.fillStyle='#fff';[x0,x1].forEach(x=>{vkRR(g,x-3,mid-16,6,32,3);g.fill()});
 if(ph>=0){g.save();g.shadowColor='#fff';g.shadowBlur=8;g.fillStyle='#fff';g.fillRect(ph-1,6,2,ch-12);g.restore()}
 const lb=document.getElementById('vkoff');if(lb)lb.textContent=vkMM(off)+'–'+vkMM(off+D)}
function vkWaveInit(){const el=document.getElementById('vkwave');if(!el||el.__wi)return;el.__wi=1;vkWaveDraw();let grab=null;
 const tAt=e=>{const r=el.getBoundingClientRect(),pad=6;return Math.max(0,Math.min(1,(e.clientX-r.left-pad)/(r.width-pad*2)))*VK.buf.duration};
 el.addEventListener('pointerdown',e=>{if(!VK||!VK.buf)return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(x){}const t=tAt(e),D=Math.min(VK.D||15,VK.buf.duration);grab=(t>=VK.off&&t<=VK.off+D)?t-VK.off:D/2;mv(e)});
 const mv=e=>{if(grab==null)return;const dur=VK.buf.duration,D=Math.min(VK.D||15,dur);const o=Math.max(0,Math.min(dur-D,tAt(e)-grab));const n=Math.round(o*10)/10;if(n!==VK.off){VK.off=n;VK.times=null;vkWaveDraw()}};
 el.addEventListener('pointermove',mv);const up=()=>{if(grab==null)return;grab=null;try{if(typeof vkSaveSoon==='function')vkSaveSoon()}catch(x){}try{const sb=document.getElementById('vksync');if(sb&&typeof vkSyncH==='function')sb.innerHTML=vkSyncH()}catch(x){}};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 const loop=()=>{if(!document.body.contains(el))return;if(VKP)vkWaveDraw();else if(el.__was){vkWaveDraw()}el.__was=!!VKP;requestAnimationFrame(loop)};requestAnimationFrame(loop);
 try{new ResizeObserver(()=>vkWaveDraw()).observe(el)}catch(x){}}
{const _v354=vkV;vkV=function(){let h=_v354.apply(this,arguments);try{if(VK&&VK.buf){
 h=h.replace(/<input type="range"[^>]*oninput="VK\.off=\+this\.value;[^"]*">/,'<canvas id="vkwave" style="width:100%;height:110px;display:block;touch-action:none;cursor:grab;margin:6px 0 4px"></canvas>');
 h=h.replace(/<div class="mut" style="font-size:13px">С <b id="vkoff">[^<]*<\/b> · по умолчанию — самый громкий кусок \(обычно припев\)<\/div>/,m=>`<div class="mut" style="font-size:13px;display:flex;justify-content:space-between;gap:8px"><span>Отрезок <b id="vkoff">${vkMM(VK.off||0)}–${vkMM((VK.off||0)+(VK.D||15))}</b> · тяни окно по волне</span><span>${vkMM(VK.buf.duration)}</span></div><div class="mut" style="font-size:12px;margin-top:2px">По умолчанию — самый громкий кусок (обычно припев)</div>`)}}catch(e){}return h}}
{const _r354=render;render=function(){const o=_r354.apply(this,arguments);try{if(typeof pgr!=='undefined'&&pgr==='vmk')requestAnimationFrame(()=>{try{vkWaveInit()}catch(e){}})}catch(e){}return o}}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
open(dst,'w').write(s)
