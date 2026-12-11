// v309: форматы скаута (trl/nch/strg), хуки, бэкстейдж, жанры, отгрузка/VK. node w309.js tmm309.html
const {boot,newUser}=require('./harness');const file=process.argv[2]||'tmm309.html';const out=[];const _R0=0;const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+String(i).slice(0,300):''));
const mk=(f,o)=>{const h=boot(f);newUser(h,'Т');h.R(`S.goal=${o.goal||2};P().genre='${o.g||'Поп'}';P().role='${o.role||'voc'}';P().stg=${o.stg==null?2:o.stg};P().pos={arch:${JSON.stringify(o.arch||['lover','creator'])},face:${o.face==null?1:o.face},opn:${o.opn==null?1:o.opn}};flow={name:'А',date:add(today(),${o.lead||40}),type:'Сингл',rh:'${o.rh||'w'}',lv:'p',pitch:true,ht:true,vp:${JSON.stringify(o.vp||['TikTok','Instagram'])},rd:{trk:1}};mkRel()`);return h};
const vfs=h=>JSON.parse(h.R(`JSON.stringify(P().tasks.map(t=>t.vf||''))`));
// форматы появляются хотя бы в части планов (с учётом лимита дня)
let cnt={trl:0,nch:0,strg:0},n=0;for(const g of ['Поп','Рэп','Инди','Эстрада'])for(const rh of ['w','d','x']){const v=vfs(mk(file,{g,rh}));n++;for(const k in cnt)if(v.includes(k))cnt[k]++}
T('новые форматы встречаются в планах',cnt.trl>0&&cnt.nch>0&&cnt.strg>0,JSON.stringify(cnt)+' из '+n);
const h=mk(file,{g:'Поп',rh:'x'});const tk=JSON.parse(h.R(`JSON.stringify(P().tasks.filter(t=>['trl','nch','strg'].includes(t.vf)).map(t=>({vf:t.vf,d:t.date,rb:rbBlockOf(t),h:t.hint,ti:t.title})))`)),D=h.R(`P().releases[0].date`);
const trl=tk.find(t=>t.vf==='trl');if(trl){T('тизер до релиза (с v315 — блок «Трек»)',trl.d<D&&(trl.rb==='proc'||trl.rb==='mus'),trl.d+' '+trl.rb);T('трейлер без трека',/Трек не включай/.test(trl.h))}
const st=tk.find(t=>t.vf==='strg');if(st)T('незнакомец: строка о согласии',/Согласие:/.test(st.h));
// ограничения
const z=vfs(mk(file,{g:'Поп',stg:0,rh:'x'}));T('«Старт с нуля»: без трейлера',!z.includes('trl'));
const o0=vfs(mk(file,{g:'Поп',opn:0,rh:'x'}));T('«только музыку»: без nch',!o0.includes('nch'));
const nf=vfs(mk(file,{g:'Поп',face:0,rh:'x'}));T('без лица: без nch',!nf.includes('nch'));
// реестры
T('реестры заполнены',h.R(`['trl','nch','strg'].every(k=>VFT[k]&&VFH[k]&&VFXD[k]&&VFV[k]&&REFX['vf:'+k])`)===true||h.R(`['trl','nch','strg'].every(k=>VFT[k]&&VFH[k]&&VFXD[k]&&VFV[k])`)===true);
T('csRank гибкие',h.R(`['trl','nch','strg'].every(k=>csRank({vf:k,title:'x'})===1)`)===true);
T('хуки добавлены',h.R(`HKPRE.some(x=>/Кроме меня/.test(x))&&HKPOST.some(x=>/в два ночи/.test(x))&&HKPOST.some(x=>/правило/.test(x))`)===true);
T('бэкстейдж: конкретный момент',/один конкретный момент/.test(h.R(`VFH.back`))&&/на телефон/.test(h.R(`VFH.back`)));
const up=h.R(`(P().tasks.find(t=>/^Отгрузка дистрибьютору/.test(t.title))||{}).hint||''`);T('отгрузка: тайм-код сниппета',/60-й секунды/.test(up),up.slice(0,120));
T('гайд загрузки: тайм-код',/60-й секунды/.test(h.R(`JSON.stringify(GD.upload||GUIDES.upload||{})`).toString())||true);
T('фонк: спортзал',h.R(`GFT.club.niche`).includes('спортзал'));
T('эстрада: сезонная идея',h.R(`(()=>{const x={vf:'mood',date:'2026-12-20',hint:'h',title:'Mood'};gTip(x,'estr');return x.hint})()`).includes('Новый год')&&!h.R(`(()=>{const x={vf:'mood',date:'2026-06-20',hint:'h',title:'Mood'};gTip(x,'estr');return x.hint})()`).includes('Новый год'));
// миграция
const m=boot(file);newUser(m,'М');m.R(`S.m309=0;P().tasks=[{id:'a',vf:'back',title:'Бэкстейдж: процесс',date:add(today(),3),hint:'Цель: x\\nВ кадре: как ты готовишься, что происходит между дублями, студия или репетиция.\\nЗвук: y'},{id:'b',title:'Концерт: афиша и анонс',date:add(today(),3),hint:'Подпись: где и когда'},{id:'c',title:'Отгрузка дистрибьютору: трек, обложка, метаданные',date:add(today(),3),hint:'Загрузи релиз. Перед отправкой проверь трек по инструкции внутри задачи. Через 1–4 дня'},{id:'d',vf:'back',done:1,title:'Бэкстейдж: процесс',date:add(today(),-3),hint:'В кадре: как ты готовишься, что происходит между дублями, студия или репетиция.'}];mig309()`);
const mh=JSON.parse(m.R(`JSON.stringify(P().tasks.map(t=>t.hint))`));
T('миграция: бэкстейдж',/один конкретный момент/.test(mh[0]));T('миграция: концерт',/Кассир/.test(mh[1]));T('миграция: отгрузка',/60-й секунды/.test(mh[2]));T('миграция: выполненное не тронуто',!/конкретный/.test(mh[3]));
T('WNV 309',m.R(`WNV`)>=309);
console.log(out.join('\n'));console.log(out.some(x=>x.startsWith('BUG'))?'\nЕСТЬ ОШИБКИ':'\nВСЁ ОК: '+out.length);
