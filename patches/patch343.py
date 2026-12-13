import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:80])
    s=s.replace(a,b)
# grain: без абсолютного setTransform (ломал масштаб превью)
rep("g.translate((fz*97)%256,(fz*53)%256);g.fillRect(-256,-256,W+512,H+512);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1}",
    "g.save();g.translate((fz*97)%256,(fz*53)%256);g.fillRect(-256,-256,W+512,H+512);g.restore();g.globalAlpha=1}")
# текстовые стили — центр левее кнопок, ширина 760
rep("const L=vmWrap(g,o.L[cur],W-170),dy=18*(1-ez);L.forEach((l,k)=>g.fillText(l,W/2,H*0.52+(k-(L.length-1)/2)*116+dy))",
    "const L=vmWrap(g,o.L[cur],vkSW()),dy=18*(1-ez);L.forEach((l,k)=>g.fillText(l,vkCX(),H*0.52+(k-(L.length-1)/2)*116+dy))")
rep("else{const y0=H*0.74;","else{const y0=vkSafe()?1250:H*0.74;")
rep("const L=vmWrap(g,o.L[i],W-160).slice(0,2);L.forEach((l,j)=>g.fillText(l,W/2,y0+(k-1)*150+j*82))",
    "const L=vmWrap(g,o.L[i],vkSafe()?760:W-160).slice(0,2);L.forEach((l,j)=>g.fillText(l,vkCX(),y0+(k-1)*150+j*82))")
rep("g.fillRect(W/2-60,y0+86,120,8)","g.fillRect(vkCX()-60,y0+86,120,8)")
rep("if(lw&&lw+sp+ww>W-170){lines.push([]);lw=0}","if(lw&&lw+sp+ww>vkSW()){lines.push([]);lw=0}")
rep("let xx=(W-tw)/2;","let xx=vkCX()-tw/2;")
JS=r'''
/*TMM-W343*/
function vkSafe(){try{return !(VK&&VK.safe===0)}catch(e){return true}}
function vkCX(){return vkSafe()?470:540}
function vkSW(){return vkSafe()?760:910}
try{VKKEEP.push('safe')}catch(e){}
const VKCARD={x:72,y:205,w:776,h:1380,r:44};
function vkRR(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
{const _d343=vkDraw2;vkDraw2=function(g,t,D,lv,o){
 if(!vkSafe()||!o||!VKFULL.has(o.st)||g.__in343)return _d343.apply(this,arguments);
 const c=vkDraw2.off||(vkDraw2.off=document.createElement('canvas'));if(c.width!==1080){c.width=1080;c.height=1920}
 const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,1080,1920);x.__in343=1;
 try{_d343.call(this,x,t,D,lv,o)}finally{x.__in343=0}
 let im=null;try{const cv=vkCov();if(cv&&cv.width)im=cv;else if(o.im&&o.im.width)im=o.im}catch(e){}
 g.save();vkBlurBg(g,im,0.55);g.restore();
 const C=VKCARD;g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=60;g.shadowOffsetY=18;g.fillStyle='#000';vkRR(g,C.x,C.y,C.w,C.h,C.r);g.fill();g.restore();
 g.save();vkRR(g,C.x,C.y,C.w,C.h,C.r);g.clip();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,C.x,C.y,C.w,C.h);g.restore();
 g.save();g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=3;vkRR(g,C.x,C.y,C.w,C.h,C.r);g.stroke();g.restore()}}
{const _v343=vkV;vkV=function(){let h=_v343.apply(this,arguments);try{
 const b='onclick="VK.sz=VK.sz?0:1;render()">Зоны TikTok</button>';
 if(h.includes(b))h=h.replace(b,b+`<button class="chip" style="width:auto;padding:8px 12px;margin:0;${vkSafe()?'background:#3ddc84;color:#111':''}" onclick="VK.safe=vkSafe()?0:1;render()">${vkSafe()?'✓ Под TikTok':'Во весь экран'}</button>`);
 h=h.replace('Красное — куда лягут кнопки и подпись TikTok. Важный текст держи вне этих зон.','Красное — куда лягут кнопки и подпись TikTok. С «Под TikTok» шаблоны сами уходят из этих зон.');
}catch(e){}return h}}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
open(dst,'w').write(s)
