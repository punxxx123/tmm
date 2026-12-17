// v397: форматы скаута трендов 17.12 + строчка для поиска + факты площадок 16.12. node w397.js tmm.html (дата зафиксирована 17.12.2026)
const {boot,newUser}=require('./harness');const file=process.argv[2];let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(0,300))}};
const off=()=>({offsetMs:new Date('2026-12-17T12:00:00+03:00')-Date.now()});
function plan(o){const h=boot(file,off());newUser(h,'А');h.R(`S.goal=2;P().genre='${o.g||'Поп'}';P().role='${o.role||'voc'}';P().stg=2;P().pos={arch:['lover','creator'],face:${o.nf?0:1},opn:1};`+(o.prev?`P().releases.push({id:'p0',name:'Раньше',date:add(today(),5),type:'Сингл'});`:'')+`flow={name:'Свет',date:add(today(),${o.d||45}),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel()`);
 const L=JSON.parse(h.R(`JSON.stringify((()=>{const r=P().releases.find(x=>x.name==='Свет'),D=r.date;return P().tasks.filter(t=>t.rid===r.id).map(t=>({vf:t.vf||'',ti:t.title,h:t.hint||'',d:t.date,dd:Math.round((new Date(t.date)-new Date(D))/864e5)}))})())`));L.h=h;return L}
const has=(L,v)=>L.some(t=>t.vf===v),g=(L,v)=>L.find(t=>t.vf===v);
const pop1=plan({}),pop2=plan({prev:1}),rap1=plan({g:'Рэп'}),rap2=plan({g:'Рэп',prev:1}),club=plan({g:'Фонк',d:60}),hol=plan({g:'Рок',d:10}),nfR=plan({g:'Рэп',nf:1});
T('поп, первый релиз: «Поездка», без «Минуса»',has(pop1,'ride')&&!has(pop1,'nost'),pop1.filter(t=>/nost|frz|ride/.test(t.vf)).map(t=>t.vf));
T('поп, второй релиз: «Минус для воспоминаний» после выхода, без «Поездки»',has(pop2,'nost')&&!has(pop2,'ride')&&g(pop2,'nost').dd>=1,pop2.filter(t=>/nost|frz|ride/.test(t.vf)).map(t=>t.vf+t.dd));
T('рэп: «Поездка» за неделю до выхода, «Минуса» нет',has(rap1,'ride')&&g(rap1,'ride').dd<0&&g(rap1,'ride').dd>=-7&&!has(rap2,'nost')&&!has(rap1,'nost'),JSON.stringify(g(rap1,'ride')));
T('рэп без праздников: «Замри на дропе» нет',!has(rap1,'frz')&&!has(rap2,'frz'),'');
const fz=g(club,'frz');T('фонк: «Замри на дропе» после выхода',fz&&fz.dd>0&&fz.dd<=21&&/^Замри на дропе: игра под трек$/.test(fz.ti),JSON.stringify(fz));
const fh=g(hol,'frz');T('рок, выход 27.12: «Замри на дропе» на праздниках (20.12–10.01)',fh&&/на праздниках/.test(fh.ti)&&/праздничный стол/.test(fh.h)&&(fh.d.slice(5)>='12-20'||fh.d.slice(5)<='01-10'),JSON.stringify(fh&&[fh.ti,fh.d]));
T('без лица: «Поездки» нет (нужны лица в кадре)',!has(nfR,'ride'),'');
T('«Поездка»: безопасность и строчка для поиска',/трезвый водитель/.test(g(rap1,'ride').h)&&/Найди по строчке/.test(g(rap1,'ride').h),g(rap1,'ride').h);
const sn=pop1.filter(t=>t.vf==='snip'||/^Сниппет/.test(t.ti));T('во всех сниппетах — строчка для поиска',sn.length&&sn.every(t=>/Найди по строчке: «…»/.test(t.h)&&(t.h.match(/Найди по строчке/g)||[]).length===1),sn.map(t=>t.ti));
const ps=pop1.find(t=>/^Создай пресейв/.test(t.ti)),sh=pop1.find(t=>/^Отгрузка дистрибьютору/.test(t.ti)),d7=pop1.find(t=>/^Итоги через 7 дней/.test(t.ti));
T('пресейв: свой пресейв VK Музыки',ps&&/В VK Музыке свой пресейв/.test(ps.h),ps&&ps.h);
T('отгрузка: спросить дистрибьютора про пресейв в VK Музыке',sh&&/открыть пресейв в VK Музыке/.test(sh.h),sh&&sh.h);
T('итоги через 7 дней: «Сканер» BandLink',d7&&/«Сканер»/.test(d7.h),d7&&d7.h);
{const h=pop1.h;const yr=h.R("(P().tasks.find(t=>/^Итоги года/.test(t.title))||{}).hint||''");T('итоги года (если есть в плане): ВК Студия',!yr||/ВК Студия: открой «Итоги года»/.test(yr),yr)}
T('нет undefined/NaN в новых задачах',[pop1,pop2,rap1,club,hol,nfR].every(L=>L.filter(t=>/nost|frz|ride/.test(t.vf)).every(t=>!/undefined|NaN/.test(t.ti+t.h))),'');
// повторный рендер не дублирует строки
{const h=pop1.h;h.R('render();render()');const n=+h.R("P().tasks.filter(t=>(t.hint||'').split('Найди по строчке').length>2).length");T('повторный рендер не дублирует строки',n===0,n)}
// миграция старых задач
{const h=boot(file,off());newUser(h,'Б');h.R(`P().tasks=[{id:'a',title:'Сниппет: фрагмент трека',vf:'snip',hint:VFH.snip,date:today()},{id:'b',title:'Создай пресейв: UPC и BandLink',hint:'старый',date:today()},{id:'c',title:'Отгрузка дистрибьютору: трек',hint:'старый',date:today()},{id:'d',title:'Итоги года: твои треки за 2026',hint:'старый',date:today()},{id:'e',title:'Сниппет: готовый',vf:'snip',hint:'h',done:true,date:today()},{id:'f',title:'Сниппет: свой текст',vf:'snip',hint:'мой',ed:1,date:today()}];render();render()`);
 const H=JSON.parse(h.R("JSON.stringify(P().tasks.map(t=>t.hint))"));
 T('миграция: незакрытые задачи получили новые строки',/Найди по строчке/.test(H[0])&&/свой пресейв/.test(H[1])&&/пресейв в VK Музыке/.test(H[2])&&/ВК Студия/.test(H[3]),H.slice(0,4).join(' | '));
 T('миграция: выполненные и отредактированные не трогаем',!/Найди по строчке/.test(H[4])&&!/Найди по строчке/.test(H[5]),H[4]+' / '+H[5])}
// короткий вид новой задачи
{const h=pop2.h;const id=h.R("P().tasks.find(t=>t.vf==='nost').id");h.R(`taskOpen('${id}')`);const m=h.R('mod');T('короткий вид «Минуса»: 3 строки и «Подробнее»',/id="sh386"/.test(m)&&/Подробнее/.test(m)&&!/undefined/.test(m),m.replace(/<[^>]+>/g,' ').slice(0,200))}
console.log(bugs?'BUG '+bugs:'ALL OK');process.exit(bugs?1:0);
