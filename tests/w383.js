// v383: аудит от лица артиста — цифры теста из «Статистики» идут в лабораторию; честный «обычный охват»; без тестов в день релиза; релиз из демо — 6 недель и «Доделай трек». node w383.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2];let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(0,400))}};
const OFF=new Date('2026-12-17T12:00:00+03:00')-Date.now();
const mk=()=>{const h=boot(file,{offsetMs:OFF});newUser(h,'А');h.R(`(()=>{S.goal=2;S.tut=1;const p=P();p.genre='Поп';p.role='voc';p.stg=2;p.pos={arch:['lover','creator'],face:1,opn:1};p.model='hook';p.mAsk=1;const L=lab381(p);L.vp=['TikTok'];['A','B','C'].forEach(n=>L.items.push({id:uid(),n:L.next++,name:n,st:'q',tests:[]}));labSched(p)})()`);return h};
{const h=mk();T('без своих цифр — «считаю обычным охватом 200»',/Своих цифр пока мало/.test(h.R(`labV(P())`)),'');
 const r=h.R(`(()=>{const p=P();const t=p.tasks.find(x=>x.vf==='labt');t.done=true;t.dd=today();t.link='https://www.tiktok.com/@a/video/1';
  document.querySelector('#mv_'+t.id).value='5000';document.querySelector('#ma_'+t.id).checked=true;try{stSave(t.id)}catch(e){return 'ERR '+e.message}const it=lab381(p).items.find(x=>x.id===t.lab.iid);return JSON.stringify({v0:t.lab.v0,tests:it.tests,st:it.st,m:t.m})})()`);
 T('цифра теста, внесённая в «Статистике», попала в лабораторию',/"v0":1/.test(r)&&/"v":5000/.test(r),r)}
{const h=mk();const r=h.R(`(()=>{const p=P();const it=lab381(p).items[0];it.st='ready';it.tests=[{v:3500},{v:3000},{v:2500},{v:2800}];labRel(it.id);const lead=Math.round((new Date(flow.date)-new Date(today()))/864e5);const f=JSON.stringify({lead,trk:flow.rd.trk});mkRel();const rel=p.releases[0];const T=p.tasks.filter(t=>t.rid===rel.id);const fin=T.find(t=>t.vf==='fin383'),sh=T.find(t=>/^Отгрузка дистрибьютору/.test(t.title)),ms=T.find(t=>/^Сведение и мастер/.test(t.title));return JSON.stringify({f,fin:fin&&fin.date,sh:sh&&sh.date,ms:ms&&ms.date,D:rel.date,fh:fin&&fin.hint.slice(0,80)})})()`);const o=JSON.parse(r),f=JSON.parse(o.f);
 T('релиз из лаборатории: дата через ~6 недель, трек «ещё в работе»',f.lead>=40&&f.lead<=48&&f.trk===0,r);
 T('«Доделай трек из демо» за 2 недели до отгрузки, сведение и мастер — перед отгрузкой',o.fin&&o.sh&&o.fin<o.sh&&o.ms&&o.ms<=o.sh&&o.fin<o.ms,r);
 // день релиза
 const days=[];for(let i=1;i<=45;i++){h.setDay(i);days.push(h.R(`(()=>{try{render()}catch(e){}const p=P(),t0=today(),D=p.releases[0].date;const lab=p.tasks.some(t=>t.vf==='labt'&&t.date===t0);p.tasks.filter(t=>t.date===t0).forEach(t=>{t.done=true;t.dd=t0});return (t0===D||t0===add(D,1))&&lab?'LAB@'+t0:(t0===D?'D':'')})()`))}
 T('в день релиза и на следующий тестов лаборатории нет',!days.some(x=>/^LAB@/.test(x))&&days.includes('D'),days.filter(Boolean).join(','));
 T('после релиза тесты снова идут',h.R(`P().tasks.filter(t=>t.vf==='labt'&&t.date>add(P().releases[0].date,1)).length`)>0,'');
 T('нет фиктивных задач-заглушек',h.R(`P().tasks.filter(t=>t._g||String(t.id).startsWith('__lb383')).length`)==0,'')}
{const h=boot(file,{offsetMs:OFF});newUser(h,'Б');const r=h.R(`(()=>{S.goal=2;const p=P();p.genre='Поп';p.role='voc';p.stg=2;p.pos={arch:['lover'],face:1,opn:1};flow={name:'A',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['TikTok'],rd:{trk:1}};mkRel();return p.tasks.filter(t=>t.vf==='fin383').length})()`);T('классика: «Доделай трек из демо» нет',r==0,r)}
console.log(bugs?'BUGS '+bugs:'ALL OK')
