#!/usr/bin/env python3
"""ТММ v334 (владелец 13.12: «при переписке всё равно даёт загрузить свои кадры — поменять местами и сделать логику»):
порядок на экране сборки — 5. Стиль текста, 6. Хук, 7. Фон; для полноэкранных стилей («Заметки», «Переписка») блок фона
свёрнут в строку «не нужен». Маркер /*TMM-W334*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W334*/' in s: sys.exit('v334 уже накатан')
JS=r"""
/*TMM-W334*/
{const _v334=vkV;vkV=function(){let h=_v334.apply(this,arguments);try{const i5=h.indexOf('<div class="c"><b>5. Фон</b>'),i6=h.indexOf('<div class="c"><b>6. Стиль текста</b>'),iB=h.indexOf('<div class="c"><button class="btn"');if(i5<0||i6<i5||iB<i6)return h;
 let bg=h.slice(i5,i6),st=h.slice(i6,iB);st=st.replace('<b>6. Стиль текста</b>','<b>5. Стиль текста</b>').replace('7. Хук сверху — по желанию','6. Хук — по желанию');
 const full=VK.st===2||VK.st===4;bg=full?`<div class="c"><b>7. Фон</b><div class="mut" style="font-size:14px;margin-top:6px">Не нужен: «${VK.st===4?'Переписка':'Заметки'}» занимает весь экран.</div></div>`:bg.replace('<b>5. Фон</b>','<b>7. Фон</b>');
 return h.slice(0,i5)+st+bg+h.slice(iB)}catch(e){return h}}}
"""
a='\n</script><!--QA309b-->'
if s.count(a)!=1: sys.exit('якорь')
s=s.replace(a,'\n'+JS+a);open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
