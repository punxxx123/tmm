import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
D=os.path.dirname(os.path.abspath(__file__))
L=open(os.path.join(D,'polish396.js'),encoding='utf8').read()
rep("\n</script><!--QA309b-->","\n"+L+"\n</script><!--QA309b-->")
rep("VKVER='395'","VKVER='396'")
open(sys.argv[2],'w',encoding='utf8').write(s)
