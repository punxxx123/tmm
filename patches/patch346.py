import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
# «Переписка» одинаковая в обоих режимах
rep("if(!vkSafe()||!o||!VKFULL.has(o.st)||g.__in343)return _d343.apply(this,arguments);if(o.st===4){vkChatTT(g,t,D,o);return}",
    "if(o&&o.st===4&&!g.__in343){vkChatTT(g,t,D,o);return}if(!vkSafe()||!o||!VKFULL.has(o.st)||g.__in343)return _d343.apply(this,arguments);")
# обои: почти чёрный + фиолетовые контурные рисунки, как в Telegram
rep("const gr=x.createLinearGradient(0,0,1080,1000);gr.addColorStop(0,'#2b1f4d');gr.addColorStop(0.55,'#221a3d');gr.addColorStop(1,'#1a1330');x.fillStyle=gr;x.fillRect(0,0,1080,1000);",
    "x.fillStyle='#0b0a10';x.fillRect(0,0,1080,1000);")
rep("x.strokeStyle='rgba(255,255,255,.075)';x.lineWidth=4;","x.strokeStyle='rgba(122,92,210,.30)';x.lineWidth=3.2;")
rep("for(let i=0;i<70;i++){const cx=R()*1080,cy=R()*1000,s=26+R()*34,","for(let i=0;i<110;i++){const cx=R()*1080,cy=R()*1000,s=30+R()*60,")
# строка ввода и кнопка
rep("const ib=y1-128;g.fillStyle='#1e1b29';","const ib=y1-128;g.fillStyle='#16151c';")
rep("g.fillStyle='#8b6cff';g.fillRect(56+g.measureText(it).width","g.fillStyle='#9b5cf6';g.fillRect(56+g.measureText(it).width")
rep("if(typed){g.fillStyle='#8b6cff';g.beginPath();g.arc(bx,by,42,0,7)","if(typed){g.fillStyle='#8f5cf6';g.beginPath();g.arc(bx,by,42,0,7)")
# пузыри: исходящие — общий градиент фиолетовый→синий по экрану, входящие тёмно-серые; «Сегодня»
rep("g.fillStyle=m.out?'#6a4fc8':'rgba(46,40,64,.96)';vkBub(",
    "if(m.day){g.globalAlpha=1;g.font='600 36px '+VKF;const dw=g.measureText('Сегодня').width+52;g.fillStyle='rgba(28,26,34,.92)';vkRR(g,450-dw/2,yy+8,dw,58,29);g.fill();g.fillStyle='#fff';g.fillText('Сегодня',450-dw/2+26,yy+50);y-=14;continue}\n  g.fillStyle=m.out?VKGR(g,y0,y1):'#26232d';vkBub(")
rep("g.font='400 48px '+VKF;m.L.forEach((l,k)=>g.fillText(l,x+pad,yy+lh+k*lh-6));","g.font='500 48px '+VKF;m.L.forEach((l,k)=>g.fillText(l,x+pad,yy+lh+k*lh-6));")
rep("const M=[];if(VK&&VK.inc&&t>=0.25)M.push({tx:VK.inc,out:false,at:0.25});o.T.forEach(([a,b],i)=>{const td=Math.min(0.9,(b-a)*0.6);if(t>=a+td)M.push({tx:o.L[i],out:true,at:a+td})});\n g.font='400 48px '",
    "const M=[{day:1,at:0}];if(VK&&VK.inc&&t>=0.25)M.push({tx:VK.inc,out:false,at:0.25});o.T.forEach(([a,b],i)=>{const td=Math.min(0.9,(b-a)*0.6);if(t>=a+td)M.push({tx:o.L[i],out:true,at:a+td})});\n g.font='400 48px '")
rep("const B=M.map(m=>{const L=vmWrap(g,m.tx,maxW-pad*2-50)","const B=M.map(m=>{if(m.day)return Object.assign({},m,{h:74,w:0});const L=vmWrap(g,m.tx,maxW-pad*2-50)")
JS=r'''
/*TMM-W346*/
function VKGR(g,y0,y1){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,'#a24cf2');gr.addColorStop(1,'#5a63f3');return gr}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
open(dst,'w').write(s)
