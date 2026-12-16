// v376: 9 форматов из разбора IMBA в контент-плане. node w376.js tmm.html (дата зафиксирована 16.12.2026: праздничные ролики сдвигают форматы)
const {boot,newUser}=require('./harness');const file=process.argv[2];let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(0,300))}};
function plan(o){const h=boot(file,{offsetMs:new Date('2026-12-16T12:00:00+03:00')-Date.now()});newUser(h,'А');h.R(`S.goal=2;P().genre='${o.g||'Поп'}';P().role='${o.role||'voc'}';P().stg=2;P().pos={arch:['lover','creator'],face:${o.nf?0:1},opn:1};`+(o.prev?`P().releases.push({id:'p0',name:'Раньше',date:add(today(),5),type:'Сингл'});`:'')+`flow={name:'Свет',date:add(today(),${o.d||45}),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel()`);
 return JSON.parse(h.R(`JSON.stringify((()=>{const r=P().releases.find(x=>x.name==='Свет'),D=r.date;return P().tasks.filter(t=>t.rid===r.id).map(t=>({vf:t.vf||'',ti:t.title,h:t.hint||'',dd:Math.round((new Date(t.date)-new Date(D))/864e5)}))})())`))}
const has=(L,v)=>L.some(t=>t.vf===v);
const a=plan({}),b=plan({prev:1});
T('первый релиз: «Почему я начал(а)», speed up, сплит-экран; без плейлиста и прохожих',has(a,'why')&&has(a,'spd')&&has(a,'split')&&!has(a,'plist')&&!has(a,'busk')&&!has(a,'never'),a.filter(t=>/^(why|spd|split|plist|busk|never)$/.test(t.vf)).map(t=>t.vf));
T('второй релиз: «Одна вещь…», плейлист, перед прохожими; без speed up и «Почему»',has(b,'never')&&has(b,'plist')&&has(b,'busk')&&!has(b,'spd')&&!has(b,'why'),b.filter(t=>/^(why|spd|split|plist|busk|never)$/.test(t.vf)).map(t=>t.vf));
const cd=a.find(t=>t.vf==='cdown');T('пресейв-отсчёт стал «Обратный отсчёт — 3 дня» с подсказкой про студию',cd&&/^Пресейв: обратный отсчёт — 3 дня/.test(cd.ti)&&/Сделать в ТММ/.test(cd.h)&&cd.dd<0,JSON.stringify(cd));
T('старой «Пресейв: обратный отсчёт в сторис» нет',!a.some(t=>/обратный отсчёт в сторис|видео-отсчёт/.test(t.ti)),'');
const tn=a.find(t=>t.vf==='tname');T('«Выбери название трека» — за 3+ недели до выхода',tn&&tn.dd<=-21,JSON.stringify(tn&&tn.dd));
const s36=plan({d:20});T('короткий план (20 дней): «Выбери название» не ставится',!has(s36,'tname'),'');
const bk=a.filter(t=>t.vf==='back'&&t.dd>0);T('сплит-экран вместо бэкстейджа после выхода',has(a,'split')&&!bk.length,bk.length);
const sp=a.find(t=>t.vf==='spd');T('speed up — после выхода',sp&&sp.dd>0,sp&&sp.dd);
const nf=plan({nf:1,prev:1});T('«без лица»: прохожих нет, «Одна вещь…» голосом за кадром',!has(nf,'busk')&&/голосом за кадром/.test((nf.find(t=>t.vf==='never')||{}).h||''),'');
const el=plan({role:'el',g:'Электроника'}),el2=plan({role:'el',g:'Электроника',prev:1});T('электроника: «Угадай жанр» в первом, «Бит по заявке» во втором релизе; без прохожих',el.some(t=>t.vf==='guess'&&/жанр/.test(t.ti))&&el2.some(t=>t.vf==='req'&&/^Бит по заявке/.test(t.ti))&&!has(el2,'busk'),el.concat(el2).filter(t=>/guess|req|busk/.test(t.vf)).map(t=>t.ti));
const ins2=plan({role:'ins',g:'Инди',prev:1});T('инструменталист: «Играю трек перед прохожими»',ins2.some(t=>t.vf==='busk'&&/^Играю/.test(t.ti)),'');
const bu=b.find(t=>t.vf==='busk');T('прохожие: согласие и где нельзя выступать',bu&&/Согласие/.test(bu.h)&&/метро/.test(bu.h),'');
T('вокалисту нет «Угадай» и «по заявке»',!has(a,'guess')&&!has(b,'req'),'');
const all=a.concat(b);T('тексты без «undefined» и двойных пробелов',!all.some(t=>/undefined|  /.test(t.h+t.ti)),all.filter(t=>/undefined|  /.test(t.h+t.ti)).map(t=>t.ti));
console.log(bugs?'BUGS '+bugs:'ALL OK');process.exit(bugs?1:0);
