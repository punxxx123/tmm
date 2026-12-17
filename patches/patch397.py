import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
D=os.path.dirname(os.path.abspath(__file__))
P=open(os.path.join(D,'plan397.js'),encoding='utf8').read().strip()
J=open(os.path.join(D,'tr397.js'),encoding='utf8').read().strip()
# 3 формата из скаута трендов 17.12 (владелец 17.12: «вноси рекомендуемое тобой»)
rep("Ну как?»','busk','mus')}","Ну как?»','busk','mus')}"+P)
rep("'slip','lipf','spd','split','plist','guess','req','why','never'","'slip','lipf','spd','split','plist','guess','req','why','never','nost','frz','ride'")
rep("\n</script><!--QA309b-->","\n"+J+"\n</script><!--QA309b-->")
rep("VKVER='396'","VKVER='397'")
open(sys.argv[2],'w',encoding='utf8').write(s)
