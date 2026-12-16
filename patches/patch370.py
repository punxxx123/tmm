import sys
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
# решение владельца 16.12: сниппет снимают сами — в студии и в задачах только лирик-видео, СМС-видео, эдит
rep("${it('snip','🎧','Сниппет','Кусок трека с текстом, обложкой, живым фоном или своими кадрами')}","")
rep("if(t&&!t.done&&['lyric','snip','sms','edits'].includes(t.vf)&&typeof mod==='string'","if(t&&!t.done&&['lyric','sms','edits'].includes(t.vf)&&typeof mod==='string'")
rep("Лирик-видео, сниппеты, СМС-видео и эдиты — в любой момент","Лирик-видео, СМС-видео и эдиты — в любой момент")
rep("VKVER='369'","VKVER='370'")
open(sys.argv[2],'w',encoding='utf8').write(s)
