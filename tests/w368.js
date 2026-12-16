// v368: шаг 4 без площадок по умолчанию; флип для электроники; подсказка при опечатке в просмотрах. node w368.js tmm.html fixture.json
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [file,fx]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+String(d).slice(0,300):''))}};
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
 await pg.evaluate(f=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['tg'],tok:'T'};S=d.S;ob=0;mod='';render()},fs.readFileSync(fx,'utf8'));
 // 1. шаг 4
 const r1=await pg.evaluate(()=>{flow=null;const h=obRelV(P());return {vp:flow.vp.length,h}});ok(r1.vp===0,'шаг 4: площадки не отмечены заранее',r1.vp);ok(/Отметь все площадки/.test(r1.h),'шаг 4: подсказка «Отметь все площадки»');
 ok(!/class="chip on"/.test(r1.h),'шаг 4: ни один чип не горит');
 const r1b=await pg.evaluate(()=>{flow.name='Трек';flow.date=add(today(),30);let m='';const a=window.alert;window.alert=x=>{m=x};try{const sf=syncF;syncF=()=>{};obRelNext();syncF=sf}finally{window.alert=a}return m});ok(/площадку/.test(r1b),'без площадки план не создаётся — просит выбрать',r1b);
 // 2. электроника: флип
 const r2=await pg.evaluate(()=>{const p=P(),old=p.role;p.role='el';const T=mkTasks({name:'X',date:add(today(),45),pitch:true,ht:true,rid:'rx',vp:['TikTok','Instagram'],rh:'w',lv:'p',rd:{}});p.role=old;const c=T.filter(t=>t.vf==='cover');const v=mkTasks({name:'X',date:add(today(),45),pitch:true,ht:true,rid:'ry',vp:['TikTok','Instagram'],rh:'w',lv:'p',rd:{}}).filter(t=>t.vf==='cover');return {el:c.map(t=>t.title+' | '+t.hint),voc:v.map(t=>t.title)}});
 ok(r2.el.length===0||r2.el.every(x=>/^Флип: известный трек в твоём звуке/.test(x)&&!/акапелла/.test(x)&&/контроллер|пэд/.test(x)),'электроника: «Флип» вместо «Кавер», без акапеллы',JSON.stringify(r2.el));
 ok(r2.voc.every(x=>/Кавер/.test(x)),'вокалист: «Кавер в своём стиле» как был',JSON.stringify(r2.voc));
 const r3=await pg.evaluate(()=>{const p=P(),old=p.role;p.role='el';render();const FL=Object.fromEntries(Object.entries(p.tasks.find(t=>t.m35)||{}).filter(([k])=>/^(m\d+|nt6)$/.test(k)));p.tasks.push({id:'cv1',rid:p.releases[0].id,vf:'cover',title:'Кавер в своём стиле',hint:'В кадре: ты исполняешь кусок популярного трека в своём стиле: под гитару, свой бит или акапелла.',type:'video',date:add(today(),3),done:false,...FL},{id:'cv2',rid:p.releases[0].id,vf:'cover',title:'Кавер в своём стиле',hint:'x',type:'video',date:add(today(),3),done:false,ed:1,...FL});delete S.m368;render();const a=p.tasks.find(t=>t.id==='cv1'),c=p.tasks.find(t=>t.id==='cv2');p.role=old;return [a.title,a.hint,c.title]});
 ok(/^Флип/.test(r3[0])&&/контроллер/.test(r3[1])&&r3[2]==='Кавер в своём стиле','миграция: невыполненный «Кавер» у электронщика → «Флип», изменённый артистом не тронут',JSON.stringify(r3));
 // 3. подсказка при опечатке
 const r4=await pg.evaluate(()=>{const p=P();const t=p.tasks.find(x=>x.done&&x.link)||p.tasks[0];const i=document.createElement('input');i.id='mv_'+t.id;i.value='12кк';document.body.appendChild(i);stSave(t.id);const m=(document.getElementById('toast')||{}).textContent||'';i.value='abc';stSave(t.id);const m2=(document.getElementById('toast')||{}).textContent||'';i.remove();return [m,m2]});
 ok(/Не понял «12кк» — напиши число, например 12 000 или 1,2к/.test(r4[0])&&/«abc»/.test(r4[1]),'опечатка в просмотрах — подсказка с примером',JSON.stringify(r4));
 ok(!errs.length,'без ошибок JS',errs.join('|'));console.log(bugs?'BUGS '+bugs:'ALL OK');await b.close();process.exit(bugs?1:0)})();
