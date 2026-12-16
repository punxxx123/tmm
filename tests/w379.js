// v379: понятные названия рубрик и форматов. node w379.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2];let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(0,400))}};
const h=boot(file);newUser(h,'А');
const r=JSON.parse(h.R(`JSON.stringify((()=>{const all=new Set();const add=x=>{const n=x.n||x[0];if(n)all.add(n)};Object.keys(A12R).forEach(a=>Object.keys(A12R[a]).forEach(b=>(A12R[a][b]||[]).forEach(add)));Object.keys(RBGEN).forEach(b=>(RBGEN[b]||[]).forEach(add));return {all:[...all],old:Object.keys(RN379).filter(k=>all.has(k)),nw:[...new Set(Object.values(RN379))].filter(v=>!all.has(v)),newd:Object.values(RN379).filter(v=>!NEWD[v])}})())`));
T('в рубриках нет старых названий',!r.old.length,r.old);T('все новые названия есть в рубриках',!r.nw.length,r.nw);
T('рубрик стало не меньше 140 (дубли не слиты — разные задания)',r.all.length>=140,r.all.length);
const v=JSON.parse(h.R(`JSON.stringify({snip:VFT.snip,lip:VFT.lip,mood:VFT.mood,circle:VFT.circle,pov:VFT.pov,reveal:VFT.reveal,edits:VFT.edits,spd:VFT.spd})`));
T('сленг с расшифровкой',/15–30 секунд/.test(v.snip)&&/поёшь под свой трек/.test(v.lip)&&/без сюжета/.test(v.mood)&&/круглое видео/.test(v.circle)&&/от первого лица/.test(v.pov)&&/последнем фото/.test(v.reveal)&&/нарезки под твой трек/.test(v.edits)&&/ускоренная или замедленная/.test(v.spd),JSON.stringify(v));
// миграция
const m=JSON.parse(h.R(`JSON.stringify((()=>{const p=P();p.rbk=[{id:'r1',b:'proc',n:'Алхимия звука',t:'x',on:1},{id:'r2',b:'mus',n:'Против правил',t:'y',on:1}];p.tasks.push({id:'m1',title:'Рубрика: Алхимия звука',rb:'Алхимия звука',date:add(today(),3),type:'video'},{id:'m2',title:'Рубрика: Кухня студии',rb:'Кухня студии',date:add(today(),2),type:'video',done:true},{id:'m3',title:'Рубрика: Толкование',date:add(today(),4),type:'inter',cu:1},{id:'m4',title:'Mood-ролик: вызвать эмоцию',vf:'mood',date:add(today(),5),type:'video'},{id:'m5',title:'Ролик после выхода 1/2',vf:'vert',date:add(today(),5),type:'video'});delete S.m379;mig379();const rk=p.rbk.map(x=>x.n);render();const g=id=>p.tasks.find(t=>t.id===id);return {a:g('m1').title,arb:g('m1').rb,b:g('m2').title,c:g('m3').title,d:g('m4').title,e:g('m5').title,rbk:rk}})())`));
T('стоящая задача переименована (и поле rb)',m.a==='Рубрика: Как необычный звук попал в трек'&&m.arb==='Как необычный звук попал в трек',JSON.stringify(m));
T('выполненная и своя — не тронуты',m.b==='Рубрика: Кухня студии'&&m.c==='Рубрика: Толкование',JSON.stringify(m));
T('форматы со сленгом в стоящих задачах — с расшифровкой',m.d==='Атмосферные кадры под трек, без сюжета'&&m.e==='Ролик после выхода 1/2: трек уже на площадках',JSON.stringify(m));
T('выбранные рубрики (rbk) переименованы',m.rbk.includes('Как необычный звук попал в трек')&&m.rbk.includes('Против правил'),m.rbk);
// новый план — названия
const h2=boot(file);newUser(h2,'Б');h2.R(`P().genre='Поп';P().role='voc';P().pos={arch:['mage','creator'],face:1,opn:1};flow={name:'Свет',date:add(today(),45),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel()`);
const L=JSON.parse(h2.R(`JSON.stringify(P().tasks.map(t=>t.title))`));const bad=L.filter(t=>{const n=t.replace(/^Рубрика: /,'');return /^Рубрика: /.test(t)&&JSON.parse(h2.R('JSON.stringify(RN379)'))[n]});
T('в новом плане нет старых названий рубрик',!bad.length,bad);T('в новом плане нет «Липсинк под трек», «Mood-ролик: вызвать эмоцию»',!L.some(t=>/^Липсинк под трек$|Mood-ролик: вызвать эмоцию|^Сниппет: фрагмент трека/.test(t)),L.filter(t=>/Липсинк|Mood|Сниппет/.test(t)));
console.log(bugs?'BUGS '+bugs:'ALL OK');process.exit(bugs?1:0);
