import sys
s=open(sys.argv[1]).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
rep("else if(VK.bg==='atm')im=(VK.atmV&&VK.atmV.pim)||null;","else if(VK.bg==='atm'||VK.bg==='fx')im=null;",2)
rep("""${VK.bg==='atm'?'background:#ffd23f;color:#111;':''}width:auto;padding:8px 14px;margin:0 6px 6px 0" onclick="VK.bg='atm';render()">Атмосфера</button>""","""${VK.bg==='fx'?'background:#ffd23f;color:#111;':''}width:auto;padding:8px 14px;margin:0 6px 6px 0" onclick="tmFxOn()">Живой фон</button>""")
rep("VK.bg==='atm'?tmAtmH():''","VK.bg==='fx'?tmFxH():''")
rep("VKVER='362'","VKVER='363'")
js=''.join(open('/home/claude/t/fx363'+k+'.js').read()+'\n' for k in 'abcde')
assert js.count('</script')==0
rep("\n</script><!--QA309b-->","\n"+js+"</script><!--QA309b-->")
open(sys.argv[2],'w').write(s)
