// Совместимость данных: старые профили открываются в новой версии без потерь.
// Запуск: node compat.js tmm.html fixtures/*.json — все строки OK.
const {boot}=require('./harness');const fs=require('fs');
const [file,...fx]=process.argv.slice(2);const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
for(const f of fx){const F=JSON.parse(fs.readFileSync(f,'utf8')),before=F.S.p[0],tag=F.from;
 const h=boot(file);let err=null;
 try{h.R(`AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=${JSON.stringify(F.S)};ob=0;render();render();`)}catch(e){err=e.message}
 T(tag+': открывается без ошибок',!err,err||'');if(err)continue;
 const a=JSON.parse(h.R('JSON.stringify(S.p[0])')),bt=new Map(before.tasks.map(t=>[t.id,t])),at=new Map(a.tasks.map(t=>[t.id,t]));
 const lostDone=before.tasks.filter(t=>t.done&&(!at.has(t.id)||!at.get(t.id).done||at.get(t.id).dd!==t.dd));
 T(tag+': выполненные задачи на месте',!lostDone.length,lostDone.length?lostDone.length+' пропало/изменилось, напр. «'+lostDone[0].title+'»':before.tasks.filter(t=>t.done).length+' шт.');
 T(tag+': релизы на месте',before.releases.every(r=>a.releases.some(x=>x.id===r.id&&x.date===r.date&&x.name===r.name)),before.releases.length+' шт.');
 T(tag+': опыт и винилы не уменьшились',a.xp>=before.xp&&(a.vn||0)>=(before.vn||0),'опыт '+before.xp+'→'+a.xp+', винилы '+before.vn+'→'+a.vn);
 T(tag+': вещи и достижения на месте',(before.gear||[]).every(g=>(a.gear||[]).includes(g))&&(before.ach||[]).every(x=>(a.ach||[]).includes(x)),'вещи '+(a.gear||[]).join('')+', достижений '+(a.ach||[]).length);
 T(tag+': замеры слушателей на месте',a.stats.length===before.stats.length,a.stats.length+' шт.');
 const ids=a.tasks.map(t=>t.id);T(tag+': нет задвоенных задач (id)',new Set(ids).size===ids.length,'');
 const key=a.tasks.filter(t=>!t.done).map(t=>t.rid+'|'+t.title+'|'+t.date),dk=key.filter((k,i)=>key.indexOf(k)!==i);
 T(tag+': нет одинаковых невыполненных задач в один день',!dk.length,dk.slice(0,2).join('; '));
 const bad=a.tasks.filter(t=>/undefined|NaN|\bnull\b/.test((t.title||'')+(t.hint||'')));T(tag+': нет undefined/NaN в задачах',!bad.length,bad.length?'«'+bad[0].title+'»':'');
 const added=a.tasks.length-before.tasks.length;T(tag+': миграции добавили/убрали задач',true,(added>=0?'+':'')+added);
 // все экраны рисуются
 const scr=[['home',"tab='home';sub=null"],['tasks',"tab='tasks';sub=null"],['rel',"tab='rel';sub=null;relV=null"],['stat',"tab='stat';sub=null"],['more',"tab='more';sub=null"],['соцсети',"tab='more';sub='soc'"],['стратегия',"tab='more';sub='pos'"],['пресс-кит',"tab='more';sub='kit'"],['рубрикатор',"tab='more';sub='rbk'"]];
 const fails=[];for(const [n,c] of scr){try{h.R(c+';render()');const html=h.R("document.getElementById('app').innerHTML");if(/undefined|NaN/.test(html.replace(/<[^>]+>/g,'')))fails.push(n+' (undefined/NaN)')}catch(e){fails.push(n+': '+e.message)}}
 T(tag+': все экраны открываются',!fails.length,fails.join('; '));
 // повторный запуск миграций ничего не меняет
 const j1=h.R('JSON.stringify(S.p[0].tasks)');h.R('render()');T(tag+': повторная загрузка ничего не меняет',j1===h.R('JSON.stringify(S.p[0].tasks)'),'');
}
console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
