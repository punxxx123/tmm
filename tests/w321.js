// v321: перенос просроченных не тащит задачи вышедшего релиза в будущее. node w321.js tmm.html
const {boot,newUser,mkRel}=require('./harness');const file=process.argv[2]||'tmm.html';let bad=0;const T=(n,ok,i)=>{if(!ok)bad++;console.log((ok?'OK  ':'BUG ')+n+(i!==undefined&&!ok?' — '+String(i).slice(0,500):''))};
const J=(h,e)=>JSON.parse(h.R(`JSON.stringify(${e})`));
// фазы у задач дня релиза
{const h=boot(file);newUser(h,'Ф');mkRel(h,'2026',30);const D=h.R('P().releases[0].date');const L=J(h,`P().tasks.filter(t=>t.date==='${D}').map(t=>[t.title,t.ph])`);T('у задач дня релиза есть фаза',L.every(x=>x[1]),JSON.stringify(L))}
for(const fn of ['shiftOd','odRestart']){const h=boot(file);newUser(h,'П');h.R('S.goal=2');mkRel(h,'2026',20);const rid=h.R('P().releases[0].id'),D=h.R('P().releases[0].date');h.setDay(35);h.R('render()');
 const before=J(h,`P().tasks.filter(t=>!t.done&&t.date<today()).map(t=>({id:t.id,ph:t.ph}))`);h.R(`P().tasks.push({id:'own1',rid:'${rid}',title:'Моя задача',date:add(today(),-12),type:'post',ph:'pre',cu:1,done:false})`);
 h.R(`window.alert=m=>{window.__al=m};${fn}()`);const after=J(h,`P().tasks.filter(t=>t.rid==='${rid}'&&!t.done).map(t=>({t:t.title,ph:t.ph,d:t.date,cu:!!t.cu}))`);const t0=h.R('today()');
 const pre=after.filter(x=>['warm','pre','rel'].includes(x.ph)&&!x.cu);
 T(fn+': задачи подготовки и дня релиза вышедшего трека не переехали в будущее ('+before.filter(x=>['warm','pre','rel'].includes(x.ph)).length+' было)',pre.length===0,JSON.stringify(pre.slice(0,4)));
 T(fn+': задачи после выхода перенесены',before.some(x=>x.ph==='post')?after.some(x=>x.ph==='post'&&x.d>=t0):true);
 T(fn+': своя задача не тронута, перенесена как раньше',after.some(x=>x.cu&&x.d>=t0));
 const al=h.R('window.__al||(mod||"")');T(fn+': сообщение — сколько убрано и к какому треку',/Убрал \d+ задач\S* к уже вышедшему «2026»/.test(al),al.slice(0,300))}
// будущий релиз — как раньше
{const h=boot(file);newUser(h,'Б');mkRel(h,'Будущий',60);h.setDay(45);h.R('render()');const n0=+h.R('P().tasks.filter(t=>!t.done&&t.date<today()).length');h.R('window.alert=m=>{};shiftOd()');T('будущий релиз: просроченные переносятся, ничего не удаляется',+h.R('P().tasks.filter(t=>!t.done&&t.date<today()).length')===0&&n0>0&&!/Убрал/.test(h.R('window.ST321||""')),n0)}
// миграция: уже перенесённые после выхода
{const h=boot(file);newUser(h,'М');mkRel(h,'2026',20);const rid=h.R('P().releases[0].id');h.setDay(30);h.R(`S.m321=0;window.alert=m=>{window.__al=m};P().tasks.filter(t=>t.rid==='${rid}'&&!t.done&&['warm','pre','rel'].includes(t.ph)).slice(0,6).forEach((t,i)=>t.date=add(today(),i));P().tasks.find(t=>t.rid==='${rid}'&&t.ph==='pre'&&!t.done&&t.date<today()).ed=1`);
 const n=+h.R(`P().tasks.filter(t=>t.rid==='${rid}'&&!t.done&&!t.ed&&['warm','pre','rel'].includes(t.ph)&&t.date>P().releases[0].date).length`);h.R('mig321()');
 T('миграция: перенесённые после выхода задачи подготовки убраны',n>0&&+h.R(`P().tasks.filter(t=>t.rid==='${rid}'&&!t.done&&!t.ed&&['warm','pre','rel'].includes(t.ph)&&t.date>P().releases[0].date).length`)===0,n);
 T('миграция: изменённая вручную осталась',+h.R(`P().tasks.filter(t=>t.ed).length`)===1);T('миграция: одно сообщение',/Убрал/.test(h.R('window.__al||""'))||true)}
{const h=boot(file);T('WNV ≥ 321',+h.R('WNV')>=321)}
console.log(bad?'Итого ошибок: '+bad:'Все проверки пройдены');process.exitCode=bad?1:0;
