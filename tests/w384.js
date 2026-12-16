// v384: «сначала хук» — тесты во время релиза по силе сигнала: сильно залетел — пауза до D+14 и ролики под хук через день; средний — через день до D+7. node w384.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2];let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(0,500))}};
function run(tests){const h=boot(file,{offsetMs:new Date('2026-12-17T12:00:00+03:00')-Date.now()});newUser(h,'А');
 h.R(`(()=>{S.goal=2;S.tut=1;const p=P();p.genre='Поп';p.role='voc';p.stg=2;p.pos={arch:['lover','creator'],face:1,opn:1};p.model='hook';p.mAsk=1;const L=lab381(p);L.vp=['TikTok'];['A','B','C','D','E','F','G','H','I','J','K','L','M','N'].forEach(n=>L.items.push({id:uid(),n:L.next++,name:n,st:'q',tests:[]}));L.items[1].tests=[{v:300},{v:350}];L.items[2].tests=[{v:250}];L.items[0].st='ready';L.items[0].tests=${JSON.stringify(tests)};labSched(p);labRel(L.items[0].id);mkRel()})()`);
 const info=JSON.parse(h.R(`(()=>{const r=P().releases[0];console.log(JSON.stringify({hk:r.hk,S:r.hkS,m:P().model,ps:!!pause384(P()),tab,relV}));const T=P().tasks.filter(t=>t.rid===r.id);return JSON.stringify({S:r.hkS,D:r.date,hp:T.filter(t=>t.vf==="hpush").map(t=>t.date),ps:!!pause384(P()),lab:labV(P()),home:home(P())})})()`));
 const rows=[];for(let i=0;i<=60;i++){h.setDay(i);rows.push(JSON.parse(h.R(`(()=>{try{render()}catch(e){}const p=P(),t0=today();const day=p.tasks.filter(t=>t.date===t0);const lab=day.some(t=>t.vf==='labt');const n=day.length;day.forEach(t=>{t.done=true;t.dd=t0;if(t.vf==='labt'&&t.lab){t.lab.v0=1;const it=lab381(p).items.find(x=>x.id===t.lab.iid);if(it){it.tests.push({v:300});labEval(p,it)}}});return JSON.stringify({d:t0,lab,n,k:Math.round((new Date(P().releases[0].date)-new Date(t0))/864e5)})})()`)))}
 return {h,info,rows}}
{const {info,rows}=run([{v:12000,ask:1},{v:9000,ask:1},{v:4000},{v:3000}]);
 T('сильный сигнал (≥30× обычного) — релиз помечен «сильно»',info.S==='strong',info.S);
 T('сильный: в лаборатории — «тесты на паузе»',/тесты на паузе/.test(info.lab),JSON.stringify([info.ps,/паузе/.test(info.lab),info.home.indexOf('Лаборатория')]));
 const win=rows.filter(r=>r.k>=-14);T('сильный: до 2 недель после выхода тестов нет',!win.some(r=>r.lab),win.filter(r=>r.lab).map(r=>r.d).join(','));
 T('сильный: после — тесты снова каждый день',rows.filter(r=>r.k<-14).filter(r=>r.lab).length>=rows.filter(r=>r.k<-14).length-1,'');
 const hp=info.hp.map(d=>Math.round((new Date(info.D)-new Date(d))/864e5)).sort((a,b)=>b-a);
 T('сильный: «Залетевший хук» до выхода часто (≥5)',hp.length>=5,hp.join(','));
 const pre=rows.filter(r=>r.k>0);const avg=pre.reduce((a,r)=>a+r.n,0)/pre.length;T('сильный: в подготовке в среднем ≤ 2,4 задачи в день',avg<=2.4,avg.toFixed(2))}
{const {h,info,rows}=run([{v:3500},{v:3000,ask:1},{v:2500},{v:2800}]);
 T('средний сигнал — «mid»',info.S==='mid',info.S);
 const win=rows.filter(r=>r.k>=-7);let c=0;for(let i=1;i<win.length;i++)if(win[i].lab&&win[i-1].lab)c++;
 T('средний: пока готовится релиз — тест через день, не два дня подряд',c===0&&win.filter(r=>r.lab).length>=Math.floor(win.length/2)-2,win.map(r=>r.d.slice(5)+(r.lab?'L':'')).join(' '));
 T('средний: в день релиза и на следующий — без теста',!rows.some(r=>(r.k===0||r.k===-1)&&r.lab),'');
 const after=rows.filter(r=>r.k<-7);T('средний: через неделю после выхода — каждый день',after.filter(r=>r.lab).length>=after.length-1,after.map(r=>r.d.slice(5)+(r.lab?'L':'')).join(' '));
 T('средний: пояснение «тест через день»',/тест через день/.test(info.lab),'');
 const pre=rows.filter(r=>r.k>0);const avg=pre.reduce((a,r)=>a+r.n,0)/pre.length;T('средний: в подготовке в среднем ≤ 2,6 задачи в день',avg<=2.6,avg.toFixed(2))}
{const {h}=run([{v:12000,ask:1},{v:9000,ask:1},{v:4000},{v:3000}]);h.R(`hkGo384(P().releases[0].id)`);h.setDay(3);const n=+h.R(`(()=>{render();return P().tasks.filter(t=>t.vf==='labt'&&!t.done).length})()`);T('сильный: кнопка «всё равно тестировать» возвращает тесты',n>0,n)}
console.log(bugs?'BUGS '+bugs:'ALL OK')
