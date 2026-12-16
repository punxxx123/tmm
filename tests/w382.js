// v382: гайд Горячих — «без лица»: эдиты/лирик через день; тест хука — другая подача; аномалия; ER; договор и концерты; «спрашивали трек». node w382.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2];let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(0,400))}};
const OFF=new Date('2026-12-16T12:00:00+03:00')-Date.now();
function mk(o){const h=boot(file,{offsetMs:OFF});newUser(h,'А');h.R(`S.goal=2;P().genre='${o.g||'Поп'}';P().role='${o.role||'voc'}';P().stg=2;P().pos={arch:['lover','creator'],face:${o.nf?0:1},opn:1};flow={name:'Свет',date:add(today(),${o.d||45}),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel();render()`);return h}
function plan(h){return JSON.parse(h.R(`JSON.stringify((()=>{const r=P().releases.find(x=>x.name==='Свет'),D=r.date;return {D,t0:today(),cap:CAPN(),L:P().tasks.filter(t=>t.rid===r.id).map(t=>({vf:t.vf||'',ti:t.title,date:t.date,h:t.hint||'',ty:t.type,rb:t.rbb||'',nf:!!t.nf382}))}})())`))}
const add=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
for(const g of ['Поп','Рэп','Рок']){const h=mk({nf:1,g}),P=plan(h),L=P.L,s1=L.filter(t=>t.vf==='snip').map(t=>t.date).sort()[0];
 const EL=L.filter(t=>t.vf==='edits'||t.vf==='lyric');let miss=[];for(let d=add(P.D,1);d<=add(P.D,16);d=add(d,2)){if(!EL.some(t=>t.date===d||t.date===add(d,1)||t.date===add(d,-1)))miss.push(d)}
 const preN=EL.filter(t=>t.date>=s1&&t.date<P.D).length;
 T(`без лица (${g}): после выхода эдит или лирик-видео примерно через день, до выхода — не меньше 4`,miss.length<=1&&preN>=4,'пропуски '+miss.join(',')+' · до выхода '+preN+' · всего '+EL.length);
 T(`без лица (${g}): эдиты до релиза, лирик-видео и эдиты после`,EL.some(t=>t.vf==='edits'&&t.date<P.D)&&EL.some(t=>t.vf==='lyric'&&t.date>P.D)&&EL.some(t=>t.vf==='edits'&&t.date>P.D),EL.map(t=>t.vf+t.date).join(' '));
 const cnt={};L.forEach(t=>{if(t.date>P.t0&&t.date!==P.D)cnt[t.date]=(cnt[t.date]||0)+1});const over=Object.keys(cnt).filter(d=>cnt[d]>P.cap+1);
 T(`без лица (${g}): дни не перегружены (не больше цели+1)`,!over.length,over.map(d=>d+':'+cnt[d]).join(','));
 T(`без лица (${g}): у задач подсказка «главная подача»`,L.filter(t=>t.nf).every(t=>/главная подача/.test(t.h)),'');
 const pr=L.filter(t=>t.rb==='proc'||/^Рубрика: /.test(t.ti)&&t.rb==='proc').length;T(`без лица (${g}): рубрики «Процесс» на месте`,pr>=4,pr)}
{const h=mk({nf:0}),L=plan(h).L;T('с лицом: план без «главной подачи» эдитов',!L.some(t=>t.nf),L.filter(t=>t.nf).length);
 const h3=L.find(t=>/^Тест хука 3\/3/.test(t.ti));T('тест хука 3/3: совет снять победивший кусок в другой подаче',h3&&/в другой подаче: под гитару/.test(h3.h),h3&&h3.h);
 const i7=L.find(t=>/^Итоги через 7 дней/.test(t.ti));T('«Итоги через 7 дней»: строка про ER',i7&&/ER релиза/.test(i7.h),i7&&i7.h);
 T('гайд теста хука: шаг про подачу',/другой подаче/.test(h.R('GD.vf_hookt?JSON.stringify(GD.vf_hookt):JSON.stringify(GD)')),'')}
{const h=mk({nf:0});
 const tip=h.R(`(()=>{const p=P(),t0=today();p.tasks=p.tasks.filter(t=>!t.rid);for(let i=0;i<8;i++)p.tasks.push({id:'v'+i,title:'Ролик '+i,type:'video',done:true,dd:add(t0,-20+i*2),date:add(t0,-20+i*2),link:'https://www.tiktok.com/@a/video/'+i,m:{v:i===7?9000:300+i*10,mt:add(t0,-18+i*2),ag:2}});return JSON.stringify(stTips(p).map(x=>x.txt))})()`);
 T('аномалия: ролик в 10+ раз выше — совет «не реклама, а ещё ролики на этот кусок»',/🔥 Ролик «Ролик 7» набрал в \d+ раз/.test(tip)&&/Рекламу пока не покупай/.test(tip),tip.slice(0,300));
 const tip2=h.R(`(()=>{const p=P();const t=p.tasks.find(x=>x.id==='v7');t.m.v=1100;t.m.ask=1;return JSON.stringify(stTips(p).map(x=>x.txt))})()`);
 T('аномалия: в 3+ раза и спрашивали трек — тоже сигнал',/спрашивали трек/.test(tip2),tip2.slice(0,200));
 const tip3=h.R(`(()=>{const p=P();const t=p.tasks.find(x=>x.id==='v7');t.m.v=1100;delete t.m.ask;return JSON.stringify(stTips(p).map(x=>x.txt))})()`);
 T('аномалия: в 3 раза без вопросов — не сигнал',!/^\["🔥 Ролик/.test(tip3),tip3.slice(0,200));
 T('ввод просмотров: галочка «спрашивали трек»',/id="ma_v1"/.test(h.R(`msItem(P().tasks.find(x=>x.id==='v1'))`)),'');
 T('карточка ролика: отметка «спрашивали трек»',/В комментариях спрашивали трек/.test(h.R(`(()=>{const t=P().tasks.find(x=>x.id==='v1');t.m.ask=1;return msView(t)})()`)),'');}
{const h=mk({nf:0,d:-10});const html=h.R(`(()=>{const r=P().releases.find(x=>x.name==='Свет');relV=r.id;r.er={vk:{l:5000,a:2000},ya:{l:800,a:60}};return relDet(P())})()`);
 T('ER: карточка у вышедшего релиза',/ER релиза/.test(html)&&/ER 40,0%<\/b> — очень сильно/.test(html)&&/ER 7,5%<\/b> — слабо/.test(html)&&/Меньше 1 000 прослушиваний/.test(html),html.slice(html.indexOf('ER релиза'),html.indexOf('ER релиза')+600));
 const h2=mk({nf:0,d:20});T('ER: у будущего релиза карточки нет',!/ER релиза/.test(h2.R(`(()=>{relV=P().releases.find(x=>x.name==='Свет').id;return relDet(P())})()`)),'');}
{const h=mk({nf:0});const g=h.R(`(()=>{sub='gig';return subV(P())})()`),o=h.R(`(()=>{sub='off';P().offers=[];return subV(P())})()`);
 T('«Концерты, лейблы и демо»: 9 городов и гайды ИМИ',(g.match(/gde-vystupit-diy-muzykantu-v-/g)||[]).length===9&&/promopack/.test(g)&&/85-labels/.test(g)&&/how-to-send-a-demo/.test(g),g.slice(0,200));
 T('«Предложения»: 5 вопросов к договору и кто есть кто',/5 вопросов к договору/.test(o)&&/Агрегатор или дистрибьютор/.test(o)&&/Выход\./.test(o),'');
 T('«Инструменты»: пункт «Концерты, лейблы и демо»',/Концерты, лейблы и демо/.test(h.R(`(()=>{sub=null;pgr='tool';return pgV(P())})()`)),'');
 T('реклама: не на старте',/только на то, что уже растёт само/.test(h.R('RESC'))&&!/холодной аудитории/.test(h.R('RESC')),'');
 T('WNV 382',+h.R('WNV')>=382,'')}
console.log(bugs?'BUGS '+bugs:'ALL OK')
