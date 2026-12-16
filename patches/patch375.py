import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
D=os.path.dirname(os.path.abspath(__file__))
FX=open(os.path.join(D,'fx375.js'),encoding='utf8').read()
rep("\n</script><!--QA309b-->","\n"+FX+"\n</script><!--QA309b-->")
rep("VKVER='374'","VKVER='375'")
open(sys.argv[2],'w',encoding='utf8').write(s)
