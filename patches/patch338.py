#!/usr/bin/env python3
"""ТММ v338 (владелец 13.12: «в заметках цвет фона хука не нужен — ничего не происходит»): в стиле «Заметки» хук — заголовок заметки,
поэтому выбор цвета плашки и «весь ролик / первые 3 с» скрыты; подсказка остаётся. Маркер /*TMM-W338*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W338*/' in s: sys.exit('v338 уже накатан')
JS=r"""
/*TMM-W338*/
{const _v338=vkV;vkV=function(){let h=_v338.apply(this,arguments);try{if(VK.st===2){const a=h.indexOf('<div class="mut" style="font-size:13px;margin:4px 0">Плашка хука:</div>');if(a>=0){const b=h.indexOf('первые 3 с</button></div>',a);if(b>a)h=h.slice(0,a)+h.slice(b+'первые 3 с</button></div>'.length)}}}catch(e){}return h}}
"""
a='\n</script><!--QA309b-->'
if s.count(a)!=1: sys.exit('якорь')
s=s.replace(a,'\n'+JS+a);open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
