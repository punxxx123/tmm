import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
rep("const VKVER='356';","const VKVER='357';")
rep('<canvas id="vkwave" style="width:100%;height:110px;display:block;touch-action:none;cursor:grab;margin:6px 0 4px"></canvas>','<canvas id="vkwave" style="width:100%;height:110px;display:block;touch-action:pan-y;cursor:grab;margin:6px 0 4px"></canvas>')
i=s.index("function vkWaveInit(){");j=s.index("\n{const _v354=vkV;",i)
NEW=r'''function vkWaveInit(){const el=document.getElementById('vkwave');if(!el||el.__wi)return;el.__wi=1;vkWaveDraw();/*TMM-W357: окно двигается только горизонтальным жестом — вертикальный свайп листает экран*/
 let st=null,grab=null;const tAt=x=>{const r=el.getBoundingClientRect(),pad=6;return Math.max(0,Math.min(1,(x-r.left-pad)/(r.width-pad*2)))*VK.buf.duration};
 const setOff=x=>{const dur=VK.buf.duration,D=Math.min(VK.D||15,dur);const o=Math.max(0,Math.min(dur-D,tAt(x)-grab));const n=Math.round(o*10)/10;if(n!==VK.off){VK.off=n;VK.times=null;vkWaveDraw()}};
 el.addEventListener('pointerdown',e=>{if(!VK||!VK.buf)return;st={x:e.clientX,y:e.clientY,id:e.pointerId,mouse:e.pointerType==='mouse'};grab=null;if(st.mouse){e.preventDefault();begin(e);setOff(e.clientX)}});
 const begin=e=>{try{el.setPointerCapture(e.pointerId)}catch(x){}const t=tAt(st.x),D=Math.min(VK.D||15,VK.buf.duration);grab=(t>=VK.off&&t<=VK.off+D)?t-VK.off:D/2;el.style.cursor='grabbing'};
 el.addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;if(grab==null){const dx=Math.abs(e.clientX-st.x),dy=Math.abs(e.clientY-st.y);if(dy>10&&dy>dx){st=null;return}if(dx>10&&dx>dy*1.2)begin(e);else return}e.preventDefault();setOff(e.clientX)});
 const up=()=>{const was=grab!=null;st=null;grab=null;el.style.cursor='grab';if(!was)return;try{if(typeof vkSaveSoon==='function')vkSaveSoon()}catch(x){}try{const sb=document.getElementById('vksync');if(sb&&typeof vkSyncH==='function')sb.innerHTML=vkSyncH()}catch(x){}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 const loop=()=>{if(!document.body.contains(el))return;if(VKP)vkWaveDraw();else if(el.__was){vkWaveDraw()}el.__was=!!VKP;requestAnimationFrame(loop)};requestAnimationFrame(loop);
 try{new ResizeObserver(()=>vkWaveDraw()).observe(el)}catch(x){}}'''
s=s[:i]+NEW+s[j:]
rep("<span>Отрезок <b id=\"vkoff\">${vkMM(VK.off||0)}–${vkMM((VK.off||0)+(VK.D||15))}</b> · тяни окно по волне</span>","<span>Отрезок <b id=\"vkoff\">${vkMM(VK.off||0)}–${vkMM((VK.off||0)+(VK.D||15))}</b> · веди окно пальцем вбок</span>")
open(dst,'w').write(s)
