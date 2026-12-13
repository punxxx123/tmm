// Проверки по датам в браузере (Playwright, 390px): node pw_time.js tmm.html — все строки OK.
// v203: создание артиста по новому знакомству («Знакомимся» → роль → «Дальше»).
const {chromium}=require('playwright');const path=require('path');
const file='file://'+path.resolve(process.argv[2]||'tmm.html');const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
const D=s=>new Date(s+'T12:00:00+03:00');
(async()=>{const b=await chromium.launch(require('fs').existsSync('/opt/pw-browsers/chromium')?{executablePath:'/opt/pw-browsers/chromium'}:{});const pg=await b.newPage({viewport:{width:390,height:844},timezoneId:'Europe/Moscow'});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
 await pg.clock.setFixedTime(D('2026-10-12'));
 await pg.goto(file);await pg.waitForTimeout(300);await pg.evaluate(()=>[...document.querySelectorAll('#app button')].find(x=>/VK ID/.test(x.innerText)).click());await pg.waitForTimeout(300);await pg.fill('#pn','Время');await pg.evaluate(()=>{document.getElementById('pg').value='поп'});await pg.click('text=пою или читаю');await pg.waitForTimeout(100);await pg.fill('#pn','Время');await pg.evaluate(()=>{document.getElementById('pg').value='поп'});await pg.click('text=Дальше');await pg.waitForTimeout(300);
 T('артист создаётся через «Знакомимся»',await pg.evaluate(()=>!!P()&&P().name==='Время'&&ob===3),await pg.evaluate(()=>String(ob)));
 await pg.evaluate(()=>{ob=0;mod='';const p=P();p.sm={pl:{},ob:1,ck:{},rw:{},m29:1};flow={name:'Часы',date:'2026-11-21',type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['TikTok','ВК'],rd:{}};mkRel();tab='home';render()});
 const toast=()=>pg.evaluate(()=>(document.getElementById('toast')||{}).textContent||'');
 async function at(day,time,label){await pg.clock.setFixedTime(new Date(day+'T'+(time||'12:00')+':00+03:00'));const r=[];for(const t of ['home','tasks','rel','stat','more']){await pg.evaluate(t=>{mod='';tab=t;sub=null;relV=null;render()},t);const tx=await pg.evaluate(()=>document.body.innerText);if(/undefined|NaN/.test(tx))r.push(t+': undefined/NaN');const sw=await pg.evaluate(()=>document.documentElement.scrollWidth);if(sw>392)r.push(t+': шире экрана '+sw)}T(label+' — экраны без ошибок',!r.length&&!errs.length,r.concat(errs.splice(0)).join('; '))}
 const doAll=()=>pg.evaluate(()=>{P().tasks.filter(x=>!x.done&&x.date<=today()).forEach(x=>{x.done=true;x.dd=today()});save()});
 await at('2026-11-21','09:00','день релиза');
 const rd=await pg.evaluate(()=>{tab='home';render();return document.body.innerText});T('день релиза: на главной задачи дня релиза',/Комментарии|Релизн|релиз/i.test(rd),'');
 await pg.evaluate(()=>{const p=P();p.tasks.forEach(x=>{if(!x.done&&x.date<today()){x.done=true;x.dd=x.date}});save()});
 await pg.clock.setFixedTime(new Date('2026-11-22T23:50:00+03:00'));await pg.evaluate(()=>{const p=P();p.tasks.push({id:'m1',title:'Перед полночью',date:today(),type:'prep',done:false});render();doneT('m1')});
 const s1=await pg.evaluate(()=>streak(P()));await pg.clock.setFixedTime(new Date('2026-11-23T00:10:00+03:00'));const s2=await pg.evaluate(()=>{render();return streak(P())});
 T('серия не обнуляется сразу после полуночи',s2===s1&&s1>0,'до '+s1+', после '+s2);
 await pg.evaluate(()=>{P().fz=2;save()});await pg.clock.setFixedTime(D('2026-11-25'));const fz0=await pg.evaluate(()=>fzN(P()));await pg.evaluate(()=>{render()});await pg.waitForTimeout(800);const fz1=await pg.evaluate(()=>fzN(P())),s3=await pg.evaluate(()=>streak(P()));
 T('пропущенный день спасает заморозка',fz1<fz0&&s3>0,'заморозок '+fz0+'→'+fz1+', серия '+s3);
 await at('2026-12-05','12:00','через 10 дней без работы');const od=await pg.evaluate(()=>P().tasks.filter(x=>!x.done&&x.date<today()).length);await pg.evaluate(()=>shiftOd());const od2=await pg.evaluate(()=>P().tasks.filter(x=>!x.done&&x.date<today()).length);
 T('перенос просроченных задач',od>0&&od2===0,'было '+od+', стало '+od2);
 const seas=async d=>{await pg.clock.setFixedTime(D(d));return pg.evaluate(()=>{tab='more';sub=null;pgr='shop';shCat={};GCAT.forEach(c=>shCat[c[0]]=1);render();const t=document.body.innerText;return[/Тыква/.test(t),/Новогодняя шапка/.test(t),/Сердечки/.test(t)]})};
 const o=await seas('2026-10-20'),dc=await seas('2026-12-10'),fb=await seas('2027-02-10'),mr=await seas('2027-03-15');
 T('сезонные вещи появляются только в свой сезон',o[0]&&!o[1]&&dc[1]&&!dc[0]&&fb[2]&&!mr.some(Boolean),'окт '+o+', дек '+dc+', фев '+fb+', март '+mr);
 await pg.evaluate(()=>{P().releases.forEach(r=>{})});await at('2026-12-31','23:30','31 декабря');const y1=await pg.evaluate(()=>yrT(P()).replace(/<[^>]+>/g,''));await at('2027-01-01','00:30','1 января');const y2=await pg.evaluate(()=>yrT(P()).replace(/<[^>]+>/g,''));
 T('титул года сбрасывается 1 января',/2026/.test(y1)&&!/2026/.test(y2),'31.12: «'+y1+'», 01.01: «'+(y2||'пусто')+'»');
 await pg.evaluate(()=>{const p=P();p.sm={pl:{'ВК':'todo'},ob:1,ck:{},rw:{},m29:1};smSnz()});const n0=await pg.evaluate(()=>smNag(P())==='');await pg.clock.setFixedTime(D('2027-01-04'));const n1=await pg.evaluate(()=>smNag(P())!=='');
 T('«Позже» скрывает напоминание о соцсетях на 3 дня',n0&&n1,'сразу скрыто: '+n0+', через 3 дня видно: '+n1);
 const vn0=await pg.evaluate(()=>P().vn);await pg.clock.setFixedTime(D('2027-01-20'));await pg.evaluate(()=>render());await pg.waitForTimeout(1200);const vn1=await pg.evaluate(()=>P().vn);
 T('бонус за возвращение после перерыва',vn1-vn0===10,'+'+(vn1-vn0)+' 💿');
 await at('2027-01-20','12:00','после долгого перерыва');
 console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;await b.close()})().catch(e=>{console.log('BUG тест упал: '+e.message);process.exitCode=1});
