// v378: форматы × позиционирование. node w378.js tmm.html [--table] (дата зафиксирована 16.12.2026: праздничные ролики сдвигают форматы)
const {boot,newUser}=require('./harness');const file=process.argv[2],TAB=process.argv.includes('--table');let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(0,400))}};
const AR=['mage','creator','lover','seeker','hero','rebel','buddy','innocent','sage','caregiver','jester','ruler'];
function plan(o){const h=boot(file,{offsetMs:new Date('2026-12-16T12:00:00+03:00')-Date.now()});newUser(h,'А');h.R(`S.goal=2;P().genre='${o.g||'Поп'}';P().role='${o.role||'voc'}';P().stg=${o.stg==null?2:o.stg};P().f50=${o.stg===0?0:1};P().brief=Object.assign(P().brief||{},{hum:'${o.hum||'иногда'}',age:${JSON.stringify(o.age||['18–24'])}});P().pos={arch:${JSON.stringify(o.arch||['buddy'])},face:${o.nf?0:1},opn:${o.opn0?0:1},sing:${o.sing0?0:1}};`+(o.prev?`P().releases.push({id:'p0',name:'Раньше',date:add(today(),5),type:'Сингл'});`:'')+`flow={name:'Свет',date:add(today(),${o.d||45}),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel()`);
 const L=JSON.parse(h.R(`JSON.stringify((()=>{const r=P().releases.find(x=>x.name==='Свет');return P().tasks.filter(t=>t.rid===r.id).map(t=>({vf:t.vf||'',ti:t.title,h:t.hint||''}))})())`));L.h=h;return L}
const has=(L,v)=>L.some(t=>t.vf===v),get=(L,v)=>L.find(t=>t.vf===v);
// 1. прохожие
const bm=plan({arch:['mage'],prev:1}),bms=plan({arch:['mage','rebel'],prev:1}),bsa=plan({arch:['sage'],prev:1}),bsg=plan({sing0:1,prev:1}),bcl=plan({g:'Хаус',prev:1});
T('прохожие: Маг (и Маг+Мудрец) — нет; Маг+Бунтарь — да, тон Мага (сумерки, без лишних слов)',!has(bm,'busk')&&has(bms,'busk')&&/Тон: таинственно/.test(get(bms,'busk').h),[has(bm,'busk'),has(bms,'busk')]);
T('прохожие: Мудрец — тихий тон',has(bsa,'busk')&&/набережная/.test(get(bsa,'busk').h)&&/Тон: тихо/.test(get(bsa,'busk').h),get(bsa,'busk')&&get(bsa,'busk').h);
T('прохожие: «не пою вживую» и клубная — нет',!has(bsg,'busk')&&!has(bcl,'busk'),'');
// 2. по архетипам: подписи разные и подставлены
const why={},nev={},pl={},bk={};for(const a of AR){const L=plan({arch:[a]}),L2=plan({arch:[a],prev:1});why[a]=(get(L,'why')||{}).h||'';nev[a]=(get(L2,'never')||{}).h||'';pl[a]=(get(L2,'plist')||{}).h||'';bk[a]=(get(L2,'busk')||{}).h||''}
T('«Почему я начал(а)»: у каждого архетипа свой пример и вопрос',AR.every(a=>/Например: /.test(why[a])&&!/А ты помнишь, с чего начал/.test(why[a]))&&new Set(AR.map(a=>why[a])).size===12,AR.filter(a=>!/Например/.test(why[a])));
T('«Одна вещь…»: у каждого архетипа свой пример',AR.every(a=>/Например: /.test(nev[a]))&&new Set(AR.map(a=>nev[a])).size===12,AR.filter(a=>!/Например/.test(nev[a])));
T('«Мой плейлист для…»: задача под архетип',AR.every(a=>/например, плейлист /.test(pl[a]))&&new Set(AR.map(a=>pl[a])).size===12,AR.filter(a=>!/например, плейлист/.test(pl[a])));
T('«Перед прохожими»: тон под архетип (кроме Мага)',AR.filter(a=>a!=='mage').every(a=>/\nТон: /.test(bk[a]))&&!bk.mage,AR.filter(a=>a!=='mage'&&!/Тон:/.test(bk[a])));
// 3. закрытые и без юмора
const op=plan({opn0:1});T('«только музыку»: нет «Почему я начал», нет «Днём я…»',!has(op,'why')&&!has(op,'day'),op.filter(t=>/why|day/.test(t.vf)).map(t=>t.vf));
const hn=plan({arch:['sage'],hum:'нет'});T('без юмора: нет скетча и «Делаю вид…», сплит — «Кадр / что за кадром»',!has(hn,'skit')&&!has(hn,'nch')&&/Кадр \/ что за кадром/.test((get(hn,'split')||{}).h||''),hn.filter(t=>/skit|nch|split/.test(t.vf)).map(t=>t.vf+':'+t.h.slice(-60)));
const hj=plan({arch:['jester'],hum:'да'});T('Шут с юмором: сплит — «Ожидание / как снимали»',/Ожидание \/ как снимали/.test((get(hj,'split')||{}).h||''),'');
const mg=plan({arch:['mage'],hum:'иногда'});T('Маг: сплит не ставится (загадка)',!has(mg,'split'),'');
// 4. танец
const dz=[];for(const a of ['sage','mage','ruler']){const L=plan({arch:[a],g:'Поп'});if(has(L,'dance'))dz.push(a)}const old=plan({age:['35+']});T('танец: Мудрецу, Магу, Правителю без юмора и аудитории 35+ — mood-ролик',!dz.length&&!has(old,'dance')&&!has(old,'spd'),dz);
// 5. эстрада, нулевая ступень
const es=plan({g:'Эстрада'});T('эстрада: без speed up',!has(es,'spd'),'');
const z=plan({stg:0,role:'el',g:'Электроника'});T('ступень «с нуля»: без «Выбери название», «Угадай»',!has(z,'tname')&&!has(z,'guess'),z.filter(t=>/tname|guess|req/.test(t.vf)).map(t=>t.vf));
// 6. смена архетипа пересчитывает тон у стоящих задач
{const L=plan({arch:['rebel'],prev:1}),h=L.h;const n=h.R(`(()=>{P().pos.arch=['lover'];render();const t=P().tasks.find(x=>x.vf==='busk');return t?t.hint:''})()`);T('смена архетипа: подпись «прохожих» пересчиталась',/Кто остановился — тот понял/.test(n),n.slice(-200))}
{const he=plan({arch:['hero']}),lo=plan({arch:['lover']}),cg=plan({arch:['caregiver']});T('«Липсинк с фразой»: примеры фраз под архетип (Герой — свои, Любовник — про переписку)',/встаёт после каждого/.test((get(he,'lipf')||{}).h||'')&&/сообщение прочитано/.test((get(lo,'lipf')||{}).h||''),[(get(he,'lipf')||{}).h,(get(lo,'lipf')||{}).h].map(x=>(x||'').slice(-200)));
 T('«Делаю вид, что мне всё равно»: Заботливому без юмора — нет',!has(cg,'nch'),'')}
// 7. всё без «undefined»
let und=[];for(const a of AR)for(const hum of ['да','нет'])for(const prev of [0,1]){const L=plan({arch:[a],hum,prev});L.forEach(t=>{if(/undefined|%v|%V/.test(t.h+t.ti))und.push(a+':'+t.vf)})}T('тексты без «undefined» и заготовок %v',!und.length,und.slice(0,10));
if(TAB){const F=['busk','why','never','plist','spd','split','tname','skit','nch','day','dance','mood','bok','soft','react'];console.log('\nархетип(юмор иногда) — формат: есть в 1-м/2-м релизе');for(const a of AR){const a1=plan({arch:[a]}),a2=plan({arch:[a],prev:1});console.log(a.padEnd(10),F.map(v=>v+':'+(has(a1,v)?1:0)+(has(a2,v)?1:0)).join(' '))}}
console.log(bugs?'BUGS '+bugs:'ALL OK');process.exit(bugs?1:0);
