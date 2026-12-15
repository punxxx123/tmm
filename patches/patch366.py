import sys
s=open(sys.argv[1]).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
# хук «Переписки»/«Голосового» — посередине между верхним меню TikTok (~y250) и перепиской (y0=640)
rep("""let hb=230;
 if(o.hook){g.save();g.font='700 60px '+VKF;g.textAlign='center';const L=vmWrap(g,o.hook,900).slice(0,4);g.globalAlpha=vkHk(o,t)?vkHkA(o,t):0;g.fillStyle=vkTTFc();L.forEach((l,k)=>g.fillText(l,W/2,300+k*76));g.restore();hb=300+(L.length-1)*76+30}
 const y0=Math.max(600,hb+70),y1=1585;""","""let hb=230;/*TMM-W366*/const TOP=250;
 if(o.hook){g.save();g.font='700 60px '+VKF;g.textAlign='center';const L=vmWrap(g,o.hook,900).slice(0,4),Hh=(L.length-1)*76+60,yc=Math.max(640,TOP+Hh+90),by0=Math.round((TOP+yc)/2-Hh/2+48);g.globalAlpha=vkHk(o,t)?vkHkA(o,t):0;g.fillStyle=vkTTFc();L.forEach((l,k)=>g.fillText(l,W/2,by0+k*76));g.restore();hb=by0+(L.length-1)*76+30}
 const y0=Math.max(640,hb+70),y1=1585;""")
rep("""const L=vmWrap(g,o.hook,900).slice(0,4);g.globalAlpha=hk?(o.hall?1:Math.min(1,(3-t)/0.4)):0;g.fillStyle=vkTTFc();L.forEach((l,k)=>g.fillText(l,W/2,300+k*76));g.restore();hb=300+(L.length-1)*76+30}
 const y0=Math.max(600,hb+70),y1=1585,bh=y1-y0;""","""const L=vmWrap(g,o.hook,900).slice(0,4),Hh=(L.length-1)*76+60,yc=Math.max(640,250+Hh+90),by0=Math.round((250+yc)/2-Hh/2+48);g.globalAlpha=hk?(o.hall?1:Math.min(1,(3-t)/0.4)):0;g.fillStyle=vkTTFc();L.forEach((l,k)=>g.fillText(l,W/2,by0+k*76));g.restore();hb=by0+(L.length-1)*76+30}
 const y0=Math.max(640,hb+70),y1=1585,bh=y1-y0;""")
rep("VKVER='365'","VKVER='366'")
open(sys.argv[2],'w').write(s)
