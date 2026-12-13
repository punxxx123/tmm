#!/usr/bin/env python3
"""ТММ v336 (владелец 13.12: «в переписке хук — будто сообщение от неё, нелогично, лучше отдельно»): в «Переписке» хук больше не
входящее сообщение — белая плашка-подпись под шапкой чата (как в остальных стилях), весь ролик или первые 3 с; сообщения
поднимаются только до плашки. Подсказка на экране обновлена. Маркер /*TMM-W336*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W336*/' in s: sys.exit('v336 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
rep("const M=[];if(o.hook)M.push({tx:o.hook,out:false,at:-1});","const M=[],hk=o.hook&&(o.hall||t<3);let top=250;if(hk){g.save();g.font='800 54px system-ui,-apple-system,sans-serif';const n=Math.min(3,vmWrap(g,o.hook,1080-240).length);g.restore();top=290+n*68+60}")
rep("let y=ib-40;for(let i=B.length-1;i>=0;i--){const m=B[i];y-=m.h;if(y<250)break;","let y=ib-40;for(let i=B.length-1;i>=0;i--){const m=B[i];y-=m.h;if(y<top)break;")
rep("g.font='400 56px '+VKF;g.globalAlpha=1;y-=22}\n g.restore()}","g.font='400 56px '+VKF;g.globalAlpha=1;y-=22}\n g.restore();if(hk){g.save();g.globalAlpha=o.hall?1:Math.min(1,(3-t)/0.4);g.translate(0,40);vkHookDraw(g,o.hook,1080);g.restore()}}")
rep("Хук станет входящим сообщением, строки — твоими сообщениями.","Хук — подпись сверху, строки — твои сообщения.")
s=s.replace('\n</script><!--QA309b-->','\n/*TMM-W336*/\n</script><!--QA309b-->',1)
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
