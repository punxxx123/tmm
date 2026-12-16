// v386: короткие задания, этап 1 — сверху 3 строки (кадр, текст, звук), остальное в «Подробнее». node w386.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2];let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(0,300))}};
for(const face of [1,0]){const h=boot(file,{offsetMs:new Date('2026-12-17T12:00:00+03:00')-Date.now()});newUser(h,'А');
 const r=JSON.parse(h.R(`(()=>{S.goal=2;const p=P();p.genre='Поп';p.role='voc';p.stg=2;p.pos={arch:['lover','creator'],face:${face},opn:1};flow={name:'Свет',date:add(today(),45),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok','ВК'],rd:{trk:1}};mkRel();const o=[];p.tasks.filter(t=>t.rid&&t.type==='video').forEach(t=>{mod='';taskOpen(t.id);const m=String(mod);o.push({ti:t.title,sh:m.indexOf('id="sh386"')>=0,more:m.indexOf('id="more386"')>=0,done:m.indexOf("openDone(")>=0,face:/(^|[^а-яё])[Тт]ы крупно/.test((m.match(/id="sh386"[\\s\\S]*?<\\/div><\\/div>/)||[''])[0])})});mod='';return JSON.stringify(o)})()`));
 const S=r.filter(x=>x.sh);T(`(${face?'с лицом':'без лица'}) короткий вид у частых заданий: ${S.length}`,S.length>=20,S.map(x=>x.ti).join(' | '));
 T(`(${face?'с лицом':'без лица'}) у коротких — «Подробнее» и кнопка «Выполнено»`,S.every(x=>x.more&&x.done),'');
 T(`(${face?'с лицом':'без лица'}) остальные задания открываются как раньше`,r.filter(x=>!x.sh).every(x=>!x.more&&x.done),'');
 if(!face)T('без лица: в коротком виде нет «ты крупно»',!S.some(x=>x.face),S.filter(x=>x.face).map(x=>x.ti).join(','))}
console.log(bugs?'BUGS '+bugs:'ALL OK')
