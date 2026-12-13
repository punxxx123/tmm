import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
# фон под карточкой — чёрный, без размытой обложки
rep("g.save();vkBlurBg(g,im,0.55);g.restore();","g.save();g.fillStyle='#000';g.fillRect(-20,-20,1120,1960);g.restore();")
# переписка под TikTok — отдельная отрисовка
rep("if(!vkSafe()||!o||!VKFULL.has(o.st)||g.__in343)return _d343.apply(this,arguments);",
    "if(!vkSafe()||!o||!VKFULL.has(o.st)||g.__in343)return _d343.apply(this,arguments);if(o.st===4){vkChatTT(g,t,D,o);return}")
JS=r'''
/*TMM-W345*/
// «Переписка» как скрин из Telegram в TikTok: чёрный фон, хук текстом сверху, кусок чата посередине
function vkWall(){if(vkWall.c)return vkWall.c;const c=document.createElement('canvas');c.width=1080;c.height=1000;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,1080,1000);gr.addColorStop(0,'#2b1f4d');gr.addColorStop(0.55,'#221a3d');gr.addColorStop(1,'#1a1330');x.fillStyle=gr;x.fillRect(0,0,1080,1000);
 x.strokeStyle='rgba(255,255,255,.075)';x.lineWidth=4;x.lineCap='round';let sd=7;const R=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
 for(let i=0;i<70;i++){const cx=R()*1080,cy=R()*1000,s=26+R()*34,k=Math.floor(R()*6),a=R()*6.28;x.save();x.translate(cx,cy);x.rotate(a);x.beginPath();
  if(k===0)x.arc(0,0,s/2,0,7);
  else if(k===1){for(let j=0;j<5;j++){const q=j*1.2566;x.lineTo(Math.cos(q)*s/2,Math.sin(q)*s/2);x.lineTo(Math.cos(q+.628)*s/5,Math.sin(q+.628)*s/5)}x.closePath()}
  else if(k===2){x.moveTo(0,s/3);x.bezierCurveTo(-s/1.6,-s/6,-s/5,-s/1.6,0,-s/5);x.bezierCurveTo(s/5,-s/1.6,s/1.6,-s/6,0,s/3)}
  else if(k===3){x.moveTo(-s/2,0);x.quadraticCurveTo(-s/4,-s/3,0,0);x.quadraticCurveTo(s/4,s/3,s/2,0)}
  else if(k===4){x.rect(-s/2.4,-s/3,s/1.2,s/1.5);x.moveTo(-s/2.4,-s/3);x.lineTo(0,0);x.lineTo(s/2.4,-s/3)}
  else{x.arc(0,0,s/2,0.3,5.9);x.moveTo(s/2,0);x.arc(0,0,s/5,0,7)}
  x.stroke();x.restore()}
 return vkWall.c=c}
function vkChatTT(g,t,D,o){const W=1080,H=1920;g.save();g.fillStyle='#000';g.fillRect(-20,-20,W+40,H+40);
 // хук сверху
 const hk=o.hook&&(o.hall||t<3);let hb=230;
 if(o.hook){g.save();g.font='700 60px '+VKF;g.textAlign='center';const L=vmWrap(g,o.hook,900).slice(0,4);g.globalAlpha=hk?(o.hall?1:Math.min(1,(3-t)/0.4)):0;g.fillStyle='#fff';L.forEach((l,k)=>g.fillText(l,W/2,300+k*76));g.restore();hb=300+(L.length-1)*76+30}
 const y0=Math.max(600,hb+70),y1=1585,bh=y1-y0;
 g.save();g.beginPath();g.rect(0,y0,W,bh);g.clip();g.drawImage(vkWall(),0,y0,W,1000);
 // строка ввода
 let typed='';o.T.forEach(([a,b],i)=>{const td=Math.min(0.9,(b-a)*0.6);if(t>=a&&t<a+td)typed=o.L[i].slice(0,Math.ceil(o.L[i].length*Math.min(1,(t-a)/td)))});
 const ib=y1-128;g.fillStyle='#1e1b29';g.fillRect(0,ib,W,128);g.font='400 44px '+VKF;g.textAlign='left';
 if(typed){const it=vmWrap(g,typed,640).slice(-1)[0];g.fillStyle='#fff';g.fillText(it,52,ib+80);if(Math.floor(t*2.2)%2===0){g.fillStyle='#8b6cff';g.fillRect(56+g.measureText(it).width,ib+40,4,54)}}
 else{g.fillStyle='#7d7891';g.fillText('Сообщение',52,ib+80)}
 const bx=812,by=ib+64;if(typed){g.fillStyle='#8b6cff';g.beginPath();g.arc(bx,by,42,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(bx-18,by-20);g.lineTo(bx+22,by);g.lineTo(bx-18,by+20);g.lineTo(bx-11,by);g.closePath();g.fill()}
 else{g.strokeStyle='#7d7891';g.lineWidth=5;g.beginPath();g.moveTo(bx-10,by-22);g.arcTo(bx+10,by-22,bx+10,by+6,10);g.arcTo(bx+10,by+6,bx-10,by+6,10);g.arcTo(bx-10,by+6,bx-10,by-22,10);g.arcTo(bx-10,by-22,bx+10,by-22,10);g.stroke();g.beginPath();g.arc(bx,by-4,20,0.15,Math.PI-0.15);g.moveTo(bx,by+16);g.lineTo(bx,by+28);g.stroke()}
 // сообщения
 const M=[];if(VK&&VK.inc&&t>=0.25)M.push({tx:VK.inc,out:false,at:0.25});o.T.forEach(([a,b],i)=>{const td=Math.min(0.9,(b-a)*0.6);if(t>=a+td)M.push({tx:o.L[i],out:true,at:a+td})});
 g.font='400 48px '+VKF;const pad=30,lh=60,maxW=740;
 const B=M.map(m=>{const L=vmWrap(g,m.tx,maxW-pad*2-50);const w=Math.min(maxW,Math.max(...L.map(l=>g.measureText(l).width))+pad*2+(m.out?140:100));return Object.assign({},m,{L,w,h:L.length*lh+58})});
 let y=ib-26;for(let i=B.length-1;i>=0;i--){const m=B[i];y-=m.h;if(y+m.h<y0)break;const pop=m.at>0?Math.min(1,(t-m.at)/0.18):1,x=m.out?868-m.w:28,yy=y+(1-pop)*20;g.globalAlpha=pop;
  g.fillStyle=m.out?'#6a4fc8':'rgba(46,40,64,.96)';vkBub(g,x,yy,m.w,m.h,30,m.out);g.fillStyle='#fff';g.font='400 48px '+VKF;m.L.forEach((l,k)=>g.fillText(l,x+pad,yy+lh+k*lh-6));
  g.fillStyle=m.out?'rgba(255,255,255,.72)':'rgba(255,255,255,.5)';g.font='400 28px '+VKF;const tm=vkClock()+(m.out?'  ✓✓':'');g.fillText(tm,x+m.w-pad-g.measureText(tm).width,yy+m.h-20);g.globalAlpha=1;y-=14}
 g.restore();g.restore()}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
open(dst,'w').write(s)
