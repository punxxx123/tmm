// v311: скаут 10.12 + фактчек 09.12. node w311.js tmm311.html
const {boot,newUser}=require('./harness');const file=process.argv[2]||'tmm311.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+String(i).slice(0,300):''));
const mk=(f,o)=>{const h=boot(f);newUser(h,'Т');h.R(`S.goal=${o.goal||2};P().genre='${o.g||'Поп'}';P().role='${o.role||'voc'}';P().stg=${o.stg==null?2:o.stg};P().pos={arch:${JSON.stringify(o.arch||['lover','creator'])},face:${o.face==null?1:o.face},opn:${o.opn==null?1:o.opn}};flow={name:'А',date:${o.date?`'${o.date}'`:`add(today(),${o.lead||40})`},type:'Сингл',rh:'${o.rh||'w'}',lv:'p',pitch:true,ht:true,vp:${JSON.stringify(o.vp||['TikTok','Instagram'])},rd:{trk:1}};mkRel()`);return h};
const vfs=h=>h.R(`P().tasks.map(t=>t.vf||'')`);
let c={vsel:0,vsel2:0,ovm:0,slip:0,lipf:0},n=0;for(const g of ['Поп','Хип-хоп','Инди','Эстрада','Клубная'])for(const rh of ['w','d','x']){const v=vfs(mk(file,{g,rh}));n++;for(const k in c)if(v.includes(k))c[k]++}
T('новые форматы в планах',c.vsel>0&&c.vsel2>0&&(c.slip>0||c.lipf>0)/*v372: в первом релизе вместо slip — lipf*/,JSON.stringify(c)+' из '+n);
{const o=boot(file);newUser(o,'О');o.R(`S.goal=3;P().genre='Лирический рэп';P().role='voc';P().stg=2;P().brief={wk:'',st:'лирические тексты'};P().pos={arch:['lover','creator'],face:1,opn:1};flow={name:'А',date:add(today(),40),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok'],rd:{trk:1}};mkRel()`);const v=o.R(`P().tasks.filter(t=>t.vf==='openv'||t.vf==='ovm').map(t=>t.vf+'@'+t.date)`);T('сборка куплета после открытого куплета',v.length===2&&v[0].startsWith('openv')&&v[1].split('@')[1]>v[0].split('@')[1],v.join(' '))}
const h=mk(file,{g:'Поп',rh:'x'});const D=h.R(`P().releases[0].date`);const tk=h.R(`P().tasks.filter(t=>/^vsel/.test(t.vf)).map(t=>({vf:t.vf,d:t.date,h:t.hint}))`);
const a=tk.find(t=>t.vf==='vsel'),b=tk.find(t=>t.vf==='vsel2');
if(a&&b)T('голосование раньше итога, оба после релиза (v314)',a.d<b.d&&a.d>D,a.d+' '+b.d+' '+D);else T('голосование есть в плане «Хайп»',!!a,JSON.stringify(tk.map(t=>t.vf)));
if(a)T('честная оговорка',/удали обе задачи/.test(a.h));
T('ступень 0: без голосования',!vfs(mk(file,{g:'Поп',stg:0,rh:'x'})).includes('vsel'));
T('инструменталист: без медленного липсинка',!vfs(mk(file,{g:'Поп',role:'ins',rh:'x'})).includes('slip'));
T('без лица: без медленного липсинка',!vfs(mk(file,{g:'Поп',face:0,rh:'x'})).includes('slip'));
T('подпись сниппета: строчка первой',h.R(`VFH.snip`).includes('первой строкой')&&h.R(`SN3[0]`).includes('первой строкой'));
T('пресейв-видео не тронуто',/Подпись: дата выхода и «пресейв в шапке»\./.test(h.R(`document.documentElement?'':''`)+require('fs').readFileSync(file,'utf8')));
T('реестры',h.R(`['vsel','vsel2','ovm','slip'].every(k=>VFT[k]&&VFH[k]&&VFXD[k]&&VFV[k]&&REFX['vf:'+k]&&csRank({vf:k,title:'x'})===1)`)===true);
T('хуки',h.R(`HKPRE.some(x=>/Боюсь выпускать/.test(x))&&HKPRE.some(x=>/никогда не узнаешь/.test(x))`)===true);
T('клуб: ускоренная версия',h.R(`(()=>{const x={vf:'edits',date:'2026-12-20',hint:'h',title:'Э'};gTip(x,'club');return x.hint})()`).includes('ускоренную'));
T('эстрада: новогодний переход',h.R(`(()=>{const x={vf:'trans',date:'2026-12-28',hint:'h',title:'П'};gTip(x,'estr');return x.hint})()`).includes('курантов')&&!h.R(`(()=>{const x={vf:'trans',date:'2026-06-28',hint:'h',title:'П'};gTip(x,'estr');return x.hint})()`).includes('курантов'));
const ny=mk(file,{g:'Поп',date:'2026-12-26',rh:'w'});T('сезонный хук в дне релиза (26.12)',ny.R(`P().tasks.some(t=>t.date==='2026-12-26'&&/Последнее, что я выпускаю в 2026-м/.test(t.hint||''))`)===true);
const su=mk(file,{g:'Поп',lead:40});T('летом без сезонного хука',su.R(`P().tasks.some(t=>/Сезонный хук/.test(t.hint||''))`)===false||!/^(12-2|12-3|01-0)/.test(su.R(`P().releases[0].date.slice(5)`)));
const fc=require('fs').readFileSync(file,'utf8');T('фактчек: донат, мерч, история',fc.includes('кнопку «Донат» в карточке Яндекс Музыки')&&fc.includes('раздел «Мерч»')&&fc.includes('«Поделиться» → в историю'));
const m=boot(file);newUser(m,'М');m.R(`S.m311=0;P().tasks=[{id:'a',vf:'snip',title:'Сниппет',date:add(today(),3),hint:'x\\nПодпись: дата выхода и «пресейв в шапке».'},{id:'b',title:'Фан-клуб по подписке 💰 (по желанию)',date:add(today(),3),hint:'Что сделать: ... Условия подключения проверь в настройках площадки.\\nПотом'},{id:'c',title:'Мерч малым тиражом 💰 (по желанию)',date:add(today(),3),hint:'Потом: продавай на концертах и через «Товары» сообщества.'},{id:'d',vf:'snip',done:1,title:'Сниппет',date:add(today(),-3),hint:'Подпись: дата выхода и «пресейв в шапке».'}];mig311()`);
const mh=m.R(`P().tasks.map(t=>t.hint)`);T('миграция: подпись',/первой строкой/.test(mh[0]));T('миграция: донат',/Донат/.test(mh[1]));T('миграция: мерч',/VK Музыки/.test(mh[2]));T('миграция: выполненное не тронуто',!/первой строкой/.test(mh[3]));
T('WNV ≥ 311',m.R(`WNV`)>=311);
console.log(out.join('\n'));console.log(out.some(x=>x.startsWith('BUG'))?'\nЕСТЬ ОШИБКИ':'\nВСЁ ОК: '+out.length);
