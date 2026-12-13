import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
# Дневник: курсор — вертикальная черта сразу после текста по строке (как в Word), а не чёрточка над буквой
rep("if(c&&Math.floor(t*2.5)%2===0){g.fillRect(166+g.measureText(l).width,yy-42,24,6)}","if(c&&Math.floor(t*2.5)%2===0){g.fillRect(166+g.measureText(l).width,yy-40,4,50)}/*TMM-W355*/")
rep("const VKVER='354';","const VKVER='355';")
open(dst,'w').write(s)
