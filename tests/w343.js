// v343: шаблоны сами уходят из зон TikTok. node w343.js tmm.html fixture.json fake.json beat.wav cover.png
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [file,fx,fake,wav,cov]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+String(d).slice(0,400):''))}};
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const pg=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.dismiss());await pg.goto('file://'+path.resolve(file)+'?dev=1');await pg.waitForTimeout(300);
 await pg.evaluate(([f,fk,cv])=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=d.S;ob=0;mod='';const F=JSON.parse(fk);window.VM_FAKE_AAC={sr:48000,ch:2,desc:new Uint8Array(F.desc),s:F.s.map(x=>new Uint8Array(x))};const p=P();p.releases.push({id:'rv',name:'2026',date:add(today(),10),type:'Сингл',vp:['TikTok'],cover:cv});go('tasks');p.tasks.push({id:'tl',rid:'rv',vf:'lyric',title:'Лирик-видео',type:'video',date:today(),ph:'pre',pl:['TikTok'],hint:'x',done:false});vkOpen('tl')},[fs.readFileSync(fx,'utf8'),fs.readFileSync(fake,'utf8'),'data:image/png;base64,'+fs.readFileSync(cov).toString('base64')]);
 await pg.setInputFiles('input[accept^="audio"]',wav);await pg.waitForFunction(()=>VK.buf,null,{timeout:10000});
 await pg.evaluate(()=>{VK.own='Я не сплю опять до утра и пишу тебе длинные строки\nТы опять не отвечаешь мне на сообщения ночью\nЭто последний припев и он очень длинный чтобы проверить перенос\nЧетвёртая строка';VK.times=[0.2,3,6,9];VK.hook='Когда она не отвечает третий день подряд';VK.hall=1;VK.inc='Ты спишь?';VK.to='Лиза';render()});await pg.waitForTimeout(800);
 await new Promise(r=>setTimeout(r,800));
 const res=await pg.evaluate(async()=>{const cv=vkCov();if(cv&&!cv.complete)await new Promise(r=>{cv.onload=r;setTimeout(r,1500)});
  const L=vkSel().map?vkSel():[];const ln=VK.own.split('\n');const T=[[0.2,3],[3,6],[6,9],[9,15]];
  const Z=[[0,0,1080,190],[905,880,175,820],[0,1605,880,315]];
  const mk=()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;return c};
  const draw=(st,safe,txt)=>{VK.safe=safe?1:0;const c=mk(),g=c.getContext('2d');vkDraw2(g,4.5,15,0.4,{im:cv,ims:[],cuts:null,pal:{acc:'#7a5cff',dark:'#141428'},L:txt?ln:[],T:txt?T:[],st,hook:txt?VK.hook:'',hall:true});return g.getImageData(0,0,1080,1920).data};
  const cnt=(a,b2)=>{let n=0;for(const [x,y,w,h] of Z)for(let yy=y;yy<y+h;yy+=3)for(let xx=x;xx<x+w;xx+=3){const i=(yy*1080+xx)*4;if(Math.abs(a[i]-b2[i])+Math.abs(a[i+1]-b2[i+1])+Math.abs(a[i+2]-b2[i+2])>90)n++}return n};
  const out={};
  for(const st of [0,1,3]){out[st]=cnt(draw(st,1,1),draw(st,1,0))}
  const bgOnly=(()=>{const c=mk(),g=c.getContext('2d');vkBlurBg(g,cv,0.55);return g.getImageData(0,0,1080,1920).data})();
  for(const st of [2,4,5,6,7,8,9,10]){out[st]=cnt(draw(st,1,1),draw(st,1,0))}
  out.off4=cnt(draw(4,0,1),bgOnly);{const A=draw(4,1,1),B=draw(4,0,1);let n=0;for(let i=0;i<A.length;i+=4)if(A[i]!==B[i])n++;out.same4=n}out.off0=cnt(draw(0,0,1),draw(0,0,0));
  // масштаб превью не сбивается
  VK.safe=1;VK.efx='film';const c=document.createElement('canvas');c.width=360;c.height=640;const g=c.getContext('2d');const tr={};
  for(const st of [0,4,5]){g.setTransform(1/3,0,0,1/3,0,0);vkDraw2(g,4.5,15,0.4,{im:cv,ims:[],pal:{acc:'#7a5cff',dark:'#141428'},L:ln,T,st,hook:'x',hall:true});tr[st]=g.getTransform().a}
  VK.efx='';out.tr=tr;return out});
 console.log(JSON.stringify(res));
 for(const st of [0,1,3,2,4,5,6,7,8,9,10])ok(res[st]<40,'формат '+st+' — зоны TikTok чистые',res[st]);
 ok(res.off0>200,'без «Под TikTok» текст лезет в зоны (тест чувствителен)',res.off0);ok(res.same4===0,'переписка одинаковая в обоих режимах',res.same4);
 ok(Object.values(res.tr).every(a=>Math.abs(a-1/3)<1e-6),'масштаб превью не сбивается',JSON.stringify(res.tr));
 // кнопка и память
 await pg.evaluate(()=>{VK.safe=1;render()});ok(await pg.evaluate(()=>document.body.innerHTML.includes('✓ Под TikTok')),'кнопка «Под TikTok» видна');
 await pg.evaluate(()=>{[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Под TikTok')).click()});ok(await pg.evaluate(()=>VK.safe===0&&document.body.innerHTML.includes('Во весь экран')),'переключается');
 await pg.evaluate(()=>{(window.vkSaveCfg||vkSave)()});ok(await pg.evaluate(()=>P().releases.find(x=>x.id==="rv").vk.safe===0),'запоминается в настройках трека');
 ok(errs.length===0,'нет ошибок',errs.join('|'));
 // картинки
 await pg.evaluate(()=>{VK.safe=1;VK.sz=1});
 for(const st of [4,0]){const u=await pg.evaluate(st=>{const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');g.setTransform(.5,0,0,.5,0,0);const cv=vkCov();vkDraw2(g,4.5,15,0.4,{im:cv,ims:[],pal:{acc:'#7a5cff',dark:'#141428'},L:VK.own.split('\n'),T:[[0.2,3],[3,6],[6,9],[9,15]],st,hook:VK.hook,hall:true});vkZones(g);return c.toDataURL()},st);fs.writeFileSync(path.join(process.env.OUT||'.', 'w343_'+st+'.png'),Buffer.from(u.split(',')[1],'base64'))}
 console.log(bugs?'BUGS '+bugs:'ALL OK');await b.close()})();
