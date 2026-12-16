const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const [file,cover,out]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:400,height:800}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(500);
const cov='data:image/png;base64,'+fs.readFileSync(cover).toString('base64');
const res=await pg.evaluate(async(cov)=>{const im=new Image();im.src=cov;await new Promise(r=>im.onload=r);const out={cats:[],m:[]};
 const dif=(a,b)=>{let s=0;for(let i=0;i<a.length;i+=16)s+=Math.abs(a[i]-b[i]);return s/(a.length/16)};
 for(const C of FXCAT){const sheet=document.createElement('canvas');sheet.width=5*288;sheet.height=4*512+40;const sg=sheet.getContext('2d');sg.fillStyle='#000';sg.fillRect(0,0,sheet.width,sheet.height);
  for(let i=0;i<C[2].length;i++){for(const withCov of [1,0]){const G=tmFxMake(C[0]+':'+i,withCov?im:null);if(!G)continue;
   const sm=document.createElement('canvas');sm.width=180;sm.height=320;const sx=sm.getContext('2d');const px=t=>{G.draw(t,0.4);sx.drawImage(G.cv,0,0,180,320);return sx.getImageData(0,0,180,320).data.slice()};
   const t0=performance.now();const a=px(1),a2=px(1+1/30),c=px(4);G.draw(4.5,1);const hi=sx.getImageData(0,0,1,1);const ms=(performance.now()-t0)/4;
   let br=0;for(let k=0;k<c.length;k+=4)br+=(c[k]+c[k+1]+c[k+2])/3;br/=c.length/4;
   if(withCov){out.m.push({id:C[0]+':'+i,n:C[2][i][0],ms:+ms.toFixed(1),step:+dif(a,a2).toFixed(2),mot:+dif(a,c).toFixed(1),br:+br.toFixed(0)});
    const col=i%5,row=Math.floor(i/5)*2;G.draw(1,0.4);sg.drawImage(G.cv,col*288,row*512+20,288,512);G.draw(4,0.9);sg.drawImage(G.cv,col*288,(row+1)*512+20,288,512);sg.fillStyle='#ff0';sg.font='bold 18px sans-serif';sg.fillText(i+' '+C[2][i][0],col*288+6,row*512+40)}
   else{const nc=out.m.find(x=>x.id===C[0]+':'+i);G.draw(1,0.4);sx.drawImage(G.cv,0,0,180,320);const d=sx.getImageData(0,0,180,320).data;let bb=0;for(let k=0;k<d.length;k+=4)bb+=(d[k]+d[k+1]+d[k+2])/3;nc.brNoCov=+(bb/(d.length/4)).toFixed(0)}}}
  out.cats.push([C[0],sheet.toDataURL('image/jpeg',0.8)])}
 return out},cov);
for(const [c,u] of res.cats)fs.writeFileSync(path.join(out,c+'.jpg'),Buffer.from(u.split(',')[1],'base64'));
fs.writeFileSync(path.join(out,'m.json'),JSON.stringify(res.m,null,0));console.log(res.m.map(x=>JSON.stringify(x)).join('\n'));console.log('errs',errs);await b.close()})();
