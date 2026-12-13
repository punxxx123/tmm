import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
# --- Переписка: свой фон и цвет хука
rep("g.fillStyle='#000';g.fillRect(-20,-20,W+40,H+40);","g.fillStyle=vkTTBg();g.fillRect(-20,-20,W+40,H+40);")
rep("g.fillStyle='#fff';L.forEach((l,k)=>g.fillText(l,W/2,300+k*76))","g.fillStyle=vkTTFc();L.forEach((l,k)=>g.fillText(l,W/2,300+k*76))")
# --- Полароиды: чёрный фон, рамки внутри зон, хук выше
rep("const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#3b2f2a');gr.addColorStop(1,'#1d1714');g.fillStyle=gr;g.fillRect(0,0,W,H);","g.fillStyle='#000';g.fillRect(-20,-20,W+40,H+40);")
rep("cx=W/2+((i*53)%120-60),cy=H*0.47+(1-ez)*-900,fw=720,fh=860;","cx=455+((i*53)%60-30),cy=1010+(1-ez)*-1000,fw=640,fh=770;")
rep("g.rect(-320,-fh/2+40,640,640)","g.rect(-285,-fh/2+35,570,570)")
rep("const s=Math.max(640/ph.width,640/ph.height)","const s=Math.max(570/ph.width,570/ph.height)")
rep("g.drawImage(ph,-ph.width*s/2,-fh/2+40+320-ph.height*s/2,ph.width*s,ph.height*s)","g.drawImage(ph,-ph.width*s/2,-fh/2+35+285-ph.height*s/2,ph.width*s,ph.height*s)")
rep("g.fillRect(-320,-fh/2+40,640,640)","g.fillRect(-285,-fh/2+35,570,570)")
rep("vmWrap(g,o.L[i],620)","vmWrap(g,o.L[i],560)")
rep("vkHookDraw(g,o.hook,1080);g.restore()}}\n// 10 Дневник","g.translate(0,-40);vkHookDraw(g,o.hook,1080);g.restore()}}\n// 10 Дневник")
# --- Дневник: всё внутри зон
rep("for(let y=380;y<H;y+=78)","for(let y=420;y<H;y+=78)")
rep("{day:'numeric',month:'long',year:'numeric'}),160,180)","{day:'numeric',month:'long',year:'numeric'}),160,262)")
rep("let y=290;if(title)","let y=345;if(title)")
rep("vmWrap(g,title,W-220)","vmWrap(g,title,700)")
rep("y+=78-((y-380)%78+78)%78}else y=380+78-14;","y+=78-((y-420)%78+78)%78}else y=420+78-14;")
rep("vmWrap(g,tx||' ',W-230)","vmWrap(g,tx||' ',700)")
rep("const yy0=Math.max(y,380+78*2)-14,max=Math.floor((H-120-yy0)/78);","const yy0=Math.max(y,420+78*2)-14,max=Math.floor((1580-yy0)/78)+1;")
JS=r'''
/*TMM-W348*/
// Наши шаблоны сразу рисуются в зонах TikTok (без уменьшения в карточку): панель 0–190, кнопки x≥900 y 880–1700, подпись y≥1600.
const VKTTB=[['k','#000','Чёрный'],['w','#ffffff','Белый'],['p','#1a1030','Фиолетовый'],['n','#0d1b2a','Тёмно-синий'],['c','','Из обложки']];
const VKTTF=[['w','#ffffff'],['y','#ffd23f'],['k','#111111'],['r','#ff4d4d']];
try{VKKEEP.push('cbg','cfc')}catch(e){}
function vkTTBg(){const k=(VK&&VK.cbg)||'k';if(k==='c'){const a=(VK&&VK.pal&&VK.pal.dark)||'#141428';return a}return (VKTTB.find(x=>x[0]===k)||VKTTB[0])[1]}
function vkTTFc(){const b=(VK&&VK.cbg)||'k',k=(VK&&VK.cfc)||(b==='w'?'k':'w');return (VKTTF.find(x=>x[0]===k)||VKTTF[0])[1]}
vkSafe=function(){return true};
function vkHk(o,t){return !!(o.hook&&(o.hall||t<3))}
function vkHkA(o,t){return o.hall?1:Math.min(1,(3-t)/0.4)}
function vkHkH(g,h,W){g.save();g.font='800 54px system-ui,-apple-system,sans-serif';const n=Math.min(3,vmWrap(g,h,W-240).length);g.restore();return n*68+26*1.4}
// тёмная полоса чата: фон, хук, обои, строка ввода. Возвращает {y0,ib}; клип на полосе остаётся — вызывающий делает g.restore() дважды
function vkTTFrame(g,t,o,typed){const W=1080;g.save();g.fillStyle=vkTTBg();g.fillRect(-20,-20,W+40,1960);let hb=230;
 if(o.hook){g.save();g.font='700 60px '+VKF;g.textAlign='center';const L=vmWrap(g,o.hook,900).slice(0,4);g.globalAlpha=vkHk(o,t)?vkHkA(o,t):0;g.fillStyle=vkTTFc();L.forEach((l,k)=>g.fillText(l,W/2,300+k*76));g.restore();hb=300+(L.length-1)*76+30}
 const y0=Math.max(600,hb+70),y1=1585;g.save();g.beginPath();g.rect(0,y0,W,y1-y0);g.clip();g.drawImage(vkWall(),0,y0,W,1000);
 const ib=y1-128;g.fillStyle='#16151c';g.fillRect(0,ib,W,128);g.font='400 44px '+VKF;g.textAlign='left';const bx=812,by=ib+64;
 if(typed){const it=vmWrap(g,typed,640).slice(-1)[0];g.fillStyle='#fff';g.fillText(it,52,ib+80);if(Math.floor(t*2.2)%2===0){g.fillStyle='#9b5cf6';g.fillRect(56+g.measureText(it).width,ib+40,4,54)}g.fillStyle='#8f5cf6';g.beginPath();g.arc(bx,by,42,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(bx-18,by-20);g.lineTo(bx+22,by);g.lineTo(bx-18,by+20);g.lineTo(bx-11,by);g.closePath();g.fill()}
 else{g.fillStyle='#7d7891';g.fillText('Сообщение',52,ib+80);g.strokeStyle='#7d7891';g.lineWidth=5;vkRR(g,bx-10,by-24,20,32,10);g.stroke();g.beginPath();g.arc(bx,by-4,20,0.15,Math.PI-0.15);g.moveTo(bx,by+16);g.lineTo(bx,by+28);g.stroke()}
 return {y0,y1,ib}}
// 7 Голосовое — как «Переписка»
function vkVoiceTT(g,t,D,o){const F=vkTTFrame(g,t,o,'');const y0=F.y0,ib=F.ib;
 const shown=[];o.T.forEach(([a,b],i)=>{if(t>=a){const k=Math.min(1,(t-a)/Math.max(0.4,(b-a)*0.7)),w=o.L[i].split(/\s+/);shown.push(w.slice(0,Math.ceil(w.length*k)).join(' '))}});
 g.font='500 44px '+VKF;const TL=[];shown.forEach(l=>vmWrap(g,l,640).forEach(x=>TL.push(x)));const TV=TL.slice(-5),bw=740,bh=190+(TV.length?TV.length*56+30:0),bx=868-bw;let vy=ib-26-bh;
 g.fillStyle=VKGR(g,y0,F.y1);vkBub(g,bx,vy,bw,bh,30,true);g.fillStyle='#fff';g.beginPath();g.arc(bx+80,vy+88,46,0,7);g.fill();g.fillStyle='#7b55f0';
 if(t<D-0.2){vkRR(g,bx+64,vy+66,12,44,4);g.fill();vkRR(g,bx+84,vy+66,12,44,4);g.fill()}else{g.beginPath();g.moveTo(bx+70,vy+64);g.lineTo(bx+104,vy+88);g.lineTo(bx+70,vy+112);g.fill()}
 const nb=40,pr=Math.min(1,t/D);for(let i=0;i<nb;i++){const h=14+Math.abs(Math.sin(i*1.7)*Math.cos(i*0.6))*50;g.fillStyle=i/nb<pr?'#fff':'rgba(255,255,255,.45)';vkRR(g,bx+150+i*13,vy+88-h/2,7,h,3);g.fill()}
 g.fillStyle='rgba(255,255,255,.75)';g.font='400 30px '+VKF;g.textAlign='left';g.fillText(vkMM(Math.min(t,D)),bx+150,vy+162);const tm=vkClock()+'  ✓✓';g.fillText(tm,bx+bw-30-g.measureText(tm).width,vy+bh-20);
 if(TV.length){g.fillStyle='#fff';g.font='500 44px '+VKF;TV.forEach((l,i)=>g.fillText(l,bx+30,vy+225+i*56))}
 let y=vy-14;if(VK&&VK.inc&&t>=0.25){g.font='400 48px '+VKF;const L=vmWrap(g,VK.inc,560),w=Math.min(740,Math.max(...L.map(l=>g.measureText(l).width))+160),h=L.length*60+58;y-=h;const pop=Math.min(1,(t-0.25)/0.18);g.globalAlpha=pop;g.fillStyle='#26232d';vkBub(g,28,y,w,h,30,false);g.fillStyle='#fff';g.font='500 48px '+VKF;L.forEach((l,k)=>g.fillText(l,58,y+54+k*60));g.fillStyle='rgba(255,255,255,.5)';g.font='400 28px '+VKF;const t2=vkClock();g.fillText(t2,28+w-30-g.measureText(t2).width,y+h-20);g.globalAlpha=1;y-=14}
 if(y-74>y0){g.font='600 36px '+VKF;const dw=g.measureText('Сегодня').width+52;g.fillStyle='rgba(28,26,34,.92)';vkRR(g,450-dw/2,y-66,dw,58,29);g.fill();g.fillStyle='#fff';g.fillText('Сегодня',450-dw/2+26,y-24)}
 g.restore();g.restore()}
// 5 Плеер — как экран текста в музыкальном приложении: текст сверху, трек и кнопки снизу над подписью
function vkPlayerTT(g,t,D,o){const W=1080,H=1920,r=vkRel(),p=P(),im=vkCov();g.save();vkBlurBg(g,im,0.5);g.textAlign='left';
 const hk=vkHk(o,t),hb=hk?250+vkHkH(g,o.hook,1080):200,ly0=hb+60,ly1=1200;
 const cur=vkCur(o,t);g.font='800 66px '+VKF2;const blocks=o.L.map(l=>vmWrap(g,l,780)),bh=B=>B.length*80+34;let off=0;for(let i=0;i<Math.max(0,cur);i++)off+=bh(blocks[i]);
 if(cur>0){const [a]=o.T[cur],k=Math.min(1,(t-a)/0.35);off-=bh(blocks[cur-1])*Math.pow(1-k,3)}
 g.save();g.beginPath();g.rect(0,ly0-10,W,ly1-ly0+10);g.clip();let yy=ly0+66-off;blocks.forEach((B,i)=>{g.fillStyle=i===cur?'#fff':(i<cur?'rgba(255,255,255,.3)':'rgba(255,255,255,.45)');B.forEach((l,k)=>g.fillText(l,70,yy+k*80));yy+=bh(B)});g.restore();
 const cy=1235;if(im&&im.width){g.save();vkRR(g,70,cy,112,112,18);g.clip();g.drawImage(im,70,cy,112,112);g.restore()}else{g.fillStyle='rgba(255,255,255,.2)';vkRR(g,70,cy,112,112,18);g.fill()}
 g.fillStyle='#fff';g.font='700 46px '+VKF2;g.fillText(String(r?r.name:'Трек').slice(0,24),206,cy+50);g.fillStyle='rgba(255,255,255,.65)';g.font='500 38px '+VKF2;g.fillText(String(p&&p.name||'').slice(0,28),206,cy+100);
 const by=1400,pr=Math.min(1,t/D);g.fillStyle='rgba(255,255,255,.3)';vkRR(g,70,by,780,8,4);g.fill();g.fillStyle='#fff';vkRR(g,70,by,780*pr,8,4);g.fill();g.beginPath();g.arc(70+780*pr,by+4,13,0,7);g.fill();
 g.font='500 30px '+VKF2;g.fillStyle='rgba(255,255,255,.7)';const st=(VK.off||0)+t,tot=VK.buf?VK.buf.duration:D;g.fillText(vkMM(st),70,by+52);g.textAlign='right';g.fillText('−'+vkMM(Math.max(0,tot-st)),850,by+52);g.textAlign='left';
 vkCtl(g,460,1520);g.restore();
 if(hk){g.save();g.globalAlpha=vkHkA(o,t);vkHookDraw(g,o.hook,1080);g.restore()}}
// 6 Уведомления — экран блокировки iPhone
function vkNotifTT(g,t,D,o){const W=1080,p=P(),im=vkCov(),who=String(p&&p.name||'Артист').slice(0,20);g.save();vkBlurBg(g,im,0.3);g.textAlign='center';g.fillStyle='rgba(255,255,255,.88)';g.font='600 44px '+VKF2;g.fillText(new Date().toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'}),W/2,275);g.font='700 230px '+VKF2;g.fillStyle='rgba(255,255,255,.95)';g.fillText(vkClock(),W/2,495);
 const hk=vkHk(o,t),hh=o.hook?vkHkH(g,o.hook,920):0,hy=1580-hh,lim=o.hook?hy-30:1560;
 const N=[];o.T.forEach(([a,b],i)=>{if(t>=a)N.push({tx:o.L[i],at:a,i})});const vis=N.slice().reverse();let y=575;g.textAlign='left';
 const ini=who.slice(0,1).toUpperCase();
 for(let n=0;n<vis.length;n++){const m=vis[n];g.font='500 40px '+VKF2;const L=vmWrap(g,m.tx,560).slice(0,3),h=104+L.length*50,k=Math.min(1,(t-m.at)/0.3),dy=n===0?-(1-k)*110:0;if(y+h+24>lim)break;g.globalAlpha=n===0?k:1;
  g.fillStyle='rgba(255,255,255,.07)';vkRR(g,100,y+dy+h-6,720,30,24);g.fill();g.fillStyle='rgba(255,255,255,.05)';vkRR(g,70,y+dy+h-16,780,28,26);g.fill();
  g.fillStyle='rgba(28,20,22,.62)';vkRR(g,40,y+dy,820,h,46);g.fill();g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=2;vkRR(g,40,y+dy,820,h,46);g.stroke();
  const ax=118,ay=y+dy+h/2;const ag=g.createLinearGradient(ax-50,ay-50,ax+50,ay+50);ag.addColorStop(0,'#8e7bff');ag.addColorStop(1,'#e2557a');g.fillStyle=ag;g.beginPath();g.arc(ax,ay,50,0,7);g.fill();g.fillStyle='#fff';g.font='700 46px '+VKF2;g.textAlign='center';g.fillText(ini,ax,ay+16);
  const cnt=String(N.length-n);g.fillStyle='#fff';g.beginPath();g.arc(ax+40,ay-40,22,0,7);g.fill();g.fillStyle='#111';g.font='700 26px '+VKF2;g.fillText(cnt,ax+40,ay-31);g.textAlign='left';
  g.fillStyle='#fff';g.font='700 40px '+VKF2;g.fillText(who,196,y+dy+62);g.textAlign='right';g.fillStyle='rgba(255,255,255,.55)';g.font='500 32px '+VKF2;g.fillText(n===0?'сейчас':n+' мин назад',830,y+dy+60);g.textAlign='left';
  g.fillStyle='rgba(255,255,255,.92)';g.font='500 40px '+VKF2;L.forEach((l,j)=>g.fillText(l,196,y+dy+114+j*50));g.globalAlpha=1;y+=h+40}
 g.restore();if(hk){g.save();g.globalAlpha=vkHkA(o,t);g.translate(0,hy-250);vkHookDraw(g,o.hook,920);g.restore()}}
// 8 Поиск — как Safari
function vkSearchTT(g,t,D,o){const W=1080,r=vkRel(),p=P(),im=vkCov();g.save();g.fillStyle='#fff';g.fillRect(-20,-20,W+40,1960);
 const hk=vkHk(o,t),hb=o.hook?250+vkHkH(g,o.hook,1080):200;g.fillStyle='#f2f2f7';g.fillRect(-20,-20,W+40,hb+200);g.fillStyle='#d1d1d6';g.fillRect(0,hb+178,W,2);
 const q=String(VK.q||('песня где '+String((o.L[0]||'').toLowerCase()).slice(0,40))).trim(),k=Math.min(1,Math.max(0,(t-0.3)/2.6)),qq=q.slice(0,Math.ceil(q.length*k)),sy=hb+40;
 g.fillStyle='#e3e3e8';vkRR(g,40,sy,1000,112,30);g.fill();g.strokeStyle='#8e8e93';g.lineWidth=5;g.beginPath();g.arc(100,sy+52,18,0,7);g.stroke();g.beginPath();g.moveTo(113,sy+65);g.lineTo(130,sy+82);g.stroke();
 g.textAlign='left';g.fillStyle=qq?'#000':'#8e8e93';g.font='400 44px '+VKF2;let ql=qq||'Поиск или имя сайта';if(qq&&g.measureText(ql).width>760){while(ql.length>1&&g.measureText('…'+ql).width>760)ql=ql.slice(1);ql='…'+ql}g.fillText(ql,152,sy+72);if(k<1&&Math.floor(t*2.2)%2===0){g.fillStyle='#007aff';g.fillRect(156+g.measureText(ql).width,sy+30,4,54)}
 if(k>=1){g.strokeStyle='#8e8e93';g.lineWidth=5;g.beginPath();g.arc(990,sy+56,20,-1.2,4.2);g.stroke()}
 const t1=3.2;let y=hb+250;
 if(t<t1&&qq){g.font='400 42px '+VKF2;[q,q+' текст',q+' слушать'].forEach((s1,i)=>{g.fillStyle='#8e8e93';g.beginPath();g.arc(70,y+i*100-14,14,0,7);g.lineWidth=4;g.strokeStyle='#8e8e93';g.stroke();g.fillStyle='#000';let x=s1;while(x.length>1&&g.measureText(x).width>720)x=x.slice(0,-1);g.fillText(x,110,y+i*100);g.fillStyle='#e5e5ea';g.fillRect(110,y+i*100+38,750,2)})}
 if(t>=t1){const a=Math.min(1,(t-t1)/0.3);g.globalAlpha=a;const nm=String(r?r.name:'Трек'),ar=String(p&&p.name||'');
  g.fillStyle='#6b6b70';g.font='400 30px '+VKF2;g.fillText('music · '+nm.toLowerCase().slice(0,20),50,y);y+=58;g.fillStyle='#1a0dab';g.font='500 44px '+VKF2;vmWrap(g,'«'+nm+'» — '+ar+' — слушать онлайн',600).slice(0,2).forEach(l=>{g.fillText(l,50,y);y+=54});
  if(im&&im.width){g.save();vkRR(g,690,y-150,170,170,16);g.clip();g.drawImage(im,690,y-150,170,170);g.restore()}g.fillStyle='#4d5156';g.font='400 36px '+VKF2;g.fillText('Трек · '+ar.slice(0,24),50,y+6);y+=70;g.fillStyle='#e5e5ea';g.fillRect(40,y,820,2);y+=70;
  g.fillStyle='#6b6b70';g.font='400 30px '+VKF2;g.fillText('lyrics · текст песни',50,y);y+=58;g.fillStyle='#1a0dab';g.font='500 44px '+VKF2;g.fillText(('Текст песни «'+nm+'»').slice(0,34),50,y);y+=74;
  const cur=vkCur(o,t);g.font='600 50px '+VKF2;for(let i=0;i<o.T.length;i++){const [a1]=o.T[i];if(t<a1&&i!==cur)break;const L=vmWrap(g,o.L[i],800);g.fillStyle=i===cur?'#000':'#9a9aa0';for(const l of L){if(y>1560)break;g.fillText(l,50,y);y+=64}y+=18}
  g.globalAlpha=1}
 g.restore();if(hk){const hc=VK.hc;if(!hc||hc==='w'||hc==='n')VK.hc='k';try{g.save();g.globalAlpha=vkHkA(o,t);vkHookDraw(g,o.hook,1080);g.restore()}finally{VK.hc=hc}}}
{const _d348=vkDraw2;vkDraw2=function(g,t,D,lv,o){if(o&&!g.__in343){const F={4:vkChatTT,5:vkPlayerTT,6:vkNotifTT,7:vkVoiceTT,8:vkSearchTT,9:vkPola,10:vkDiary}[o.st];if(F){F(g,t,D,o);if(VK&&VK.efx==='cam')vkFinish(g,t,D);return}}return _d348.apply(this,arguments)}}
// экран: без «Под TikTok»; «Зоны TikTok» — только для текста поверх своего фона; для «Переписки»/«Голосового» — фон и цвет хука вместо плашки
{const _v348=vkV;vkV=function(){let h=_v348.apply(this,arguments);try{const S=vkSts();
 h=h.replace(/<button class="chip"[^>]*onclick="VK\.safe=vkSafe\(\)\?0:1;render\(\)">[^<]*<\/button>/,'');
 if(!S.some(x=>x===0||x===1||x===3)){h=h.replace(/<button class="chip"[^>]*onclick="VK\.sz=VK\.sz\?0:1;render\(\)">Зоны TikTok<\/button>/,'');h=h.replace(/<div class="mut" style="font-size:12px;margin-top:6px">Красное — [^<]*<\/div>/,'');VK.sz=0}
 else h=h.replace('С «Под TikTok» шаблоны сами уходят из этих зон.','Наши шаблоны сами уходят из этих зон — проверь только свой фон.');
 const plate=S.some(x=>[0,1,3,5,6,8,9].includes(x)),tt=S.some(x=>x===4||x===7);
 if(tt){const cb=(VK.cbg||'k'),fc=(VK.cfc||(cb==='w'?'k':'w'));const dot=(on,bg,js,ti)=>`<button title="${ti||''}" style="width:34px;height:34px;min-height:34px;border-radius:50%;padding:0;margin:0 8px 6px 0;background:${bg};border:${on?'3px solid #ffd23f':'2px solid #555'}" onclick="${js};render()"></button>`;
  const bgs=VKTTB.map(([k,c,n])=>dot(cb===k,k==='c'?'linear-gradient(135deg,#ff6b6b,#7a5cff)':c,`VK.cbg='${k}'`,n)).join(''),fcs=VKTTF.map(([k,c])=>dot(fc===k,c,`VK.cfc='${k}'`)).join('');
  const blk=`<div class="mut" style="font-size:13px;margin:4px 0">${S.length>1?'«Переписка»/«Голосовое» — фон вокруг чата:':'Фон вокруг чата:'}</div><div>${bgs}</div><div class="mut" style="font-size:13px;margin:4px 0">Цвет хука:</div><div>${fcs}</div>`;
  h=h.replace(/<div class="mut" style="font-size:13px;margin:4px 0">Плашка хука:<\/div><div>[\s\S]*?<\/div>(?=<div class="mut" style="font-size:13px">Хук на экране:)/,m=>(plate?m:'')+blk)}
}catch(e){}return h}}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
open(dst,'w').write(s)
