import sys
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
# 1. текст на дропе — по желанию, без текста по умолчанию
rep("""Текст на дропе<input id="vkedt" maxlength="80" value="${esc(VK.edt==null?'Звук свободен для эдитов — лучшие отмечу':VK.edt)}" oninput""","""Свой текст на дропе (по желанию)<input id="vkedt" maxlength="80" placeholder="например: звук свободен для эдитов" value="${esc(VK.edt||'')}" oninput""")
rep("Пусто — без текста. Дроп нахожу сам по звуку.","Покажу крупно на дропе на 1,5 секунды. Дроп нахожу сам по звуку.")
# 2. субтитры в бит: карточка текста остаётся (4.), кадры — 3., фон — 5.
rep("const c3=vkCard(h,'<b>3. ');if(c3)h=h.slice(0,c3[0])+(m==='sms'?vkSmsCard():vkEcCard())+h.slice(c3[1]);","const c3=vkCard(h,'<b>3. ');if(c3){if(m==='sms')h=h.slice(0,c3[0])+vkSmsCard()+h.slice(c3[1]);else{const c=h.slice(c3[0],c3[1]).replace('<b>3. Текст на экране</b>','<b>4. Субтитры в бит</b><p class=\"mut\" style=\"font-size:13px;margin:4px 0 0\">По желанию: строки песни по центру, слова вылетают в такт. Отметь строки тапами — или оставь как есть, распределю сам. Пусто — эдит без текста.</p>');h=h.slice(0,c3[0])+vkEcCard()+c+h.slice(c3[1])}}const c6=m==='edit'?vkCard(h,'<b>6. '):null;if(c6)h=h.slice(0,c6[0])+h.slice(c6[1]);")
rep("else h=h.replace('<b>7. Фон</b>','<b>4. Фон</b><p class=\"mut\" style=\"font-size:13px;margin:4px 0 0\">Нужен, только если не загрузил кадры.</p>')","else h=h.replace('<b>7. Фон</b>','<b>5. Фон</b><p class=\"mut\" style=\"font-size:13px;margin:4px 0 0\">Нужен, только если не загрузил кадры.</p>')")
# 3. рисование: текст на дропе 1,5 с, в остальное время — субтитры в бит
rep("const txt=String(VK.edt==null?'Звук свободен для эдитов — лучшие отмечу':VK.edt).trim();if(txt&&E.drop!=null&&t>=E.drop){","const txt=String(VK.edt||'').trim(),dropOn=!!txt&&E.drop!=null&&t>=E.drop&&t<E.drop+1.6;if(!dropOn)vkEdSubs(g,t,o,E);if(dropOn){")
rep("VKVER='370'","VKVER='371'")
js=r"""
/*TMM-W371 эдит: субтитры в бит — слова вылетают в такт, новое слово жёлтым*/
function vkEdSubs(g,t,o,E){try{let L=o.L||[],T=o.T||[];if(!L.length||!T.length)return;if(typeof vkSel==='function'&&!vkSel().length)return;let i=-1;for(let k=0;k<T.length&&k<L.length;k++)if(t>=T[k][0])i=k;if(i<0)return;const a=T[i][0],b=Math.max(a+0.4,T[i][1]),W=1080,words=String(L[i]).trim().split(/\s+/).filter(Boolean);if(!words.length)return;
 const span=Math.max(0.3,(b-a)*0.75),beats=(E.C||[]).filter(x=>x>=a-0.05&&x<=a+span+0.1),tw=words.map((w,k)=>{const e=a+k*span/words.length;let best=e,bd=0.16;beats.forEach(x=>{const d=Math.abs(x-e);if(d<bd){bd=d;best=x}});return best});for(let k=1;k<tw.length;k++)if(tw[k]<tw[k-1]+0.06)tw[k]=tw[k-1]+0.06;
 const shown=tw.filter(x=>t>=x).length;if(!shown)return;const fade=t>b-0.12?Math.max(0,(b-t)/0.12):1;g.save();g.font=vkFam('900 88px '+VKF);g.textAlign='left';const UP=words.map(w=>w.toUpperCase()),sp=g.measureText(' ').width*2.2,rows=[[]];let rw=0;UP.forEach((w,k)=>{const ww=g.measureText(w).width;if(rows[rows.length-1].length&&rw+sp+ww>900){rows.push([]);rw=0}rows[rows.length-1].push(k);rw+=(rw?sp:0)+ww});
 const lh=104,y0=960-(rows.length-1)*lh/2+30;let ci=-1;for(let k=0;k<tw.length;k++){if(k<shown)ci=k;let nb=(E.C||[]).find(x=>x>t-0.12&&x<=t);}const bump=(E.C||[]).some(x=>t>=x&&t-x<0.1)?1.03:1;
 rows.forEach((r,ri)=>{const wsz=r.map(k=>g.measureText(UP[k]).width),tot=wsz.reduce((s2,x)=>s2+x,0)+sp*(r.length-1);let x=W/2-tot/2;r.forEach((k,j)=>{if(k<shown){const age=t-tw[k],sc=(1+0.08*Math.exp(-age*16))*bump,cx=x+wsz[j]/2,cy=y0+ri*lh+46*Math.exp(-age*18);g.save();g.globalAlpha=fade*Math.min(1,age/0.05+0.3);g.translate(cx,cy);g.scale(sc,sc);g.fillStyle=k===ci?'#ffd23f':'#ffffff';vkTxt(g,UP[k],-wsz[j]/2,0);g.restore()}x+=wsz[j]+sp})});g.restore()}catch(e){}}
"""
rep("\n</script><!--QA309b-->",js+"</script><!--QA309b-->")
open(sys.argv[2],'w',encoding='utf8').write(s)
