import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
D=os.path.dirname(os.path.abspath(__file__))
L=open(os.path.join(D,'adv391.js'),encoding='utf8').read()+'\n'+open(os.path.join(D,'home391.js'),encoding='utf8').read()
rep("\n</script><!--QA309b-->","\n"+L+"\n</script><!--QA309b-->")
# новая главная — вариант А по умолчанию (владелец 17.12)
rep("var _hm390o=home;{home=function(p){try{if(window.HV&&!flow&&!relV)","var _hm390o=home;{home=function(p){try{if((window.HV==='a'||window.HV==='b'||(window.HV!=='old'&&S.tut&&p&&(p.releases||[]).length&&!DK()))&&!flow&&!relV)")
rep("return homeN390(p,window.HV)}catch(e){}","return homeN390(p,window.HV==='b'?'b':'a')}catch(e){}")
rep("VKVER='390'","VKVER='391'")
open(sys.argv[2],"w",encoding="utf8").write(s)
