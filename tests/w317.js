// v317: «Весёлый звук — честные признания» — пример, цель и «Как это может выглядеть» под архетип. node w317.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2]||'tmm.html';let bad=0;const T=(n,ok,i)=>{if(!ok)bad++;console.log((ok?'OK  ':'BUG ')+n+(i!==undefined&&!ok?' — '+String(i).slice(0,500):''))};
const mk=(arch,role,g)=>{const h=boot(file);newUser(h,'А');h.R(`S.goal=2;P().genre='${g||'Поп'}';P().role='${role||'voc'}';P().stg=2;P().brief={hum:'да',trt:['дерзкий']};P().pos={arch:${JSON.stringify(arch)},face:1,opn:1};flow={name:'Свет',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel();const r=P().releases[0];const g=mkTasks({name:'Свет',rid:r.id,date:r.date,type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}}).find(t=>t.vf==='bok');if(g&&!P().tasks.some(t=>t.vf==='bok')){g.id='bk1';g.rid=r.id;P().tasks.push(g)}render()`);
 const t=JSON.parse(h.R(`JSON.stringify(P().tasks.find(t=>t.vf==='bok')||null)`));let ref='';if(t)ref=h.R(`refView(P(),P().tasks.find(t=>t.vf==='bok'))`);return {h,t,ref}};
let r=mk(['rebel','lover']);T('бунтарь: задача есть',!!r.t);
if(r.t){T('бунтарь: пример с вызовом, без «мамы»',/Сказали: не формат/.test(r.t.hint)&&/с вызовом/.test(r.t.hint)&&!/мама/.test(r.t.hint),r.t.hint);
 T('бунтарь: цель без «смешно»',/Цель: показать живого человека за треком — прямо и с характером\./.test(r.t.hint)&&!/смешно/.test(r.t.hint),r.t.hint);
 T('бунтарь: «Как это может выглядеть» — бодрый кусок трека, сильное признание, без «мамы»',/самый бодрый кусок трека/.test(r.ref)&&/самое сильное признание/.test(r.ref)&&!/весёлый трендовый|мама|самое смешное/.test(r.ref),r.ref.replace(/<[^>]+>/g,' ').slice(0,500))}
r=mk(['lover','rebel']);T('любовник: пример про чувство',r.t&&/Про одного человека/.test(r.t.hint)&&/тепло/.test(r.t.hint),r.t&&r.t.hint);
r=mk(['jester','buddy']);T('шут: самоирония осталась',r.t&&/мама/.test(r.t.hint)&&/смешно и честно/.test(r.t.hint)&&/самое смешное/.test(r.ref),r.t&&r.t.hint);
r=mk(['hero'],'ins','Рок');if(r.t)T('герой-инструменталист: «сыграть эту партию»',/сыграть эту партию/.test(r.t.hint),r.t.hint);
// миграция: старая задача и смена архетипа
{const h=boot(file);newUser(h,'М');h.R(`P().pos={arch:['rebel'],face:1,opn:1};P().tasks.push({id:'b1',vf:'bok',type:'video',title:'Весёлый звук — честные признания',date:add(today(),3),hint:'Цель: показать живого человека за треком — смешно и честно одновременно.\\nТекст на экране: 3 признания. Например: «Пишу песни 3 года» → «Слушает пока в основном мама» → «Зато смотрите, какой припев». Пиши своё — честно, с самоиронией.\\nЗвук: x'},{id:'b2',vf:'bok',type:'video',ed:1,title:'Весёлый звук — честные признания',date:add(today(),3),hint:'Например: «Пишу песни 3 года» → «мама». Пиши своё — честно, с самоиронией.'});render()`);
 const a=h.R(`P().tasks.find(t=>t.id==='b1').hint`),b=h.R(`P().tasks.find(t=>t.id==='b2').hint`);T('старая задача переписана, изменённая вручную — нет',/Сказали: не формат/.test(a)&&/Звук: x/.test(a)&&/мама/.test(b),a);
 h.R(`P().pos.arch=['lover'];render()`);T('смена архетипа — пример меняется',/Про одного человека/.test(h.R(`P().tasks.find(t=>t.id==='b1').hint`)))}
{const h=boot(file);T('WNV ≥ 317',+h.R('WNV')>=317)}
console.log(bad?'Итого ошибок: '+bad:'Все проверки пройдены');process.exitCode=bad?1:0;
