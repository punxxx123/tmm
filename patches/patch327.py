#!/usr/bin/env python3
"""ТММ v327 — «Видео за минуту»: синхронизация (владелец 13.12: строки не совпадают с музыкой и тапами).
Разбор видео владельца: строки в ролике менялись ровно каждые 2,5 с (15 с / 6 строк) — тапы выброшены целиком: отмечено 5 из 6
(шестая строка не звучит в отрезке), код требовал все строки и молча переходил на «равномерно».
Исправление: используем отмеченные строки (неотмеченные в ролик не попадают, на экране сказано об этом); поправка на задержку —
реакция 0,12 с + задержка вывода звука (outputLatency/baseLatency, до 0,4 с). Маркер /*TMM-W327*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W327*/' in s: sys.exit('v327 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
# задержка при старте синхронизации
rep("const P0=vkPlay(e=>{VK.sync=0;render()});if(!P0){VK.sync=0;return}}",
    "const P0=vkPlay(e=>{VK.sync=0;render()});if(!P0){VK.sync=0;return}try{VK.lat=Math.min(0.4,(P0.ac.outputLatency||0)+(P0.ac.baseLatency||0))}catch(e){VK.lat=0}}")
# времена: только отмеченные строки, с поправкой
rep("function vkTimes(L,D){if(VK.times&&VK.times.length===L.length)return VK.times.map((t,i)=>[t,i+1<L.length?VK.times[i+1]:D]);",
    "function vkTimes(L,D){if(VK.times&&VK.times.length){const lat=0.12+(VK.lat||0),T=VK.times.slice(0,L.length).map(t=>Math.max(0,t-lat));return T.map((t,i)=>[t,i+1<T.length?T[i+1]:D])}")
# в сборке — только отмеченные строки
rep("const im=await vkImg(),pal=im?vkPal(im):{acc:'#7a5cff',dark:'#141428'},L=vkSel(),o={",
    "const im=await vkImg(),pal=im?vkPal(im):{acc:'#7a5cff',dark:'#141428'},L0=vkSel(),L=VK.times&&VK.times.length?L0.slice(0,VK.times.length):L0,o={")
rep("synced:!!(VK.times&&VK.times.length===L.length)}","synced:!!(VK.times&&VK.times.length),drop:L0.length-L.length}")
rep("${VK.res.lines&&!VK.res.synced?' · строки равномерно':''}","${VK.res.lines&&!VK.res.synced?' · строки равномерно':''}${VK.res.drop?' · без '+VK.res.drop+' неотмеченн'+(VK.res.drop===1?'ой строки':'ых строк'):''}")
# подпись после синхронизации
rep("${VK.times&&VK.times.length===L.length?'✓ Строки привязаны к звуку':'Нажми «Начать» и касайся большой кнопки в начале каждой строки. Без этого строки идут равномерно.'}",
    "${VK.times&&VK.times.length?(VK.times.length>=L.length?'✓ Все строки привязаны к звуку':'✓ Привязано '+VK.times.length+' из '+L.length+'. Остальные в ролик не попадут — если они звучат в отрезке, нажми «Заново».'):'Нажми «Начать» и касайся большой кнопки в начале каждой строки — когда её начинают петь. Без этого строки идут равномерно.'}")
s=s.replace('\n</script><!--QA309b-->','\n/*TMM-W327*/\n</script><!--QA309b-->',1)
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
