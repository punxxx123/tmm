// v275: три формата из трендов 19.11, новые хуки, «Поймай бит», «Второй год». node tr275.js tmm.html
const {boot,newUser,mkRel}=require('./harness');const file=process.argv[2]||'tmm.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+String(i).slice(0,300):''));
const safe=(n,f)=>{try{f()}catch(e){T(n,false,'исключение: '+e.message)}};
function plan(o){const h=boot(file);newUser(h,'Т');h.R(`P().role='${o.role||'voc'}';P().genre='${o.g}';P().stg=${o.stg==null?2:o.stg};P().pos=Object.assign(P().pos||{},{arch:['sage','lover'],face:${o.face==null?1:o.face}})`);mkRel(h,'Трек',o.lead||40,['TikTok','ВК']);
 const ts=JSON.parse(h.R('JSON.stringify(P().tasks.map(t=>({id:t.id,title:t.title,vf:t.vf,date:t.date,hint:t.hint})))'));return {h,ts}}
const txt=(h,id)=>{h.R(`taskOpen('${id}')`);const m=String(h.R('mod')).replace(/<[^>]+>/g,' ');h.R("mod=''");return m};
safe('рэп',()=>{const {h,ts}=plan({g:'рэп'});const sk=ts.find(t=>t.vf==='skit'),vo=ts.find(t=>t.vf==='vote');T('рэп: есть «Скетч → трек»',!!sk);T('рэп: есть голосование за демо',!!vo);T('рэп: сериала нет',!ts.some(t=>t.vf==='ser'));
 if(sk){const m=txt(h,sk.id);T('окно скетча без ошибок и undefined',!/undefined|NaN/.test(m)&&/Что получится|Как сделать/.test(m))}
 if(vo)T('голосование: честное условие',/удали задачу/.test(vo.hint))});
safe('поп',()=>{const {h,ts}=plan({g:'поп'});const se=ts.find(t=>t.vf==='ser');T('поп: сериал «Часть 1/3» за 12 дней',!!se&&/Часть 1\/3/.test(se.title),se&&se.date);if(se){const m=txt(h,se.id);T('окно сериала без undefined',!/undefined|NaN/.test(m))}});
safe('короткий срок',()=>{const {ts}=plan({g:'поп',lead:8});T('до релиза 8 дней — сериала нет',!ts.some(t=>t.vf==='ser'))});
safe('старт с нуля',()=>{const {ts}=plan({g:'поп',stg:0});T('ступень 0: нет голосования и сериала',!ts.some(t=>t.vf==='vote'||t.vf==='ser'))});
safe('без лица',()=>{const {h,ts}=plan({g:'рэп',face:0});const all=ts.filter(t=>['skit','vote','ser'].includes(t.vf)).map(t=>txt(h,t.id)).join('\n');T('без лица: нет «в камеру» и «ты молча смотришь»',!/в камеру|Ты молча смотришь/.test(all))});
safe('инструменталист',()=>{const {h,ts}=plan({g:'рэп',role:'ins'});const sk=ts.find(t=>t.vf==='skit');T('ins: скетч без строчек и припева',!!sk&&!/строчк|припев/i.test(sk.hint),sk&&sk.hint)});
safe('клубное',()=>{const {ts}=plan({g:'фонк'});T('клубное: скетча нет',!ts.some(t=>t.vf==='skit'))});
const s=require('fs').readFileSync(file,'utf8');
T('хуки: новые в HKPRE и HKPOST',/Часть 1\/3: как я чуть не удалил/.test(s)&&/Кажется, она правда не вернётся/.test(s));
T('танец: «Поймай бит»',/Поймай бит/.test(s));
safe('второй год',()=>{const h=boot(file);newUser(h,'Д');h.R(`P().genre='поп'`);for(let i=0;i<11;i++){mkRel(h,'Т'+i,40+i*30)}
 const n0=+h.R(`P().tasks.filter(t=>/🔁 Второй год/.test(t.hint||'')).length`);T('первые 11 релизов — без «Второй год»',n0===0,n0);
 mkRel(h,'Т12',40+11*30);const n1=+h.R(`P().tasks.filter(t=>/🔁 Второй год/.test(t.hint||'')).length`);T('12-й релиз: 5 задач с «Второй год»',n1===5,n1);
 mkRel(h,'Т13',40+12*30);const a=JSON.parse(h.R(`JSON.stringify(P().tasks.map(t=>(t.hint||'').match(/🔁 Второй год: (.*)/)).filter(Boolean).map(m=>m[1]))`));T('13-й: заходы не повторяются',a.length===10&&new Set(a).size===10,a.length+'/'+new Set(a).size)});
safe('старый профиль',()=>{const h=boot(file);newUser(h,'Г');h.R(`P().releases.push({id:'x1',name:'Старый',date:add(today(),-400),type:'Сингл',vp:['ВК']})`);mkRel(h,'Новый',40);const n=+h.R(`P().tasks.filter(t=>/🔁 Второй год/.test(t.hint||'')).length`);T('первый релиз год назад — тоже «Второй год»',n===5,n)});
T('«Что нового» 275',/const WNV=275/.test(s));
console.log(out.join('\n'));console.log(out.some(x=>x.startsWith('BUG'))?'\nЕСТЬ ОШИБКИ':'\nВСЁ ОК: '+out.length);
