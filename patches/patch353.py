import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
rep("else if(e==='sh'){g.shadowColor=dark?'rgba(255,255,255,.75)':'rgba(0,0,0,.9)';g.shadowBlur=Math.max(14,fs*0.32);g.shadowOffsetX=0;g.shadowOffsetY=Math.max(3,fs*0.06)}",
    "else if(e==='sh'){/*TMM-W353 тень — сдвинутая вниз-вправо, не похожа на обводку*/g.save();g.shadowColor=dark?'rgba(255,255,255,.55)':'rgba(0,0,0,.6)';g.shadowBlur=fs*0.45;g.shadowOffsetY=fs*0.1;g.fillStyle=col;P.fillText.call(g,t,x,y);g.restore();g.shadowColor=dark?'rgba(255,255,255,.95)':'rgba(0,0,0,.95)';g.shadowBlur=fs*0.03;g.shadowOffsetX=fs*0.07;g.shadowOffsetY=fs*0.08}")
rep("g.lineWidth=Math.max(6,fs*0.17);","g.lineWidth=Math.max(8,fs*0.22);")
rep("P.fillText.call(g,t,x,y);if(e==='sh')P.fillText.call(g,t,x,y);g.restore()}","P.fillText.call(g,t,x,y);g.restore()}")
rep("const VKVER='352';","const VKVER='353';")
open(dst,'w').write(s)
