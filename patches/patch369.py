import sys
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
# кнопка «Сделать в ТММ» и в задачах СМС-видео и Эдиты
rep("if(t&&!t.done&&(t.vf==='lyric'||t.vf==='snip')&&typeof mod==='string'","if(t&&!t.done&&['lyric','snip','sms','edits'].includes(t.vf)&&typeof mod==='string'")
rep("VKVER='366'","VKVER='369'")
js=open('/home/claude/t/st369.js',encoding='utf8').read()
assert '</script' not in js
rep("\n</script><!--QA309b-->","\n"+js+"</script><!--QA309b-->")
open(sys.argv[2],'w',encoding='utf8').write(s)
