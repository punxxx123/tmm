// v318: shy / slip / strg — тексты под архетип. node w318.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2]||'tmm.html';let bad=0;const T=(n,ok,i)=>{if(!ok)bad++;console.log((ok?'OK  ':'BUG ')+n+(i!==undefined&&!ok?' — '+String(i).slice(0,600):''))};
const mk=(arch,role,gen)=>{const h=boot(file);newUser(h,'А');h.R(`S.goal=2;P().genre='${gen||'Поп'}';P().role='${role||'voc'}';P().stg=2;P().brief={hum:'да'};P().pos={arch:${JSON.stringify(arch)},face:1,opn:1};flow={name:'Свет',date:add(today(),40),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel();const r=P().releases[0];P().releases.push({id:'p0',name:'Раньше',date:add(today(),5)});/*v372: «Медленный липсинк» чередуется с «Липсинком с фразой» — нужен предыдущий релиз*/mkTasks({name:'Свет',rid:r.id,date:r.date,type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}}).filter(t=>['shy','slip','strg'].includes(t.vf)).forEach(g=>{P().tasks=P().tasks.filter(t=>t.vf!==g.vf);g.id='x'+g.vf;g.rid=r.id;P().tasks.push(g)});render()`);
 const g=vf=>h.R(`(P().tasks.find(t=>t.vf==='${vf}')||{}).hint||''`),rf=vf=>h.R(`(()=>{const t=P().tasks.find(t=>t.vf==='${vf}');return t?refView(P(),t).replace(/<[^>]+>/g,' '):''})()`);return {h,g,rf}};
const STRONG=['rebel','ruler','hero','sage','mage','seeker'],COMIC=['jester','buddy','creator','innocent'],WARM=['lover','caregiver'];
for(const a of [...STRONG,...WARM,...COMIC]){const {g,rf}=mk([a,'buddy']);const shy=g('shy'),slip=g('slip'),strg=g('strg');
 T(a+': задачи есть',!!shy&&!!slip&&!!strg,[!!shy,!!slip,!!strg]);
 if(STRONG.includes(a))T(a+': shy без шутки и «сдаёшься», своя фраза',!/часть шутки|сдаёшься|Нет-нет/.test(shy)&&/убираешь руку/.test(shy)&&!/сдаёшься/.test(rf('shy')),shy);
 else T(a+': shy как раньше',/часть шутки/.test(shy)&&/Нет-нет/.test(shy),shy);
 if(COMIC.includes(a))T(a+': slip и strg — прежняя самоирония',/смешно и узнаваемо/.test(slip)&&/семье из пяти/.test(slip)&&/честно и смешно/.test(strg),slip+strg);
 else T(a+': slip и strg без «смешно», своя подпись',!/смешн/.test(slip+strg)&&!/семье из пяти/.test(slip)&&!/семье из пяти/.test(rf('slip'))&&/Не зашло(\. | —)/.test(strg),slip+'\n'+strg)}
{const {g}=mk(['rebel'],'ins','Рок');const s=g('shy');if(s)T('инструменталист-бунтарь: «не играю», главная тема',/На камеру не играю/.test(s)&&/главную тему/.test(s)&&/На главной теме убираешь руку и играешь/.test(s),s)}
{const {h,g}=mk(['rebel']);h.R(`P().tasks.find(t=>t.vf==='slip').ed=1;P().pos.arch=['jester'];render()`);T('смена архетипа: тексты пересчитываются, изменённая вручную не трогается',/часть шутки/.test(g('shy'))&&/честно и смешно/.test(g('strg'))&&/Мир суетится/.test(g('slip')),g('shy').slice(0,80)+' | '+g('slip').slice(-80));
 h.R(`P().pos.arch=['sage'];render();render()`);T('повторный render не портит текст',(g('shy').match(/Этот трек — исключение/g)||[]).length===1&&!/undefined/.test(g('shy')+g('strg')),g('shy'))}
{const h=boot(file);T('WNV ≥ 318',+h.R('WNV')>=318)}
console.log(bad?'Итого ошибок: '+bad:'Все проверки пройдены');process.exitCode=bad?1:0;
