#!/usr/bin/env python3
"""ТММ v328 — «Видео за минуту»: экран синхронизации как караоке (владелец 13.12: «я хочу строку просто видеть»).
Было: на кнопке «Тап: «следующая строка»» — после тапа сразу следующая, текущую не видно.
Стало: крупно «Сейчас звучит» (последняя отмеченная), ниже жёлтым «Тапни, когда начнётся» (следующая); вся зона — кнопка.
Маркер /*TMM-W328*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W328*/' in s: sys.exit('v328 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
rep("""<button id="vktap" class="btn" style="min-height:120px;font-size:20px" onclick="vkTap()">Тап: «${esc(L[VK.times.length]||'').slice(0,40)}»</button>""",
    """<button id="vktap" class="btn" style="min-height:190px;text-align:left;padding:16px 18px;display:block;width:100%" onclick="vkTap()">${vkTapH(L,VK.times.length)}</button>""")
rep("""const e=document.getElementById('vktap');if(e)e.textContent=VK.times.length<L.length?'Тап: «'+L[VK.times.length].slice(0,40)+'»':'Все строки отмечены ✓'}""",
    """const e=document.getElementById('vktap');if(e)e.innerHTML=vkTapH(L,VK.times.length)}""")
rep('\n</script><!--QA309b-->',r"""
/*TMM-W328*/
function vkTapH(L,n){const cur=n>0?L[n-1]:'',nx=L[n];return `<span style="display:block;font-size:12px;font-weight:700;opacity:.6;text-transform:uppercase;letter-spacing:.04em">Сейчас звучит</span><span style="display:block;font-size:24px;font-weight:800;line-height:1.25;margin:4px 0 14px;min-height:30px">${cur?esc(cur):'…'}</span>`+(nx?`<span style="display:block;font-size:12px;font-weight:700;opacity:.6;text-transform:uppercase;letter-spacing:.04em">Тапни, когда начнётся</span><span style="display:block;font-size:17px;font-weight:700;margin-top:4px;color:#5a3d00">${esc(nx)}</span>`:`<span style="display:block;font-size:16px;font-weight:700">Все строки отмечены ✓</span>`)}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
