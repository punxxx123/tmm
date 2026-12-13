import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
a="else{const y0=vkSafe()?1250:H*0.74;[cur-1,cur,cur+1].forEach((i,k)=>{if(i<0||i>=o.L.length)return;g.globalAlpha=k===1?1:0.38;g.fillStyle=k===1?'#fff':'#fff';g.font=(k===1?'800 74px':'600 56px')+' system-ui,-apple-system,sans-serif';const L=vmWrap(g,o.L[i],vkSafe()?760:W-160).slice(0,2);L.forEach((l,j)=>g.fillText(l,vkCX(),y0+(k-1)*150+j*82))});if(cur>=0){g.globalAlpha=1;g.shadowBlur=0;g.fillStyle=o.pal.acc;g.fillRect(vkCX()-60,y0+86,120,8)}}"
b="""else{/*TMM-W350 построчно: блоки по реальной высоте*/const y0=1250,cx=vkCX(),ww=760;let c=-1;T.forEach((x,i)=>{if(t>=x[0])c=i});const F=k=>(k===1?'800 74px':'600 54px')+' system-ui,-apple-system,sans-serif';
 const blk=(i,k)=>{if(i<0||i>=o.L.length)return null;g.font=F(k);const L=vmWrap(g,o.L[i],ww).slice(0,k===1?3:2),lh=k===1?84:64;return {L,lh,h:L.length*lh,k}};const Pb=blk(c-1,0),Cb=blk(c,1),Nb=blk(c+1,2);
 const ct=Cb?y0-Cb.h/2:y0-40,cb=Cb?ct+Cb.h:y0-40;const dr=(B,top,al)=>{if(!B)return;g.globalAlpha=al;g.fillStyle='#fff';g.font=F(B.k);B.L.forEach((l,j)=>g.fillText(l,cx,top+j*B.lh+B.lh*0.78))};
 const ez=Cb?1-Math.pow(1-Math.min(1,(t-T[c][0])/0.25),3):1;dr(Cb,ct+(1-ez)*16,ez);if(Pb)dr(Pb,ct-34-Pb.h,0.38);if(Nb)dr(Nb,cb+56,0.38);
 if(Cb){g.globalAlpha=1;g.shadowBlur=0;g.fillStyle=o.pal.acc;g.fillRect(cx-60,cb+18,120,8)}}"""
assert s.count(a)==1
s=s.replace(a,b)
open(dst,'w').write(s)
