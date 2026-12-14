import sys
s=open(sys.argv[1]).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:60],c);s=s.replace(a,b)
rep("if(r.st!==200)VK.atmE=r.st===403?'off':'err';else if(b.off)VK.atmE='srv';else if(b.busy)VK.atmE='busy';else if(!b.ok)VK.atmE='err';",
    "VK.atmWhy='';if(r.st!==200){VK.atmE=r.st===403?'off':'err';VK.atmWhy='сервер '+r.st}else if(b.off)VK.atmE='srv';else if(b.busy)VK.atmE='busy';else if(!b.ok){VK.atmE='err';VK.atmWhy=b.net?'Coverr не отвечает':b.status?'Coverr '+b.status:'ответ Coverr не разобран'}/*TMM-W362*/")
rep("}[VK.atmE]||'';","}[VK.atmE]+(VK.atmE==='err'&&VK.atmWhy?' ('+VK.atmWhy+')':'')||'';")
rep("VKVER='361'","VKVER='362'")
open(sys.argv[2],'w').write(s)
