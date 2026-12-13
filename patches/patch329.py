#!/usr/bin/env python3
"""ТММ v329 — «Видео за минуту» (владелец 13.12):
1) Блок «4. Синхронизация» не появлялся после ввода строк вручную (textarea без перерисовки) — теперь блок в #vksync и обновляется при вводе.
2) Ролик «тормозит»: метки времени ровные (450 кадров по 1/30), но фон дёргался — зум обложки зависел от громкости кадра (0.03*lv),
   яркость пульса прыгала (сырая громкость кадра), зерно полностью менялось каждый кадр. Теперь: плавная огибающая громкости
   (быстрый подъём, медленный спад), зум без громкости, зерно раз в 2 кадра и слабее, сглаживание изображения high, битрейт 10 Мбит/с.
Маркер /*TMM-W329*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W329*/' in s: sys.exit('v329 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
seg='${L.length?`<div style="margin-top:8px"><b>4. Синхронизация</b><div class="mut" style="font-size:13px;margin:4px 0 8px">${VK.times&&VK.times.length?(VK.times.length>=L.length?\'✓ Все строки привязаны к звуку\':\'✓ Привязано \'+VK.times.length+\' из \'+L.length+\'. Остальные в ролик не попадут — если они звучат в отрезке, нажми «Заново».\'):\'Нажми «Начать» и касайся большой кнопки в начале каждой строки — когда её начинают петь. Без этого строки идут равномерно.\'}</div>${VK.sync?`<button id="vktap" class="btn" style="min-height:190px;text-align:left;padding:16px 18px;display:block;width:100%" onclick="vkTap()">${vkTapH(L,VK.times.length)}</button>`:`<button class="ghost" onclick="vkSyncStart()">${VK.times&&VK.times.length?\'↻ Заново\':\'▶ Начать синхронизацию\'}</button>`}</div>`:\'\'}'
rep(seg,'<div id="vksync">${vkSyncH()}</div>')
body=seg[2:-1]  # без ${ … }
rep('oninput="VK.own=this.value;VK.times=null">','oninput="VK.own=this.value;VK.times=null;const e=document.getElementById(\'vksync\');if(e)e.innerHTML=vkSyncH()">')
# фон
rep("const im=o.im,z=1.12+0.12*(t/D)+0.03*lv,","g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const im=o.im,z=1.12+0.12*(t/D),")
rep("rg.addColorStop(0,`rgba(255,255,255,${0.06+0.22*lv})`)","rg.addColorStop(0,`rgba(255,255,255,${0.05+0.16*lv})`)")
rep("g.globalAlpha=0.06;g.fillStyle=g.createPattern(vmNoise(),'repeat');g.translate((Math.random()*256)|0,(Math.random()*256)|0);g.fillRect(-256,-256,W+512,H+512);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;\n if(o.hook",
    "{const fz=Math.floor(t*15);g.globalAlpha=0.04;g.fillStyle=g.createPattern(vmNoise(),'repeat');g.translate((fz*97)%256,(fz*53)%256);g.fillRect(-256,-256,W+512,H+512);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1}\n if(o.hook")
# огибающая громкости
rep("lvA[f]=Math.min(1,Math.sqrt(s/Math.max(1,(b-a)/8))*3)}\n  const im=await vkImg()",
    "lvA[f]=Math.min(1,Math.sqrt(s/Math.max(1,(b-a)/8))*3)}{let e=0;for(let f=0;f<N;f++){const x=lvA[f];e=x>e?e+(x-e)*0.35:e+(x-e)*0.06;lvA[f]=e}}\n  const im=await vkImg()")
rep("ve.configure({codec:'avc1.640028',width:1080,height:1920,bitrate:8e6,framerate:FPS,avc:{format:'avc'}});const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const g=cv.getContext('2d');\n  for(let f=0;f<N;f++){if(verr)throw verr;vkDraw(",
    "ve.configure({codec:'avc1.640028',width:1080,height:1920,bitrate:1e7,framerate:FPS,avc:{format:'avc'}});const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const g=cv.getContext('2d');\n  for(let f=0;f<N;f++){if(verr)throw verr;vkDraw(")
rep('\n</script><!--QA309b-->','\n/*TMM-W329*/\nfunction vkSyncH(){const L=vkSel();return ('+body+')}\n</script><!--QA309b-->')
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
