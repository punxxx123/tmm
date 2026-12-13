#!/usr/bin/env python3
"""ТММ v333 — «Видео за минуту» (владелец 13.12: «заметки выглядят не очень стильно; добавить переписку в Телеграме, будто печатаю»):
- «Заметки» — во весь экран, как приложение «Заметки» iPhone (тёмная тема): «‹ Заметки», дата, крупный заголовок (хук или название трека),
  строки печатаются с жёлтым курсором, крупный шрифт.
- Новый стиль «Переписка»: тёмный мессенджер — шапка (аватар-буква, имя, «в сети»), хук — входящее сообщение,
  строка набирается в поле ввода и «отправляется» пузырём с временем и ✓✓, старые уезжают вверх. Имя «Кому пишешь» (VK.to, по умолчанию «Она»/«Он»).
  Без логотипов и названия мессенджера.
- 3 варианта: для полноэкранных стилей («Заметки», «Переписка») третий вариант — другой стиль, а не другой фон.
Маркер /*TMM-W333*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W333*/' in s: sys.exit('v333 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
rep("const VKST=['Крупно по центру','Построчно снизу','Заметки','Слово за словом']","const VKST=['Крупно по центру','Построчно снизу','Заметки','Слово за словом','Переписка']")
rep("if(o.st>=2){vkDraw(g,t,D,lv,Object.assign({},o2,{L:[],T:[],st:0}));(o.st===2?vkNotes:vkWords)(g,t,D,o)}else vkDraw(g,t,D,lv,o2)}",
    "if(o.st===2){vkNotes2(g,t,D,o);return}if(o.st===4){vkChat(g,t,D,o);return}if(o.st===3){vkDraw(g,t,D,lv,Object.assign({},o2,{L:[],T:[],st:0}));vkWords(g,t,D,o)}else vkDraw(g,t,D,lv,o2)}")
rep("const st2=[3,0,2,1].find(x=>x!==st);V.push({st:st2,bg,label:'Стиль: '+VKST[st2]});",
    "const st2=[3,4,0,2,1].find(x=>x!==st);V.push({st:st2,bg,label:'Стиль: '+VKST[st2]});if(st===2||st===4){const s3=[0,4,2,3,1].find(x=>x!==st&&x!==st2);V.push({st:s3,bg,label:'Стиль: '+VKST[s3]});return V}")
rep('\n</script><!--QA309b-->',r"""
/*TMM-W333*/
const VKF='system-ui,-apple-system,"SF Pro Text",sans-serif';
function vkClock(){const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function vkNotes2(g,t,D,o){const W=1080,H=1920,r=vkRel();g.save();g.fillStyle='#1c1c1e';g.fillRect(0,0,W,H);
 g.fillStyle='#ffd60a';g.font='500 46px '+VKF;g.textAlign='left';g.fillText('‹ Заметки',48,170);g.textAlign='right';g.fillText('Готово',W-48,170);
 g.strokeStyle='#ffd60a';g.lineWidth=5;g.beginPath();g.arc(W-250,156,20,0,7);g.stroke();
 g.textAlign='center';g.fillStyle='#8e8e93';g.font='400 34px '+VKF;const dt=new Date();g.fillText(dt.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})+' в '+vkClock(),W/2,270);
 g.textAlign='left';const title=String(o.hook||(r?r.name:'')||'').trim();let y=380;if(title){g.fillStyle='#fff';g.font='700 72px '+VKF;vmWrap(g,title,W-110).slice(0,3).forEach(l=>{g.fillText(l,52,y);y+=86});y+=30}
 g.font='400 60px '+VKF;const rows=[];o.T.forEach(([a,b],i)=>{if(t<a)return;let tx=o.L[i];const cur=t<b;if(cur){const k=Math.min(1,(t-a)/Math.min(0.9,(b-a)*0.6));tx=tx.slice(0,Math.ceil(tx.length*k))}vmWrap(g,tx||' ',W-110).forEach((l,j,A)=>rows.push([l,cur&&j===A.length-1]));rows.push(['',false])});
 const lh=78,max=Math.floor((H-160-y)/lh),R=rows.slice(-max);g.fillStyle='#fff';R.forEach(([l,c],i)=>{const yy=y+i*lh;g.fillText(l,52,yy);if(c&&Math.floor(t*2.2)%2===0){const ww=g.measureText(l).width;g.fillStyle='#ffd60a';g.fillRect(58+ww,yy-52,5,64);g.fillStyle='#fff'}});
 g.restore()}
function vkBub(g,x,y,w,h,r,out){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,out?8:r);g.arcTo(x,y+h,x,y,out?r:8);g.arcTo(x,y,x+w,y,r);g.closePath();g.fill()}
function vkChat(g,t,D,o){const W=1080,H=1920,p=P(),to=String(VK&&VK.to||(p&&p.vg==='f'?'Он':'Она')).slice(0,24);g.save();
 g.fillStyle='#0e1621';g.fillRect(0,0,W,H);g.globalAlpha=0.05;g.fillStyle='#fff';for(let i=0;i<60;i++){const x=(i*173)%W,y=(i*311)%H;g.beginPath();g.arc(x,y,6+(i%3)*4,0,7);g.fill()}g.globalAlpha=1;
 g.fillStyle='#17212b';g.fillRect(0,0,W,230);g.fillStyle='#6ab3f3';g.font='400 64px '+VKF;g.textAlign='left';g.fillText('‹',40,165);
 g.fillStyle='#e0877b';g.beginPath();g.arc(170,145,56,0,7);g.fill();g.fillStyle='#fff';g.font='600 54px '+VKF;g.textAlign='center';g.fillText(to.slice(0,1).toUpperCase(),170,164);
 g.textAlign='left';g.fillStyle='#fff';g.font='600 48px '+VKF;g.fillText(to,250,132);g.fillStyle='#7f91a4';g.font='400 36px '+VKF;g.fillText('в сети',250,184);
 // поле ввода
 const ib=H-190;g.fillStyle='#17212b';g.fillRect(0,ib,W,190);let cur=-1,typed='';o.T.forEach(([a,b],i)=>{const td=Math.min(0.9,(b-a)*0.6);if(t>=a&&t<a+td){cur=i;typed=o.L[i].slice(0,Math.ceil(o.L[i].length*Math.min(1,(t-a)/td)))}});
 g.font='400 46px '+VKF;g.fillStyle=typed?'#fff':'#6d7f8f';const it=typed?vmWrap(g,typed,W-260).slice(-1)[0]:'Сообщение';g.fillText(it,60,ib+108);if(typed&&Math.floor(t*2.2)%2===0){g.fillStyle='#6ab3f3';g.fillRect(64+g.measureText(it).width,ib+64,4,58)}
 g.fillStyle=typed?'#6ab3f3':'#2b3a4a';g.beginPath();g.arc(W-90,ib+92,52,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(W-112,ib+70);g.lineTo(W-64,ib+92);g.lineTo(W-112,ib+114);g.lineTo(W-104,ib+92);g.closePath();g.fill();
 // сообщения
 const M=[];if(o.hook)M.push({tx:o.hook,out:false,at:-1});o.T.forEach(([a,b],i)=>{const td=Math.min(0.9,(b-a)*0.6);if(t>=a+td)M.push({tx:o.L[i],out:true,at:a+td})});
 g.font='400 56px '+VKF;const pad=34,lh=68,maxW=W-260;const B=M.map(m=>{const L=vmWrap(g,m.tx,maxW-pad*2);const w=Math.min(maxW,Math.max(...L.map(l=>g.measureText(l).width))+pad*2+(m.out?150:110));return Object.assign({},m,{L,w,h:L.length*lh+70})});
 let y=ib-40;for(let i=B.length-1;i>=0;i--){const m=B[i];y-=m.h;if(y<250)break;const pop=m.at>0?Math.min(1,(t-m.at)/0.18):1,x=m.out?W-40-m.w:40;g.globalAlpha=pop;g.fillStyle=m.out?'#2b5278':'#182533';vkBub(g,x,y+(1-pop)*20,m.w,m.h,34,m.out);g.fillStyle='#fff';m.L.forEach((l,k)=>g.fillText(l,x+pad,y+(1-pop)*20+lh+k*lh-4));g.fillStyle=m.out?'#7db8e8':'#6d7f8f';g.font='400 30px '+VKF;g.fillText(vkClock()+(m.out?'  ✓✓':''),x+m.w-(m.out?150:100),y+(1-pop)*20+m.h-22);g.font='400 56px '+VKF;g.globalAlpha=1;y-=22}
 g.restore()}
{const _v333=vkV;vkV=function(){let h=_v333.apply(this,arguments);const on=VK.st===4;
 h=h.replace(/(>Слово за словом<\/button>)/,`$1<button class="chip${on?' on':''}" style="${on?'background:var(--y,#ffd23f);color:#111;':''}width:auto;padding:8px 14px;margin:0 6px 6px 0" onclick="VK.st=4;render()">Переписка</button>`+(on?`<label style="margin-top:6px;display:block">Кому пишешь<input value="${esc(VK.to||(P().vg==='f'?'Он':'Она'))}" oninput="VK.to=this.value" style="width:100%;margin-top:4px"></label><div class="mut" style="font-size:13px">Хук станет входящим сообщением, строки — твоими сообщениями.</div>`:VK.st===2?`<div class="mut" style="font-size:13px;margin-top:4px">Хук станет заголовком заметки.</div>`:''));return h}}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
