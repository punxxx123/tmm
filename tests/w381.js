// v381: две модели выпуска — «Классика» и «Сначала хук» (лаборатория хуков). node w381.js tmm.html
const {chromium}=require('playwright');const path=require('path');const [file]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+String(d).slice(0,400):''))}};
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
 await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
 const fresh=async()=>pg.evaluate(()=>{AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['tg'],tok:'T'};S={p:[{id:'a',name:'Тест',genre:'Поп',role:'voc',xp:0,vn:20,tasks:[],releases:[],stats:[],src:'Яндекс Музыка',pnag:1,tour:1}],cur:'a',goal:2};obMeD={face:'да',opn:'немного личного',trt:['творческий']};OBM381=null;flow=null;relV=null;mod='';pgr=null;ob=7;render()});
 await fresh();let h=await pg.evaluate(()=>document.getElementById('app').innerText);
 ok(/Как выпускаешься\?/.test(h)&&/Классика: трек готов/.test(h)&&/Сначала хук/.test(h)&&/идентичность/.test(h),'знакомство, шаг 4: выбор модели с пояснениями',h.slice(0,300));
 await pg.click('text=Сначала хук: тестирую');h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Лаборатория хуков/.test(h)&&/по одному в строке/.test(h),'«Сначала хук»: форма демо',h.slice(0,200));
 await pg.fill('#obLab','Ночной город — припев\nБез тебя — строчка про лифт\nДемо 3');await pg.click('button.chip:has-text("TikTok")');await pg.fill('#obLab',await pg.$eval('#obLab',e=>e.value)||'Ночной город — припев\nБез тебя — строчка про лифт\nДемо 3');
 await pg.click('text=Запустить лабораторию');
 await pg.waitForTimeout(500);await pg.evaluate(()=>{try{tutEnd(true)}catch(e){}mod=''});
 let r=await pg.evaluate(()=>{const p=P();return {m:p.model,n:(p.lab&&p.lab.items||[]).length,ob,rel:p.releases.length,lt:p.tasks.filter(t=>t.vf==='labt').map(t=>t.date+' '+t.title)}});
 ok(r.m==='hook'&&r.n===3&&r.ob===0&&r.rel===0&&r.lt.length===3,'лаборатория запущена: 3 куска, без релиза, 3 теста на 3 дня',JSON.stringify(r));
 ok(/Тест №1: «Ночной город — припев» — свой голос/.test(r.lt[0])&&/№2/.test(r.lt[1])&&/№3/.test(r.lt[2]),'один тест в день, куски по очереди',r.lt.join(' | '));
 h=await pg.evaluate(()=>{tab='home';render();return document.getElementById('app').innerText});ok(/Лаборатория хуков/.test(h)&&/Открыть лабораторию/.test(h),'на главной — карточка лаборатории');
 h=await pg.evaluate(()=>{tab='more';pgr=null;render();return document.getElementById('app').innerText});ok(/Лаборатория хуков/.test(h)&&/3 в работе/.test(h),'в профиле — «Лаборатория хуков»');
 // результаты и сигнал
 await pg.evaluate(()=>{const p=P();p.tasks.filter(t=>t.vf==='labt').forEach(t=>{t.done=true;t.dd=today()});pgGo('lab')});h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Внеси результаты/.test(h)&&(h.match(/спрашивали трек/g)||[]).length>=3,'после теста — «Внеси результаты» с отметкой «спрашивали трек»');
 const ids=await pg.evaluate(()=>P().tasks.filter(t=>t.vf==='labt').map(t=>t.id));
 await pg.fill('#lv_'+ids[1],'300');await pg.click(`[onclick="labSave('${ids[1]}')"]`);await pg.fill('#lv_'+ids[2],'400');await pg.click(`[onclick="labSave('${ids[2]}')"]`);await pg.fill('#lv_'+ids[0],'12к');await pg.click(`[onclick="labSave('${ids[0]}')"]`);
 r=await pg.evaluate(()=>{const p=P(),it=p.lab.items[0];p.tasks.filter(t=>t.vf==='labt').forEach((t,i)=>{t.date=add(today(),-3+i)});labSched(p);return {st:it.st,B:labB(p,it.id),cf:p.tasks.filter(t=>t.vf==='labt'&&!t.done).map(t=>t.title)}});
 ok(r.st==='sig'&&r.cf.some(x=>/^Проверка сигнала №1/.test(x)),'12 000 при обычных 300–400 — сигнал, дальше проверка того же куска',JSON.stringify(r));
 // подтверждение
 await pg.evaluate(()=>{const p=P();for(let k=0;k<3;k++){labSched(p);const t=p.tasks.find(x=>x.vf==='labt'&&!x.done&&x.lab.iid===p.lab.items[0].id);if(!t)break;t.done=true;const it=p.lab.items[0];it.tests.push({tid:t.id,date:t.date,dl:t.lab.dl,v:[2500,900,3000][k],ask:k===1?1:0});t.lab.v0=1;labEval(p,it)}save();render()});
 r=await pg.evaluate(()=>({st:P().lab.items[0].st}));ok(r.st==='ready','3 проверки, 2+ в плюсе — «зацепил»',JSON.stringify(r));
 h=await pg.evaluate(()=>{pgGo('lab');return document.getElementById('app').innerText});ok(/зацепил/.test(h)&&/Готовим релиз из этого демо/.test(h),'кнопка «Готовим релиз из этого демо»');
 // не зацепил
 await pg.evaluate(()=>{const p=P(),it=p.lab.items[2];it.tests=[{v:100},{v:150},{v:120}];labEval(p,it);save()});ok(await pg.evaluate(()=>P().lab.items[2].st==='drop'),'3 теста без сигнала — «не зацепил», тесты по нему не ставятся');
 ok(await pg.evaluate(()=>{labSched(P());return !P().tasks.some(t=>t.vf==='labt'&&!t.done&&t.lab.iid===P().lab.items[2].id)}),'для «не зацепил» новых тестов нет');
 // релиз
 await pg.evaluate(()=>{S.tut=1;labRel(P().lab.items[0].id)});h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Из лаборатории хуков/.test(h)&&/Новый релиз/.test(h),'форма релиза с пометкой «Из лаборатории»',h.slice(0,300));
 const fd=await pg.evaluate(()=>({d:flow.date,lead:Math.round((new Date(flow.date)-new Date(today()))/864e5),hk:flow.hk}));ok(fd.lead>=21&&fd.hk,'дата — не раньше чем через 3 недели',JSON.stringify(fd));
 await pg.evaluate(()=>mkRel());r=await pg.evaluate(()=>{const p=P(),rel=p.releases[0];const T=p.tasks.filter(t=>t.rid===rel.id);return {hk:rel.hk,it:p.lab.items[0].st,hookt:T.filter(t=>t.vf==='hookt').length,vote:T.filter(t=>t.vf==='vote').length,hp:T.filter(t=>t.vf==='hpush').length,sn:T.filter(t=>t.vf==='snip').map(t=>/залетел в тесте/.test(t.hint)).every(Boolean)&&T.some(t=>t.vf==='snip')}});
 ok(r.hk&&r.it==='rel'&&r.hookt===0&&r.vote===0&&r.sn,'план релиза: без теста хука и голосования, сниппеты на залетевшем куске; кусок «в релизе»',JSON.stringify(r));
 ok(r.hp>=1,'до выхода — «Залетевший хук: новая подача»',JSON.stringify(r));
 // классика
 await fresh();await pg.click('text=Классика: трек готов');h=await pg.evaluate(()=>document.getElementById('app').innerText);ok(/Твой трек/.test(h)&&/Модель: классика/.test(h)&&/Дата выхода/.test(h),'«Классика»: прежняя форма трека');
 await pg.evaluate(()=>{document.getElementById('rn').value='Свет';flow.vp=['TikTok'];obRelNext()});r=await pg.evaluate(()=>({m:P().model,rel:P().releases.length,lt:P().tasks.filter(t=>t.vf==='labt').length,hookt:P().tasks.filter(t=>t.vf==='hookt').length}));ok(r.m==='classic'&&r.rel===1&&r.lt===0,'классика: релиз и план как раньше, без тестов лаборатории',JSON.stringify(r));
 // уже пользуются
 h=await pg.evaluate(()=>{const p=P();delete p.model;delete p.mAsk;S.tut=1;ob=0;tab='home';flow=null;relV=null;render();return document.getElementById('app').innerText});ok(/Как ты выпускаешь музыку\?/.test(h),'у тех, кто уже пользуется, — один раз карточка выбора модели');
 await pg.click('text=Потом');ok(await pg.evaluate(()=>!/Как ты выпускаешь музыку/.test(document.getElementById('app').innerText)&&P().mAsk===1),'«Потом» — карточка скрывается');
 h=await pg.evaluate(()=>{tab='more';pgr=null;render();pgGo('lab');return document.getElementById('app').innerText});ok(/Модель выпуска/.test(h)&&/Сначала хук/.test(h)&&/Горячих/.test(h),'профиль: «Модель выпуска» — можно переключить');
 ok(!errs.length,'без ошибок JS',errs.join('|'));console.log(bugs?'BUGS '+bugs:'ALL OK');await b.close();process.exit(bugs?1:0)})();
