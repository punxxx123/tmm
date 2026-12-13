#!/usr/bin/env python3
"""ТММ v340 (владелец 13.12):
1) «Плеер»: кнопки ⏮ ⏭ и пауза были символами шрифта («колхозно») — теперь чистые векторные значки (треугольники с чертой, пауза — две скруглённые полосы).
2) Сколько форматов выбрано — столько роликов: 1 → «🎬 Собрать», 2 → «Собрать 2 ролика», 3 → «Собрать 3 ролика» (раньше один формат давал 3 вариации).
3) «Полароиды»: свой блок «Фото для полароидов» — до 6 своих фото (VK.pims, отдельно от фона); стоковые — после подключения «Атмосферы».
Маркер /*TMM-W340*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W340*/' in s: sys.exit('v340 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
rep("g.textAlign='center';g.fillStyle='#fff';g.font='400 84px '+VKF2;g.fillText('⏮',W/2-220,by+190);g.fillText('⏭',W/2+220,by+190);g.fillRect(W/2-34,by+120,22,80);g.fillRect(W/2+12,by+120,22,80);g.restore();",
    "vkCtl(g,W/2,by+160);g.restore();")
rep("const ims=(VK.om&&VK.om.type==='img'&&VK.om.ims)||[],cov=vkCov()","const ims=(VK.pims&&VK.pims.length?VK.pims:null)||(VK.om&&VK.om.type==='img'&&VK.om.ims)||[],cov=vkCov()")
rep('\n</script><!--QA309b-->',r"""
/*TMM-W340*/
function vkCtl(g,cx,cy){g.save();g.fillStyle='#fff';const tri=(x,y,s,dir)=>{g.beginPath();g.moveTo(x,y-s);g.lineTo(x+dir*s*1.25,y);g.lineTo(x,y+s);g.closePath();g.fill()};
 // назад: черта + два треугольника влево
 const bx=cx-250;vkRR(g,bx-27,cy-28,9,56,4);g.fill();tri(bx+20,cy,28,-1);tri(bx+52,cy,28,-1);
 // пауза
 vkRR(g,cx-32,cy-44,22,88,8);g.fill();vkRR(g,cx+10,cy-44,22,88,8);g.fill();
 // вперёд
 const fx=cx+250;tri(fx-52,cy,28,1);tri(fx-20,cy,28,1);vkRR(g,fx+18,cy-28,9,56,4);g.fill();g.restore()}
{const _v340=vkVars;vkVars=function(){const S=vkSts();if(S.length===1){const st=S[0];VK.st=st;return [{st,bg:VK.bg||'cover',label:VKST[st]}]}return _v340.apply(this,arguments)}}
async function vkPolaPick(inp){const F=[...(inp.files||[])].filter(f=>/^image\//.test(f.type)).slice(0,6);if(!F.length)return;const ims=[];for(const f of F){const im=new Image();im.src=URL.createObjectURL(f);await new Promise(ok=>{im.onload=ok;im.onerror=ok});if(im.width)ims.push(im)}VK.pims=ims;render()}
{const _v340b=vkV;vkV=function(){let h=_v340b.apply(this,arguments);try{const S=vkSts(),n=S.length;
 h=h.replace(/>🎬 Собрать (3 варианта|\d+ формата)<\/button>/,'>'+(n===1?'🎬 Собрать':'🎬 Собрать '+n+' ролика')+'</button>').replace(/>Собрать 3 варианта без звука<\/button>/,'>'+(n===1?'Собрать без звука':'Собрать '+n+' ролика без звука')+'</button>');
 h=h.replace('Выбери до 3 форматов — соберу по ролику на каждый. Один формат — 3 вариации.','Выбери до 3 форматов — соберу по ролику на каждый.');
 if(S.includes(9)){const blk=`<div style="margin-top:10px"><b style="font-size:15px">Фото для полароидов</b><label style="margin-top:6px;display:block">${VK.pims&&VK.pims.length?'✓ '+VK.pims.length+' фото · заменить':'Выбери до 6 фото'}<input type="file" accept="image/*" multiple onchange="vkPolaPick(this)"></label><div class="mut" style="font-size:13px">${VK.pims&&VK.pims.length?'':'Без своих фото — обложка трека. '}Стоковые кадры по настроению — когда подключим «Атмосферу».</div></div>`;
  const mk='<b style="display:block;margin-top:12px">6. Хук — по желанию</b>',mk2='<b style="display:block;margin-top:8px">6. Хук — по желанию</b>';if(h.includes(mk))h=h.replace(mk,blk+mk);else h=h.replace(mk2,blk+mk2)}
 h=h.replace(' (для «Полароидов» берутся свои фото из прошлого выбора или обложка)','')}catch(e){}return h}}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
