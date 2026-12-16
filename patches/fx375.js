/*TMM-W375*/ // «Живой фон»: «Аниме» → «Лоу-фай», в «Тачках» машина на каждом фоне, разделы VHS и «Плёнка» убраны (есть эффекты)
function fxCarRear(g,cx,y,s,br,o){o=o||{};g.save();g.translate(cx,y);g.scale(s,s);const body=o.body||'#0b0b10';
 g.fillStyle=body;vkRR(g,-210,-120,420,220,36);g.fill();g.beginPath();fxPoly(g,[[-145,-120],[-105,-215],[105,-215],[145,-120]]);g.fill();
 g.fillStyle=o.glass||'#1a1d28';g.beginPath();fxPoly(g,[[-125,-125],[-92,-200],[92,-200],[125,-125]]);g.fill();
 g.strokeStyle=o.rim||'rgba(160,170,200,.35)';g.lineWidth=2/s*Math.max(1,s);g.beginPath();g.moveTo(-208,-110);g.lineTo(-145,-120);g.lineTo(-105,-215);g.lineTo(105,-215);g.lineTo(145,-120);g.lineTo(208,-110);g.stroke();
 g.fillStyle='#050507';g.fillRect(-190,95,70,50);g.fillRect(120,95,70,50);g.fillStyle='#d8d4bc';g.fillRect(-40,20,80,26);
 g.save();g.globalCompositeOperation='lighter';g.fillStyle=fxA('#ff2020',0.5);g.fillRect(-120,-25,240,6);[[-170,-20],[170,-20]].forEach(([x,yy])=>{g.globalAlpha=Math.min(1,br);g.drawImage(fxDot('#ff1a1a',120),x-120,yy-120,240,240);g.fillStyle='#ff4a4a';g.fillRect(x-50,yy-14,100,28)});g.restore();g.restore()}
function fxCarFront(g,cx,y,s,hl){g.save();g.translate(cx,y);g.scale(s,s);
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=0.09*hl;g.fillStyle='#e8f0ff';g.beginPath();g.moveTo(-200,0);g.lineTo(-420,700);g.lineTo(420,700);g.lineTo(200,0);g.fill();g.restore();
 g.fillStyle='#08090e';vkRR(g,-220,-110,440,200,40);g.fill();g.beginPath();fxPoly(g,[[-150,-110],[-112,-212],[112,-212],[150,-110]]);g.fill();
 g.fillStyle='#141824';g.beginPath();fxPoly(g,[[-132,-116],[-100,-200],[100,-200],[132,-116]]);g.fill();g.fillStyle='rgba(200,210,255,.08)';g.beginPath();fxPoly(g,[[-60,-200],[-20,-200],[-80,-116],[-120,-116]]);g.fill();
 g.fillStyle='#030305';g.fillRect(-90,-6,180,52);g.strokeStyle='rgba(150,160,190,.3)';g.lineWidth=2;for(let k=0;k<4;k++){g.beginPath();g.moveTo(-86,4+k*12);g.lineTo(86,4+k*12);g.stroke()}
 g.fillStyle='#050507';g.fillRect(-200,85,64,46);g.fillRect(136,85,64,46);
 g.save();g.globalCompositeOperation='lighter';[-1,1].forEach(d=>{g.globalAlpha=Math.min(1,hl);g.drawImage(fxDot('#f4f8ff',150),d*150-150,-30-150,300,300);g.fillStyle='#ffffff';vkRR(g,d*150-48,-44,96,28,10);g.fill()});g.restore();g.restore()}
function fxCarSideCv(body,glass){const car=fxc(FXW,400),c=car.getContext('2d');const pts=[[40,300],[60,240],[150,215],[250,150],[420,140],[540,200],[650,220],[690,260],[690,300]];c.fillStyle=body||'#06060a';c.beginPath();fxPoly(c,pts);c.fill();c.fillStyle=glass||'#10131c';c.beginPath();fxPoly(c,[[270,165],[410,155],[500,205],[230,210]]);c.fill();c.strokeStyle='rgba(170,180,210,.35)';c.lineWidth=3;c.beginPath();pts.slice(1,8).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.fillStyle='#ff2a2a';c.fillRect(44,236,14,18);c.fillStyle='#fff4d8';c.fillRect(676,240,12,14);[[180,300],[560,300]].forEach(([x,y])=>{c.fillStyle='#030305';c.beginPath();c.arc(x,y,58,0,7);c.fill();c.strokeStyle='#2a2c38';c.lineWidth=6;c.beginPath();c.arc(x,y,40,0,7);c.stroke()});return {car,pts}}
try{(function(){
 const K=k=>FXCAT.find(x=>x[0]===k),L=K('cars')[2],orig=n=>{const p=L.find(p=>p[0]===n);return p&&p[1]};
 // 1. «Аниме» → «Лоу-фай» (ключ anime остаётся — сохранённый выбор не ломается)
 K('anime')[1]='Лоу-фай';
 // 2. VHS и «Плёнка» как разделы фона убраны
 for(const k of ['vhs','film']){const i=FXCAT.findIndex(x=>x[0]===k);if(i>=0)FXCAT.splice(i,1)}
 // порядок разделов
 const ord=['anime','city','cars','neon','club','rain','snow'];FXCAT.sort((a,b)=>ord.indexOf(a[0])-ord.indexOf(b[0]));
 // 3. «Тачки»: на каждом фоне машина
 const oTun=orig('Тоннель'),oStop=orig('Стоп-сигналы'),oSw=orig('Спорткар на закате'),oPark=orig('Парковка под фонарём'),oSil=orig('Силуэт с подсветкой');
 const road=()=>FXS.road({sky:['#060814','#141a3a','#2a2a50'],city:'#0a0a16',stars:1,trails:[[-1,'#ff2a2a',-1],[1,'#fff0c0',1]]});
 const lift=(fn,d)=>ctx=>{const o=fn(ctx),cv=fxc(FXW,FXH),c=cv.getContext('2d');return {pal:o.pal,draw:(g,t,lv)=>{o.draw(c,t,lv);g.drawImage(cv,0,d,FXW,FXH-d,0,0,FXW,FXH-d);g.drawImage(cv,0,FXH-4,FXW,4,0,FXH-d,FXW,d)}}};
 const N=[];
 N.push(['Трасса',ctx=>{const sc=road();return {pal:{acc:'#ff3c3c',dark:'#07070b'},draw:(g,t,lv)=>{sc(g,t,lv);const br=0.8+0.6*(lv==null?0.4:lv),sx=Math.sin(t*0.6)*18;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=0.35*br;[-1,1].forEach(d=>{g.save();g.translate(360+sx+d*128,1030);g.scale(0.5,3);g.drawImage(fxDot('#ff1a1a',60),-60,-60,120,120);g.restore()});g.restore();fxCarRear(g,360+sx,920+Math.sin(t*1.4)*3,0.72,br);fxVig(g,0.45)}}}]);
 N.push(['Стоп-сигналы',oStop]);
 N.push(['Встречные фары',ctx=>{const sc=FXS.road({sky:['#04050a','#0a0c18','#141828'],stars:1});return {pal:{acc:'#ffffff',dark:'#05060c'},draw:(g,t,lv)=>{sc(g,t,lv);const per=4,p=(t%per)/per,s=0.14+1.25*Math.pow(p,2.2),y=640+560*Math.pow(p,2.2),hl=0.6+0.5*(lv==null?0.4:lv);fxCarFront(g,360,y,s,hl);g.save();g.globalAlpha=Math.max(0,(p-0.82)/0.18)*0.55;g.fillStyle='#eef4ff';g.fillRect(0,0,FXW,FXH);g.restore();fxVig(g,0.45)}}}]);
 N.push(['Тоннель',ctx=>{const o=oTun(ctx);return {pal:o.pal,draw:(g,t,lv)=>{o.draw(g,t,lv);fxCarRear(g,360+Math.sin(t*0.8)*10,960+Math.sin(t*1.6)*2,0.62,0.8+0.6*(lv==null?0.4:lv),{rim:'rgba(255,200,140,.45)'});fxVig(g,0.4)}}}]);
 N.push(['Гараж',ctx=>{const {car}=fxCarSideCv(),bg=fxc(FXW,FXH),b=bg.getContext('2d');b.fillStyle='#0c0c10';b.fillRect(0,0,FXW,FXH);b.fillStyle='#131318';b.fillRect(0,0,FXW,760);for(let i=0;i<8;i++){b.fillStyle=i%2?'#101015':'#15151b';b.fillRect(i*90,260,88,500)}const fl=b.createLinearGradient(0,760,0,FXH);fl.addColorStop(0,'#1a1a22');fl.addColorStop(1,'#060608');b.fillStyle=fl;b.fillRect(0,760,FXW,FXH-760);
   return {pal:{acc:'#e8f0ff',dark:'#0c0c10'},draw:(g,t,lv)=>{g.drawImage(bg,0,0);const L=lv==null?0.4:lv;[[150,'#eaf2ff'],[360,'#eaf2ff'],[570,'#eaf2ff']].forEach(([x,c],k)=>{const f=fxFlick(t,k+5,1)*(0.8+0.4*L);fxNeon(g,q=>{q.beginPath();q.moveTo(x-110,120);q.lineTo(x+110,120)},c,f,6);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=0.22*f;const gr=g.createLinearGradient(0,120,0,900);gr.addColorStop(0,'rgba(230,240,255,.6)');gr.addColorStop(1,'rgba(230,240,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x-110,124);g.lineTo(x-230,900);g.lineTo(x+230,900);g.lineTo(x+110,124);g.fill();g.restore()});
    g.drawImage(car,0,580);g.save();g.globalAlpha=0.28;g.translate(0,1782);g.scale(1,-1);g.drawImage(car,0,580);g.restore();
    g.save();g.globalCompositeOperation='lighter';const sw=((t*0.35)%1.4)-0.2;g.beginPath();g.moveTo(60,820);[[150,795],[250,730],[420,720],[540,780],[650,800],[690,840],[690,880],[40,880]].forEach(p=>g.lineTo(p[0],p[1]));g.clip();const hg=g.createLinearGradient(sw*FXW-120,0,sw*FXW+120,0);hg.addColorStop(0,'rgba(255,255,255,0)');hg.addColorStop(0.5,'rgba(220,230,255,.35)');hg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hg;g.fillRect(0,700,FXW,200);g.restore();fxVig(g,0.5)}}}]);
 N.push(['Заправка ночью',ctx=>{const {car}=fxCarSideCv('#20232e','#2c3446'),bg=fxc(FXW,FXH),b=bg.getContext('2d');fxSky(b,['#03040a','#0a0e1e','#131a30'],0,900);fxStars(b,60,11,600);fxCity(b,12,900,{lay:[{h0:30,h1:140,col:'#07080f',win:1,ws:10,wz:3}],wc:['#ffcf7a']});b.fillStyle='#0b0c11';b.fillRect(0,900,FXW,FXH);
   b.fillStyle='#d9dde6';b.fillRect(-20,300,FXW+40,70);b.fillStyle='#c0303a';b.fillRect(-20,370,FXW+40,16);b.fillStyle='#1c1e26';b.fillRect(-20,386,FXW+40,22);b.fillStyle='#14151c';b.fillRect(80,408,34,560);b.fillRect(606,408,34,560);
   const pump=(x)=>{b.fillStyle='#1a1c24';b.fillRect(x,700,90,240);b.fillStyle='#2a2e3a';b.fillRect(x+12,720,66,50);b.fillStyle='#7ad0ff';b.fillRect(x+18,728,54,16);b.fillStyle='#0f1016';b.fillRect(x+30,940,30,18)};pump(160);pump(470);
   return {pal:{acc:'#7ad0ff',dark:'#0b0c11'},draw:(g,t,lv)=>{g.drawImage(bg,0,0);g.save();g.globalCompositeOperation='lighter';const f=fxFlick(t,9,1);for(let x=60;x<FXW;x+=120){g.globalAlpha=0.9*f;g.fillStyle='#ffffff';g.fillRect(x,404,60,6);g.globalAlpha=0.12*f;const gr=g.createLinearGradient(0,410,0,1100);gr.addColorStop(0,'rgba(235,245,255,.8)');gr.addColorStop(1,'rgba(235,245,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,410);g.lineTo(x-90,1100);g.lineTo(x+150,1100);g.lineTo(x+60,410);g.fill()}
    for(let i=0;i<3;i++){const P=FXW+600,x=((fxh(i,4)*P+(i%2?1:-1)*260*t)%P+P)%P-300,c=i%2?'#fff4d8':'#ff3a3a';g.globalAlpha=0.6;g.save();g.translate(x,892);g.scale(5,0.5);g.drawImage(fxDot(c,30),-30,-30,60,60);g.restore()}g.restore();
    g.drawImage(car,10,600);g.save();g.globalAlpha=0.2;g.translate(0,1790);g.scale(1,-1);g.drawImage(car,10,600);g.restore();fxFog(g,t,'#9ab0d0',980,0.06);fxVig(g,0.5)}}}]);
 N.push(['Дрифт в дыму',ctx=>{const bg=fxc(FXW,FXH),b=bg.getContext('2d');fxSky(b,['#05050a','#0d0c16','#1a1622'],0,820);b.fillStyle='#09090c';b.fillRect(0,760,FXW,FXH);
   return {pal:{acc:'#ff3c3c',dark:'#09090c'},draw:(g,t,lv)=>{g.drawImage(bg,0,0);g.save();g.globalCompositeOperation='lighter';[[120,'#ffcf9a'],[600,'#ffcf9a']].forEach(([x,c])=>{g.globalAlpha=0.5;g.drawImage(fxDot(c,90),x-90,180-90,180,180);g.globalAlpha=0.08;g.fillStyle=c;g.beginPath();g.moveTo(x-10,190);g.lineTo(x-260,900);g.lineTo(x+260,900);g.lineTo(x+10,190);g.fill()});g.restore();
    const sw=Math.sin(t*0.9),cx=360+sw*80,ang=-0.1*sw,br=0.9+0.6*(lv==null?0.4:lv);
    const puff=(x0,y0,k,side)=>{for(let i=0;i<14;i++){const life=((t*0.55+fxh(i,k))%1),x=x0+side*life*(200+fxh(i,k+3)*160)+(fxh(i,k+5)-0.5)*80,y=y0-life*(260+fxh(i,k+7)*220),r=50+life*260;g.globalAlpha=0.32*(1-life);g.drawImage(fxDot(i%3?'#8a8a96':'#b0b0bc',140),x-r,y-r,r*2,r*2)}};
    g.save();puff(cx-150,1000,1,-1);puff(cx+150,1000,2,1);g.restore();
    g.save();g.translate(cx,930);g.rotate(ang);fxCarRear(g,0,0,0.9,br);g.restore();
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=0.25*br;g.drawImage(fxDot('#ff2a2a',260),cx-260,910-260,520,520);g.restore();
    g.save();puff(cx-150,1030,4,-1.4);g.restore();fxVig(g,0.5)}}}]);
 N.push(['Спорткар на закате',lift(oSw,80)]);N.push(['Парковка под фонарём',lift(oPark,150)]);N.push(['Силуэт с подсветкой',oSil]);
 if(N.every(p=>typeof p[1]==='function')){L.length=0;N.forEach(p=>L.push(p))}
})()}catch(e){}
// сохранённые фоны из убранных разделов → обложка (или «Ночной город») + тот же эффект
function fxMig375(){try{if(VK&&VK.bg==='fx'&&/^(vhs|film):/.test(String(VK.fx||''))){const e=String(VK.fx).split(':')[0];if(tmFxCov())VK.bg='cover';else VK.fx='city:3';if(!VK.efx||VK.efx==='no')VK.efx=e;try{vkSaveCfg()}catch(x){}}if(VK&&VK.fxc&&!FXCAT.find(x=>x[0]===VK.fxc))VK.fxc=null}catch(e){}}
{const _o375=vkOpen;vkOpen=function(){const r=_o375.apply(this,arguments);fxMig375();return r}}
