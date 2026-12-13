#!/usr/bin/env python3
"""ТММ v339 — «Видео за минуту» (владелец 13.12 «всё делаем, если не подойдут — уберём»):
1) Новые форматы: 5 «Плеер» (экран текста песни в музыкальном приложении), 6 «Уведомления» (экран блокировки, строки — уведомления),
   7 «Голосовое» (голосовое в чате + расшифровка строк), 8 «Поиск» (запрос печатается → выдача с треком → текст), 9 «Полароиды»
   (свои фото/обложка полароидами + рукописная строка), 10 «Дневник» (бумага, печатная машинка); эффект «Камкордер» (REC, батарея, дата).
2) Выбор до 3 форматов (VK.sts): «Собрать» делает по ролику на каждый; один выбран — как раньше 3 вариации. «🎲 3 случайных» —
   выбирает 3 случайных формата и сразу собирает.
3) «Переписка»/«Голосовое»: входящее сообщение перед песней (VK.inc) — заготовки от неё/от него или своё; «я отвечаю песней».
Маркер /*TMM-W339*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W339*/' in s: sys.exit('v339 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
rep("o.T.forEach(([a,b],i)=>{const td=Math.min(0.9,(b-a)*0.6);if(t>=a+td)M.push(","if(VK&&VK.inc&&t>=0.25)M.push({tx:VK.inc,out:false,at:0.25});o.T.forEach(([a,b],i)=>{const td=Math.min(0.9,(b-a)*0.6);if(t>=a+td)M.push(")
rep("const VKST=['Крупно по центру','Построчно снизу','Заметки','Слово за словом','Переписка']","const VKST=['Крупно по центру','Построчно снизу','Заметки','Слово за словом','Переписка','Плеер','Уведомления','Голосовое','Поиск','Полароиды','Дневник']")
rep('\n</script><!--QA309b-->',r"""
/*TMM-W339*/
const VKFULL=new Set([2,4,5,6,7,8,9,10]),VKORD=[0,1,3,2,4,7,5,6,8,9,10];
function vkSts(){if(!VK)return [0];if(!Array.isArray(VK.sts)||!VK.sts.length||(VK.sts.length===1&&VK.sts[0]!==(VK.st||0)))VK.sts=[VK.st||0];return VK.sts}
function vkTog(k){const S=vkSts().slice(),i=S.indexOf(k);if(i>=0){if(S.length>1)S.splice(i,1)}else{S.push(k);if(S.length>3)S.shift()}VK.sts=S;VK.st=S.includes(k)?k:S[0];render()}
function vkRand3(){const A=VKORD.slice();for(let i=A.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[A[i],A[j]]=[A[j],A[i]]}VK.sts=A.slice(0,3);VK.st=VK.sts[0];VK.rnd=1;return vkBuild(0)}
{const _vv=vkVars;vkVars=function(){const S=vkSts();if(S.length>=2)return S.map(st=>({st,bg:VK.bg||'cover',label:VKST[st]}));const st=S[0];VK.st=st;if(VKFULL.has(st)&&st!==2&&st!==4){const o=VKORD.filter(x=>x!==st);return [{st,bg:VK.bg||'cover',label:'Как выбрал: '+VKST[st]},{st:o[2],bg:VK.bg||'cover',label:'Стиль: '+VKST[o[2]]},{st:o[0],bg:VK.bg||'cover',label:'Стиль: '+VKST[o[0]]}]}return _vv.apply(this,arguments)}}
// ---- общие
const VKF2='system-ui,-apple-system,"SF Pro Text",sans-serif';
function vkCov(){try{const r=vkRel();if(!r||!r.cover)return null;if(VK._cv&&VK._cvs===r.cover)return VK._cv;const im=new Image();im.src=r.cover;VK._cv=im;VK._cvs=r.cover;return im}catch(e){return null}}
function vkBlurBg(g,im,dark){const W=1080,H=1920;g.fillStyle='#111';g.fillRect(0,0,W,H);if(im&&im.width){const c=vkBlurBg.c||(vkBlurBg.c=document.createElement('canvas'));c.width=27;c.height=48;const x=c.getContext('2d'),s=Math.max(27/im.width,48/im.height);x.drawImage(im,(27-im.width*s)/2,(48-im.height*s)/2,im.width*s,im.height*s);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,-60,-60,W+120,H+120)}else{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#3a2a6a');gr.addColorStop(1,'#120c24');g.fillStyle=gr;g.fillRect(0,0,W,H)}g.fillStyle=`rgba(0,0,0,${dark})`;g.fillRect(0,0,W,H)}
function vkCur(o,t){return o.T.findIndex(x=>t>=x[0]&&t<x[1])}
function vkMM(x){x=Math.max(0,x);return Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')}
// 5 Плеер
function vkPlayer(g,t,D,o){const W=1080,H=1920,r=vkRel(),p=P(),im=vkCov();g.save();vkBlurBg(g,im,0.45);g.textAlign='left';
 const hy=o.hook&&(o.hall||t<3)?300+Math.min(3,vmWrap(g,o.hook,840).length)*68+40:180;
 if(im&&im.width)g.drawImage(im,60,hy,150,150);else{g.fillStyle='#333';g.fillRect(60,hy,150,150)}g.fillStyle='#fff';g.font='700 48px '+VKF2;g.fillText(String(r?r.name:'Трек').slice(0,22),240,hy+66);g.fillStyle='rgba(255,255,255,.65)';g.font='500 40px '+VKF2;g.fillText(String(p&&p.name||'').slice(0,26),240,hy+122);
 const cur=vkCur(o,t),y0=hy+340;g.font='800 76px '+VKF2;let y=y0;const blocks=o.L.map(l=>vmWrap(g,l,W-150));let off=0;for(let i=0;i<Math.max(0,cur);i++)off+=blocks[i].length*90+40;
 if(cur>=0){const [a]=o.T[cur],k=Math.min(1,(t-a)/0.35),prev=cur>0?blocks[cur-1].length*90+40:0;off-=prev*(1-(1-Math.pow(1-k,3)))}
 g.save();g.beginPath();g.rect(0,y0-90,W,H-420-(y0-90));g.clip();blocks.forEach((B,i)=>{let yy=y0-off;for(let j=0;j<i;j++)yy+=blocks[j].length*90+40;g.fillStyle=i===cur?'#fff':(i<cur?'rgba(255,255,255,.28)':'rgba(255,255,255,.4)');B.forEach((l,k)=>g.fillText(l,70,yy+k*90))});g.restore();
 const by=H-330,pr=Math.min(1,t/D);g.fillStyle='rgba(255,255,255,.3)';vkRR(g,70,by,W-140,10,5);g.fill();g.fillStyle='#fff';vkRR(g,70,by,(W-140)*pr,10,5);g.fill();g.font='500 32px '+VKF2;g.fillStyle='rgba(255,255,255,.7)';const st=(VK.off||0)+t,tot=VK.buf?VK.buf.duration:D;g.fillText(vkMM(st),70,by+60);g.textAlign='right';g.fillText('−'+vkMM(tot-st),W-70,by+60);
 g.textAlign='center';g.fillStyle='#fff';g.font='400 84px '+VKF2;g.fillText('⏮',W/2-220,by+190);g.fillText('⏭',W/2+220,by+190);g.fillRect(W/2-34,by+120,22,80);g.fillRect(W/2+12,by+120,22,80);g.restore();
 if(o.hook&&(o.hall||t<3)){g.save();g.globalAlpha=o.hall?1:Math.min(1,(3-t)/0.4);vkHookDraw(g,o.hook,1080);g.restore()}}
// 6 Уведомления
function vkNotif(g,t,D,o){const W=1080,H=1920,p=P(),im=vkCov(),who=String(p&&p.name||'Артист').slice(0,22);g.save();vkBlurBg(g,im,0.25);g.textAlign='center';g.fillStyle='rgba(255,255,255,.9)';g.font='600 46px '+VKF2;g.fillText(new Date().toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'}),W/2,300);g.font='700 250px '+VKF2;g.fillStyle='#fff';g.fillText(vkClock(),W/2,540);
 const N=[];o.T.forEach(([a,b],i)=>{if(t>=a)N.push({tx:o.L[i],at:a})});const vis=N.slice(-6).reverse();let y=680;g.textAlign='left';
 vis.forEach((n,i)=>{g.font='500 44px '+VKF2;const L=vmWrap(g,n.tx,W-300).slice(0,3),h=130+L.length*54,k=Math.min(1,(t-n.at)/0.3),dy=i===0?-(1-k)*120:0;g.globalAlpha=i===0?k:Math.max(0.35,1-i*0.12);g.fillStyle='rgba(40,40,46,.72)';vkRR(g,50,y+dy,W-100,h,44);g.fill();
  const gr=g.createLinearGradient(90,y+dy+40,170,y+dy+120);gr.addColorStop(0,'#5df37c');gr.addColorStop(1,'#1fb84a');g.fillStyle=gr;vkRR(g,90,y+dy+40,80,80,20);g.fill();g.fillStyle='#fff';g.font='700 46px '+VKF2;g.fillText('✉',106,y+dy+98);
  g.font='700 44px '+VKF2;g.fillText(who,200,y+dy+80);g.textAlign='right';g.fillStyle='rgba(255,255,255,.6)';g.font='500 34px '+VKF2;g.fillText(i===0?'сейчас':i+' мин назад',W-90,y+dy+80);g.textAlign='left';g.fillStyle='#fff';g.font='500 44px '+VKF2;L.forEach((l,j)=>g.fillText(l,200,y+dy+138+j*54));y+=h+22;g.globalAlpha=1});
 g.restore();if(o.hook&&(o.hall||t<3)){g.save();g.globalAlpha=o.hall?1:Math.min(1,(3-t)/0.4);g.translate(0,1300);vkHookDraw(g,o.hook,1080);g.restore()}}
// 7 Голосовое
function vkVoice(g,t,D,o){const W=1080,H=1920,p=P(),to=String(VK&&VK.to||(p&&p.vg==='f'?'Он':'Она')).slice(0,24);g.save();g.fillStyle='#0e1621';g.fillRect(0,0,W,H);
 g.fillStyle='#17212b';g.fillRect(0,0,W,230);g.fillStyle='#6ab3f3';g.font='400 64px '+VKF2;g.textAlign='left';g.fillText('‹',40,165);g.fillStyle='#e0877b';g.beginPath();g.arc(170,145,56,0,7);g.fill();g.fillStyle='#fff';g.font='600 54px '+VKF2;g.textAlign='center';g.fillText(to.slice(0,1).toUpperCase(),170,164);g.textAlign='left';g.font='600 48px '+VKF2;g.fillText(to,250,132);g.fillStyle='#7f91a4';g.font='400 36px '+VKF2;g.fillText('в сети',250,184);
 const ib=H-190;g.fillStyle='#17212b';g.fillRect(0,ib,W,190);g.font='400 46px '+VKF2;g.fillStyle='#6d7f8f';g.fillText('Сообщение',60,ib+108);g.fillStyle='#2b3a4a';g.beginPath();g.arc(W-90,ib+92,52,0,7);g.fill();g.fillStyle='#fff';g.fillRect(W-100,ib+64,20,40);g.beginPath();g.arc(W-90,ib+104,22,0,Math.PI);g.strokeStyle='#fff';g.lineWidth=5;g.stroke();
 const top=o.hook&&(o.hall||t<3)?290+Math.min(3,vmWrap(g,o.hook,840).length)*68+60:250;let y=ib-40;
 // голосовое
 const cur=vkCur(o,t),shown=[];o.T.forEach(([a,b],i)=>{if(t>=a){const k=Math.min(1,(t-a)/Math.max(0.4,(b-a)*0.7)),w=o.L[i].split(/\s+/);shown.push(w.slice(0,Math.ceil(w.length*k)).join(' '))}});g.font='400 46px '+VKF2;const TL=[];shown.forEach(l=>vmWrap(g,l,W-360).forEach(x=>TL.push(x)));const TV=TL.slice(-6),bw=W-200,bh=230+TV.length*58,bx=W-40-bw;
 const vy=Math.max(top+(VK.inc?200:0),y-bh);g.fillStyle='#2b5278';vkBub(g,bx,vy,bw,bh,40,true);g.fillStyle='#fff';g.beginPath();g.arc(bx+90,vy+95,52,0,7);g.fill();g.fillStyle='#2b5278';const pl=Math.floor(t*2)%2;if(t<D-0.2){g.fillRect(bx+72,vy+70,14,50);g.fillRect(bx+96,vy+70,14,50)}else{g.beginPath();g.moveTo(bx+78,vy+68);g.lineTo(bx+116,vy+95);g.lineTo(bx+78,vy+122);g.fill()}
 const nb=46,pr=Math.min(1,t/D);for(let i=0;i<nb;i++){const h=18+Math.abs(Math.sin(i*1.7)*Math.cos(i*0.6))*56;g.fillStyle=i/nb<pr?'#fff':'rgba(255,255,255,.4)';vkRR(g,bx+170+i*14,vy+95-h/2,8,h,4);g.fill()}
 g.fillStyle='#7db8e8';g.font='400 32px '+VKF2;g.fillText(vkMM(t)+' / '+vkMM(D),bx+170,vy+175);g.fillText(vkClock()+'  ✓✓',bx+bw-170,vy+bh-24);g.fillStyle='#fff';g.font='400 46px '+VKF2;TV.forEach((l,i)=>g.fillText(l,bx+40,vy+240+i*58));
 if(VK&&VK.inc){g.font='400 56px '+VKF2;const L=vmWrap(g,VK.inc,W-360),w=Math.min(W-260,Math.max(...L.map(l=>g.measureText(l).width))+178),h=L.length*68+70,iy=vy-h-24;if(iy>top){g.fillStyle='#182533';vkBub(g,40,iy,w,h,34,false);g.fillStyle='#fff';L.forEach((l,k)=>g.fillText(l,74,iy+64+k*68));g.fillStyle='#6d7f8f';g.font='400 30px '+VKF2;g.fillText(vkClock(),40+w-100,iy+h-22)}}
 g.restore();if(o.hook&&(o.hall||t<3)){g.save();g.globalAlpha=o.hall?1:Math.min(1,(3-t)/0.4);g.translate(0,40);vkHookDraw(g,o.hook,1080);g.restore()}}
// 8 Поиск
function vkSearch(g,t,D,o){const W=1080,H=1920,r=vkRel(),p=P(),im=vkCov();g.save();g.fillStyle='#16161a';g.fillRect(0,0,W,H);const hk=o.hook&&(o.hall||t<3),sy=hk?300+Math.min(3,vmWrap(g,o.hook,840).length)*68+60:260;
 const q=String(VK.q||('песня где '+String((o.L[0]||'').toLowerCase()).slice(0,40))).trim(),k=Math.min(1,Math.max(0,(t-0.3)/2.6)),qq=q.slice(0,Math.ceil(q.length*k));g.fillStyle='#2a2a31';vkRR(g,50,sy,W-100,120,60);g.fill();g.strokeStyle='#9a9aa5';g.lineWidth=6;g.beginPath();g.arc(120,sy+56,22,0,7);g.stroke();g.beginPath();g.moveTo(136,sy+72);g.lineTo(156,sy+92);g.stroke();
 g.textAlign='left';g.fillStyle=qq?'#fff':'#8b8b95';g.font='400 46px '+VKF2;let ql=qq||'Поиск';if(qq&&g.measureText(ql).width>W-300){while(ql.length>1&&g.measureText('…'+ql).width>W-300)ql=ql.slice(1);ql='…'+ql}g.fillText(ql,180,sy+76);if(k<1&&Math.floor(t*2.2)%2===0){g.fillStyle='#4c8dff';g.fillRect(186+g.measureText(ql).width,sy+34,4,56)}
 const t1=3.2;if(t>=t1){const a=Math.min(1,(t-t1)/0.3);g.globalAlpha=a;let y=sy+200;g.fillStyle='#8b8b95';g.font='500 34px '+VKF2;g.fillText('Лучший результат',60,y);y+=40;g.fillStyle='#222228';vkRR(g,50,y,W-100,250,36);g.fill();if(im&&im.width)g.drawImage(im,80,y+30,190,190);else{g.fillStyle='#444';g.fillRect(80,y+30,190,190)}g.fillStyle='#fff';g.font='700 52px '+VKF2;g.fillText(String(r?r.name:'Трек').slice(0,18),300,y+110);g.fillStyle='#a0a0aa';g.font='500 38px '+VKF2;g.fillText('Трек · '+String(p&&p.name||'').slice(0,18),300,y+170);g.fillStyle='#ffd23f';vkRR(g,W-250,y+80,150,90,45);g.fill();g.fillStyle='#111';g.font='700 40px '+VKF2;g.textAlign='center';g.fillText('▶',W-175,y+142);g.textAlign='left';
  y+=320;g.fillStyle='#8b8b95';g.font='500 34px '+VKF2;g.fillText('Текст песни',60,y);y+=80;const cur=vkCur(o,t);g.font='700 62px '+VKF2;o.T.forEach(([a,b],i)=>{if(t<a&&i!==cur)return;const L=vmWrap(g,o.L[i],W-140);g.fillStyle=i===cur?'#fff':'rgba(255,255,255,.35)';L.forEach((l,j)=>{if(y<H-120)g.fillText(l,60,y);y+=76});y+=20});g.globalAlpha=1}
 g.restore();if(hk){g.save();g.globalAlpha=o.hall?1:Math.min(1,(3-t)/0.4);vkHookDraw(g,o.hook,1080);g.restore()}}
// 9 Полароиды
function vkPola(g,t,D,o){const W=1080,H=1920;g.save();const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#3b2f2a');gr.addColorStop(1,'#1d1714');g.fillStyle=gr;g.fillRect(0,0,W,H);g.globalAlpha=0.08;g.fillStyle=g.createPattern(vmNoise(),'repeat');g.fillRect(0,0,W,H);g.globalAlpha=1;
 const ims=(VK.om&&VK.om.type==='img'&&VK.om.ims)||[],cov=vkCov(),hand=(VK.fntOk!==false&&document.fonts&&document.fonts.check('700 40px "Caveat"','Аб'))?'"Caveat",':'';
 const P0=[];o.T.forEach(([a,b],i)=>{if(t>=a)P0.push(i)});P0.slice(-3).forEach((i,k,A)=>{const [a]=o.T[i],e=Math.min(1,(t-a)/0.45),ez=1-Math.pow(1-e,3),rot=((i*37)%13-6)*Math.PI/180,cx=W/2+((i*53)%120-60),cy=H*0.47+(1-ez)*-900,fw=720,fh=860;
  g.save();g.translate(cx,cy);g.rotate(rot*(k===A.length-1?1:1.4));g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=40;g.fillStyle='#f7f4ee';g.fillRect(-fw/2,-fh/2,fw,fh);g.shadowBlur=0;const ph=ims.length?ims[i%ims.length]:cov;
  if(ph&&ph.width){const s=Math.max(640/ph.width,640/ph.height);g.save();g.beginPath();g.rect(-320,-fh/2+40,640,640);g.clip();g.drawImage(ph,-ph.width*s/2,-fh/2+40+320-ph.height*s/2,ph.width*s,ph.height*s);g.restore()}else{g.fillStyle='#2a2a2a';g.fillRect(-320,-fh/2+40,640,640)}
  g.fillStyle='#222';g.font='700 '+(hand?64:50)+'px '+hand+'system-ui,sans-serif';g.textAlign='center';vmWrap(g,o.L[i],620).slice(0,2).forEach((l,j)=>g.fillText(l,0,fh/2-120+j*64));g.restore()});
 g.restore();if(o.hook&&(o.hall||t<3)){g.save();g.globalAlpha=o.hall?1:Math.min(1,(3-t)/0.4);vkHookDraw(g,o.hook,1080);g.restore()}}
// 10 Дневник
function vkDiary(g,t,D,o){const W=1080,H=1920,r=vkRel();g.save();g.fillStyle='#f2ead8';g.fillRect(0,0,W,H);g.globalAlpha=0.12;g.fillStyle=g.createPattern(vmNoise(),'repeat');g.fillRect(0,0,W,H);g.globalAlpha=1;g.strokeStyle='rgba(80,110,170,.25)';g.lineWidth=2;for(let y=380;y<H;y+=78){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}g.strokeStyle='rgba(200,60,60,.45)';g.beginPath();g.moveTo(130,0);g.lineTo(130,H);g.stroke();
 g.fillStyle='#4a3b2a';g.textAlign='left';g.font='italic 400 48px Georgia,serif';g.fillText(new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}),160,180);const title=String(o.hook||(r?r.name:'')||'').trim();let y=290;if(title){g.font='700 58px "Courier New",ui-monospace,monospace';g.fillStyle='#2b2118';vmWrap(g,title,W-220).slice(0,2).forEach(l=>{g.fillText(l,160,y);y+=78});y+=78-((y-380)%78+78)%78}else y=380+78-14;
 g.font='700 50px "Courier New",ui-monospace,monospace';g.fillStyle='#1d1812';const rows=[];o.T.forEach(([a,b],i)=>{if(t<a)return;let tx=o.L[i];const cur=t<b;if(cur){const k=Math.min(1,(t-a)/Math.min(1.1,(b-a)*0.7));tx=tx.slice(0,Math.ceil(tx.length*k))}vmWrap(g,tx||' ',W-230).forEach((l,j,A)=>rows.push([l,cur&&j===A.length-1]))});
 const yy0=Math.max(y,380+78*2)-14,max=Math.floor((H-120-yy0)/78);rows.slice(-max).forEach(([l,c],i)=>{const yy=yy0+i*78;g.fillText(l,160,yy);if(c&&Math.floor(t*2.5)%2===0){g.fillRect(166+g.measureText(l).width,yy-42,24,6)}});g.restore()}
{const _d339=vkDraw2;vkDraw2=function(g,t,D,lv,o){const F={5:vkPlayer,6:vkNotif,7:vkVoice,8:vkSearch,9:vkPola,10:vkDiary}[o.st];if(F){F(g,t,D,o);if(VK&&VK.efx==='cam')vkFinish(g,t,D);return}return _d339.apply(this,arguments)}}
{const _f339=vkFinish;vkFinish=function(g,t,D){if(VK&&VK.efx==='cam'){const W=1080,H=1920;g.save();g.fillStyle='rgba(255,190,120,.06)';g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.06)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1);g.font='600 50px ui-monospace,Menlo,monospace';g.textAlign='left';g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=6;if(Math.floor(t*1.5)%2===0){g.fillStyle='#ff3b30';g.beginPath();g.arc(92,158,20,0,7);g.fill()}g.fillStyle='#fff';g.fillText('REC',126,176);
  g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(W-220,128,120,56);g.fillRect(W-100,144,12,24);g.fillRect(W-210,138,70,36);g.fillStyle='#ffb347';g.textAlign='right';const d=new Date();g.fillText(String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.2006',W-80,H-170);g.fillText(vkClock()+':'+String(Math.floor(t)%60).padStart(2,'0'),W-80,H-110);g.restore();return}return _f339.apply(this,arguments)}}
{const _b339=vkBuild;vkBuild=async function(){try{const im=vkCov();if(im&&!im.complete)await new Promise(r=>{im.onload=r;im.onerror=r;setTimeout(r,3000)})}catch(e){}return _b339.apply(this,arguments)}}
// UI
const VKINC={f:['Ты спишь?','Почему ты не отвечаешь?','Скажи честно — что между нами?','Я видела тебя сегодня','Ты вообще меня любил?','Нам надо поговорить'],m:['Ты спишь?','Почему ты не отвечаешь?','Скажи честно — что между нами?','Я видел тебя сегодня','Ты вообще меня любила?','Нам надо поговорить']};
function vkIncUI(){const p=P(),g=VK.incg||(p&&p.vg==='f'?'m':'f'),to=VK.to||(g==='m'?'Он':'Она'),chip=(on,tx,js)=>`<button class="chip" style="${on?'background:#ffd23f;color:#111;':''}width:auto;padding:6px 12px;margin:0 6px 6px 0;font-size:14px" onclick="${js}">${tx}</button>`;
 return `<div style="margin-top:10px"><b style="font-size:15px">Переписка и голосовое</b><label style="margin-top:6px;display:block">Имя в чате<input value="${esc(to)}" oninput="VK.to=this.value" style="width:100%;margin-top:4px"></label>
 <div class="mut" style="font-size:13px;margin:6px 0 4px">Входящее перед песней — ты отвечаешь песней:</div><div>${chip(g==='f','от неё',"VK.incg='f';if(!VK.to||VK.to==='Он')VK.to='Она';render()")}${chip(g==='m','от него',"VK.incg='m';if(!VK.to||VK.to==='Она')VK.to='Он';render()")}${chip(!VK.inc,'без входящего',"VK.inc='';render()")}</div>
 <div>${VKINC[g].map(x=>chip(VK.inc===x,esc(x),`VK.inc=${esc(JSON.stringify(x))};render()`)).join('')}</div><input placeholder="Своё входящее сообщение" value="${esc(VK.inc&&!VKINC[g].includes(VK.inc)?VK.inc:'')}" oninput="VK.inc=this.value" style="width:100%;margin-top:4px"></div>`}
{const _v339=vkV;vkV=function(){const S=vkSts(),rep=S.find(x=>!VKFULL.has(x));const keep=VK.st;VK.st=rep!=null?rep:(S.includes(4)?4:S[0]);let h;try{h=_v339.apply(this,arguments)}finally{VK.st=keep}
 try{h=h.replace(/<label style="margin-top:6px;display:block">Кому пишешь<input[^>]*><\/label><div class="mut" style="font-size:13px">Хук — подпись сверху, строки — твои сообщения\.<\/div>/,'');
  const re=/<button class="chip[^"]*"[^>]*onclick="VK\.st=\d+;render\(\)">[^<]*<\/button>/g;let first=-1;h=h.replace(re,(m,off)=>{if(first<0){first=off;return '\u0001'}return ''});
  const chips=VKORD.map(k=>{const i=S.indexOf(k),on=i>=0;return `<button class="chip" style="${on?'background:#ffd23f;color:#111;':''}width:auto;padding:8px 14px;margin:0 6px 6px 0" onclick="vkTog(${k})">${on&&S.length>1?(i+1)+'. ':''}${VKST[k]}</button>`}).join('');
  const hint=`<div class="mut" style="font-size:13px;margin:2px 0 6px">Выбери до 3 форматов — соберу по ролику на каждый. Один формат — 3 вариации.</div>`;
  h=h.replace('\u0001',hint+chips);if(S.includes(4)||S.includes(7))h=h.replace('<b style="display:block;margin-top:12px">6. Хук — по желанию</b>',vkIncUI()+'<b style="display:block;margin-top:12px">6. Хук — по желанию</b>').replace('<b style="display:block;margin-top:8px">6. Хук — по желанию</b>',vkIncUI()+'<b style="display:block;margin-top:8px">6. Хук — по желанию</b>');
  if(!S.some(x=>!VKFULL.has(x))){const i7=h.indexOf('<div class="c"><b>7. Фон</b>');if(i7>=0&&!/Не нужен:/.test(h.slice(i7,i7+400))){const j=h.indexOf('<div class="c"><button class="btn"',i7);if(j>i7)h=h.slice(0,i7)+`<div class="c"><b>7. Фон</b><div class="mut" style="font-size:14px;margin-top:6px">Не нужен: выбранные форматы занимают весь экран${S.includes(9)?' (для «Полароидов» берутся свои фото из прошлого выбора или обложка)':''}.</div></div>`+h.slice(j)}}
  h=h.replace(/(onclick="VK\.efx='vhs';render\(\)">VHS<\/button>)/,`$1<button class="chip" style="${VK.efx==='cam'?'background:#ffd23f;color:#111;':''}width:auto;padding:7px 12px;margin:0 6px 6px 0" onclick="VK.efx='cam';render()">Камкордер</button>`);
  h=h.replace(/>🎬 Собрать 3 варианта<\/button>/,`>🎬 Собрать ${S.length>=2?S.length+' '+(S.length===2?'формата':'формата'):'3 варианта'}</button><button class="ghost" ${VK.busy?'disabled':''} onclick="vkRand3()">🎲 3 случайных формата</button>`)}catch(e){}return h}}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
