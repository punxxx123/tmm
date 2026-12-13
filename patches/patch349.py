import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
# Заметки — снова во весь экран, но основное в зонах
rep("{4:vkChatTT,5:vkPlayerTT","{2:vkNotes2,4:vkChatTT,5:vkPlayerTT")
rep("g.fillText('‹ Заметки',48,170);g.textAlign='right';g.fillText('Готово',W-48,170);","g.fillText('‹ Заметки',48,250);g.textAlign='right';g.fillText('Готово',W-48,250);")
rep("g.arc(W-250,156,20,0,7)","g.arc(W-250,236,20,0,7)")
rep("W/2,270);","W/2,340);")
rep("let y=380;if(title){","let y=450;if(title){")
rep("vmWrap(g,title,W-110)","vmWrap(g,title,800)")
rep("vmWrap(g,tx||' ',W-110)","vmWrap(g,tx||' ',800)")
rep("max=Math.floor((H-160-y)/lh)","max=Math.max(1,Math.floor((1570-y)/lh)+1)")
# Поиск: результаты раньше, текущая строка держится до следующей, длинный текст прокручивается
rep("k=Math.min(1,Math.max(0,(t-0.3)/2.6)),qq=q.slice(0,Math.ceil(q.length*k)),sy=hb+40;","k=Math.min(1,Math.max(0,(t-0.2)/1.5)),qq=q.slice(0,Math.ceil(q.length*k)),sy=hb+40;")
rep("const t1=3.2;let y=hb+250;","const t1=1.9;let y=hb+250;")
rep("[q,q+' текст',q+' слушать'].forEach((s1,i)=>{g.fillStyle='#8e8e93';g.beginPath();g.arc(70,y+i*100-14,14,0,7);g.lineWidth=4;g.strokeStyle='#8e8e93';g.stroke();g.fillStyle='#000';let x=s1;while(x.length>1&&g.measureText(x).width>720)x=x.slice(0,-1);",
    "['',' текст',' слушать'].forEach((sf,i)=>{g.fillStyle='#8e8e93';g.beginPath();g.arc(70,y+i*100-14,14,0,7);g.lineWidth=4;g.strokeStyle='#8e8e93';g.stroke();g.fillStyle='#000';let b0=qq;while(b0.length>1&&g.measureText('…'+b0+sf).width>720)b0=b0.slice(1);let x=(b0!==qq?'…':'')+b0+sf;")
rep("const cur=vkCur(o,t);g.font='600 50px '+VKF2;for(let i=0;i<o.T.length;i++){const [a1]=o.T[i];if(t<a1&&i!==cur)break;const L=vmWrap(g,o.L[i],800);g.fillStyle=i===cur?'#000':'#9a9aa0';for(const l of L){if(y>1560)break;g.fillText(l,50,y);y+=64}y+=18}",
    "let cur=-1;o.T.forEach(([a1],i)=>{if(t>=a1)cur=i});g.font='600 50px '+VKF2;const RW=[];for(let i=0;i<=cur;i++){vmWrap(g,o.L[i],800).forEach(l=>RW.push([l,i===cur,0]));RW.push(['',0,1])}let h0=0;const hh=x=>x[2]?18:64;let tot=RW.reduce((a,x)=>a+hh(x),0);while(RW.length&&tot>1590-y){tot-=hh(RW.shift())}for(const [l,c,sp] of RW){if(sp){y+=18;continue}g.fillStyle=c?'#000':'#9a9aa0';g.fillText(l,50,y);y+=64}")
s=s.replace("\n</script><!--QA309b-->","\n/*TMM-W349*/\n</script><!--QA309b-->",1)
open(dst,'w').write(s)
