#!/usr/bin/env python3
"""ТММ v330 — «Видео за минуту» (владелец 13.12):
1) Субтитры «подлагивают»: при появлении шрифт рос 96→100 целыми пикселями (дрожание). Теперь размер постоянный,
   появление — плавно: прозрачность + подъём на 18 px с ease-out (0,22 с), уход — затухание 0,15 с.
2) Хук держится весь ролик (по умолчанию; можно «первые 3 с»), отдельным стилем — белая плашка с тёмным текстом сверху (как подпись TikTok),
   в безопасной зоне.
3) Варианты хуков — нажал и выбрал: по архетипам (1-й и 2-й), до/после выхода, типы по данным Virlo (2 792 музыкальных ролика с текстом:
   смелое утверждение 25%, завязка истории 21,7%, узнаваемая ситуация 21,4% — лучше вопросов 15,4% и шока 12,5%). «↻ Ещё».
   Род: «Пою как: он / она» (p.vg), без «(а)» в опубликованном тексте.
Маркер /*TMM-W330*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W330*/' in s: sys.exit('v330 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
# 1) субтитры стиль 0
rep("const [a,b]=T[cur],p=(t-a)/Math.max(0.01,b-a);g.globalAlpha=Math.min(1,(t-a)/0.18,(b-t)/0.15+0.15);const sc=1+0.04*Math.min(1,(t-a)/0.25);g.font=`800 ${Math.round(96*sc)}px system-ui,-apple-system,sans-serif`;g.fillStyle='#fff';const L=vmWrap(g,o.L[cur],W-170);L.forEach((l,k)=>g.fillText(l,W/2,H*0.52+(k-(L.length-1)/2)*116))",
    "const [a,b]=T[cur],k0=Math.min(1,(t-a)/0.22),ez=1-Math.pow(1-k0,3);g.globalAlpha=Math.max(0,Math.min(ez,(b-t)/0.15));g.font='800 96px system-ui,-apple-system,sans-serif';g.fillStyle='#fff';const L=vmWrap(g,o.L[cur],W-170),dy=18*(1-ez);L.forEach((l,k)=>g.fillText(l,W/2,H*0.52+(k-(L.length-1)/2)*116+dy))")
# 2) хук — весь ролик, плашка
rep("if(o.hook&&t<2.2){g.globalAlpha=Math.min(1,(2.2-t)/0.4,t/0.2+0.3);g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=20;g.font='800 70px system-ui,-apple-system,sans-serif';g.textAlign='center';vmWrap(g,o.hook,W-160).slice(0,3).forEach((l,i)=>g.fillText(l,W/2,300+i*84));g.shadowBlur=0;g.globalAlpha=1}",
    "if(o.hook&&(o.hall||t<3)){g.globalAlpha=o.hall?1:Math.min(1,(3-t)/0.4);vkHookDraw(g,o.hook,W);g.globalAlpha=1}")
rep("st:VK.st,hook:String(VK.hook||'').trim()};","st:VK.st,hook:String(VK.hook||'').trim(),hall:VK.hall!==0};")
# 3) UI хука
rep("""<b style="display:block;margin-top:8px">7. Хук сверху — по желанию</b><input placeholder="Например: «Эту песню я боялся выпускать»" value="${esc(VK.hook)}" oninput="VK.hook=this.value" style="width:100%;margin-top:6px"></div>""",
    """<b style="display:block;margin-top:8px">7. Хук сверху — по желанию</b>${vkHookUI()}</div>""")
rep('\n</script><!--QA309b-->',r"""
/*TMM-W330*/
function vkHookDraw(g,h,W){g.save();g.font='800 54px system-ui,-apple-system,sans-serif';g.textAlign='center';const L=vmWrap(g,h,W-240).slice(0,3),lh=68,pad=26,w=Math.min(W-120,Math.max(...L.map(l=>g.measureText(l).width))+pad*2),hh=L.length*lh+pad*1.4,x=(W-w)/2,y=250;
 g.fillStyle='rgba(255,255,255,.96)';g.beginPath();const r=22;g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+hh,r);g.arcTo(x+w,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fill();
 g.fillStyle='#111';L.forEach((l,i)=>g.fillText(l,W/2,y+pad*0.7+lh*0.78+i*lh));g.restore()}
const VKH={
 claim:['Самая честная песня, что у меня есть','Эту строчку я чуть не вырезал{а}','Не отправляй это бывшим','Эту песню я не хотел{а} никому показывать','Песня, которую я пишу уже год'],
 story:['Написал{а} это в 4 утра после одного разговора','Эту песню я написал{а} вместо сообщения','Эта песня про одного человека. Он ещё не слышал','Всё, что я не сказал{а} вслух — здесь'],
 scen:['Для тех, кто едет домой после тяжёлого разговора','Когда уже всё понял{а}, но всё равно ждёшь','Ночь, наушники и эта строчка','Скинь тому, кто поймёт без слов'],
 lover:['Песня, которую я так и не решил{ась|ся} отправить','Для тех, кто любит слишком сильно','Это слишком личное. Но пусть будет'],
 rebel:['Мне сказали: не выпускай. Поэтому выпускаю','Это не для всех. И не должно быть','Сделал{а} как хотел{а}. Без разрешения'],
 hero:['Год назад я не мог{ла} это спеть','Песня, ради которой я не сдал{ась|ся}'],
 sage:['Дослушай до конца — главное там','Песня, которую понимаешь со второго раза'],
 mage:['Включи в 3 ночи — и поймёшь','В этом треке спрятан один звук. Найдёшь?'],
 seeker:['Для дороги, когда некуда спешить','Написал{а} это между двумя городами'],
 caregiver:['Если тебе сейчас тяжело — это тебе','Песня для того, кто держится из последних сил'],
 innocent:['Включи, когда нужно немного света','Простая песня для хорошего дня'],
 ruler:['Сделал{а} сам{а} — от первой ноты до обложки','Это только начало'],
 creator:['Этот припев я переписывал{а} 14 раз','Собрал{а} этот звук из того, что было под рукой'],
 buddy:['Скинь тому, с кем это было','Песня про нас с тобой. Да, про тебя'],
 jester:['Написал{а} грустную песню. Сам{а} в шоке','Слушать с серьёзным лицом не получится']};
function vkG(x,f){return x.replace(/\{([^}|]*)\|?([^}]*)\}/g,(m,a,b)=>f?a:(b||'')).replace(/\{ла\}/g,f?'ла':'').replace(/мог\{ла\}/,'')}
function vkHooks(){const p=P(),r=vkRel(),f=p&&p.vg==='f',A=(p&&p.pos&&p.pos.arch)||[],rel=r&&vd(r.date)&&r.date<=today(),L=[];
 A.slice(0,2).forEach(a=>(VKH[a]||[]).forEach(x=>L.push(x)));const mix=[];const c=VKH.claim,s=VKH.story,sc=VKH.scen,n=Math.max(c.length,s.length,sc.length);for(let i=0;i<n;i++){[c[i],s[i],sc[i]].forEach(x=>{if(x)mix.push(x)})}
 const ph=r?(rel?'«'+r.name+'» уже на всех площадках':'«'+r.name+'» выходит '+nice(r.date)+'. Сохрани'):'';
 const out=[...new Set([...(L.slice(0,2)),...(ph?[ph]:[]),...L.slice(2),...mix])].map(x=>{let y=x.replace(/\{ась\|ся\}/g,f?'ась':'ся');y=y.replace(/\{а\}/g,f?'а':'').replace(/\{ла\}/g,f?'ла':'');if(/Он ещё не слышал/.test(y)&&f)y=y.replace('Он ещё не слышал','Он ещё не слышал');return y});return out}
function vkHookUI(){const p=P(),H=vkHooks(),k=VK.hk||0,sh=[];for(let i=0;i<6&&i<H.length;i++)sh.push(H[(k+i)%H.length]);const f=p&&p.vg==='f';
 return `<input id="vkhk" placeholder="Свой хук или выбери ниже" value="${esc(VK.hook)}" oninput="VK.hook=this.value" style="width:100%;margin-top:6px">
 <div style="margin:6px 0 2px">${sh.map(x=>`<button class="chip" style="width:auto;padding:7px 12px;margin:0 6px 6px 0;font-size:14px;text-align:left;${VK.hook===x?'background:#ffd23f;color:#111':''}" onclick="VK.hook=${esc(JSON.stringify(x))};render()">${esc(x)}</button>`).join('')}<button class="chip" style="width:auto;padding:7px 12px;margin:0 6px 6px 0;font-size:14px" onclick="VK.hk=((VK.hk||0)+6)%Math.max(1,vkHooks().length);render()">↻ Ещё</button></div>
 <div class="mut" style="font-size:13px;margin:4px 0">Пою как: <button class="chip" style="width:auto;padding:4px 10px;margin:0 4px;${!f?'background:#ffd23f;color:#111':''}" onclick="P().vg='m';save();render()">он</button><button class="chip" style="width:auto;padding:4px 10px;margin:0 4px;${f?'background:#ffd23f;color:#111':''}" onclick="P().vg='f';save();render()">она</button></div>
 <div class="mut" style="font-size:13px">Хук на экране: <button class="chip" style="width:auto;padding:4px 10px;margin:0 4px;${VK.hall!==0?'background:#ffd23f;color:#111':''}" onclick="VK.hall=1;render()">весь ролик</button><button class="chip" style="width:auto;padding:4px 10px;margin:0 4px;${VK.hall===0?'background:#ffd23f;color:#111':''}" onclick="VK.hall=0;render()">первые 3 с</button></div>`}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
