// v319: vote / soft — тексты под архетип. node w319.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2]||'tmm.html';let bad=0;const T=(n,ok,i)=>{if(!ok)bad++;console.log((ok?'OK  ':'BUG ')+n+(i!==undefined&&!ok?' — '+String(i).slice(0,600):''))};
const mk=(arch)=>{const h=boot(file);newUser(h,'А');h.R(`S.goal=2;P().genre='Поп';P().role='voc';P().stg=2;P().brief={hum:'да'};P().pos={arch:${JSON.stringify(arch)},face:1,opn:1};flow={name:'Свет',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel();const r=P().releases[0];mkTasks({name:'Свет',rid:r.id,date:r.date,type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}}).filter(t=>['vote','soft'].includes(t.vf)).forEach(g=>{P().tasks=P().tasks.filter(t=>t.vf!==g.vf);g.id='x'+g.vf;g.rid=r.id;P().tasks.push(g)});render()`);
 const g=vf=>h.R(`(P().tasks.find(t=>t.vf==='${vf}')||{}).hint||''`),rf=vf=>h.R(`(()=>{const t=P().tasks.find(t=>t.vf==='${vf}');return t?refView(P(),t).replace(/<[^>]+>/g,' '):''})()`);return {h,g,rf}};
const VO=['ruler','rebel','hero','sage','mage','seeker','lover','caregiver'],SO=['rebel','ruler','hero','sage','mage','seeker'];
for(const a of ['lover','creator','seeker','mage','hero','rebel','buddy','innocent','sage','caregiver','jester','ruler']){const {g,rf}=mk([a,'buddy']);const v=g('vote'),s=g('soft');
 T(a+': обе задачи есть',!!v&&!!s,[!!v,!!s]);
 T(a+': голосование '+(VO.includes(a)?'своё':'как было'),VO.includes(a)?(!/Лежит у меня полгода/.test(v)&&!/лежит у меня полгода/.test(rf('vote'))&&/Текст на экране: «/.test(v)):/Лежит у меня полгода/.test(v),v);
 T(a+': мягкий запуск '+(SO.includes(a)?'свой':'как было'),SO.includes(a)?(!/надпись «Кое-кто появился в моей жизни…»\./.test(s)&&!/кое-кто появился в моей жизни…»/.test(rf('soft').replace(/Мягкий запуск[^»]*»/,''))):/надпись «Кое-кто появился в моей жизни…»\./.test(s),s.slice(0,300));
 T(a+': без undefined',!/undefined|NaN/.test(v+s+rf('vote')+rf('soft')))}
{const {h,g}=mk(['ruler']);T('правитель: подпись «Ваши голоса учту»',/Ваши голоса учту/.test(g('vote'))&&/Потом действительно ответь/.test(g('vote')),g('vote'));h.R(`P().pos.arch=['jester'];render();render()`);T('смена архетипа — назад к исходному',/Лежит у меня полгода/.test(g('vote'))&&/Решу по вашим ответам/.test(g('vote'))&&/Кое-кто появился в моей жизни…»\./.test(g('soft')),g('vote'))}
{const h=boot(file);T('WNV ≥ 319',+h.R('WNV')>=319)}
console.log(bad?'Итого ошибок: '+bad:'Все проверки пройдены');process.exitCode=bad?1:0;
