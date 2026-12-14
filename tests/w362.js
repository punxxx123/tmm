// v362: при ошибке поиска «Атмосферы» показываем причину (код сервера/Coverr). node w362.js tmm.html fixture.json track.wav
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [file,fx,wav]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+String(d).slice(0,300):''))}};
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+path.resolve(file)+'?dev=1');await pg.waitForTimeout(300);
 await pg.evaluate(f=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['tg'],tok:'T'};S=d.S;ob=0;mod='';window.__R={st:200,b:{ok:false,status:401,items:[]}};api=async(m,p)=>p.startsWith('/api/stock')?__R:{st:200,b:{}};
  const p=P();p.releases.push({id:'rv',name:'2026',date:add(today(),10),type:'Сингл',vp:['TikTok']});p.tasks.push({id:'tl',rid:'rv',vf:'lyric',title:'x',type:'video',date:today(),ph:'pre',pl:['TikTok'],hint:'x',done:false});vkOpen('tl')},fs.readFileSync(fx,'utf8'));
 await pg.setInputFiles('input[accept^="audio"]',wav);await pg.waitForFunction(()=>VK.buf,null,{timeout:20000});await pg.evaluate(()=>{VK.sts=[0];VK.st=0;render()});
 await pg.click('text=Атмосфера');await pg.click('text=Дождь');await pg.waitForTimeout(300);
 let h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Не получилось найти.*\(Coverr 401\)/.test(h),'причина Coverr 401 видна',h.match(/Не получилось[^\n]*/));
 await pg.evaluate(()=>{__R={st:500,b:{}};tmAtmSearch('rain')});await pg.waitForTimeout(300);h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/\(сервер 500\)/.test(h),'причина сервер 500 видна');
 await pg.evaluate(()=>{__R={st:200,b:{ok:false,net:true}};tmAtmSearch('rain')});await pg.waitForTimeout(300);h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Coverr не отвечает/.test(h),'Coverr не отвечает');
 ok(/версия 362/.test(h),'версия 362');ok(!errs.length,'без ошибок JS',errs.join('|'));
 console.log(bugs?'BUGS '+bugs:'ALL OK');await b.close();process.exit(bugs?1:0)})();
