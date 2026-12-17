// v390: инструменталист/электроника без лица — без лирик-видео в чередовании; предпросмотр новой главной (HV) без ошибок. node w390.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2];let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(0,300))}};
for(const role of ['ins','el','voc']){const h=boot(file,{offsetMs:new Date('2026-12-16T12:00:00+03:00')-Date.now()});newUser(h,'А');
 const r=JSON.parse(h.R(`(()=>{S.goal=2;const p=P();p.genre='Хаус';p.role='${role}';p.stg=1;p.pos={arch:['mage','creator'],face:0,opn:1};flow={name:'Свет',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['TikTok','ВК'],rd:{trk:1}};mkRel();render();const L=p.tasks;return JSON.stringify({ly:L.filter(t=>t.vf==='lyric').length,ed:L.filter(t=>t.vf==='edits').length,a:(()=>{window.HV='a';const x=home(p);window.HV='b';const y=home(p);window.HV=null;return x.length>200&&y.length>200&&!/undefined|NaN/.test(x+y)})()})})()`));
 if(role==='voc')T('вокалист без лица — лирик-видео остаются',r.ly>0,JSON.stringify(r));else T(role+' без лица — лирик-видео нет, эдиты есть',r.ly===0&&r.ed>0,JSON.stringify(r));
 T(role+': предпросмотр главной A и B без ошибок',r.a,'')}
console.log(bugs?'BUGS '+bugs:'ALL OK')
