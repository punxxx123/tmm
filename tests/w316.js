// v316: «Процесс» в прогреве, советы на малых цифрах, перенос просроченных до срока, финал без «вопрос по желанию:». node w316.js tmm.html (дата планов зафиксирована 13.12.2026: праздники сдвигают доли)
const {boot,newUser,mkRel}=require('./harness');const file=process.argv[2]||'tmm.html';let bad=0;const T=(n,ok,i)=>{if(!ok)bad++;console.log((ok?'OK  ':'BUG ')+n+(i!==undefined&&!ok?' — '+String(i).slice(0,400):''))};
// 1. доля «Процесса»
let sh=[],low=0;for(const g of ['Поп','Инди','Рэп','Рок'])for(const d of [36,60])for(const rh of ['w','x','r'])for(const arch of [['lover','creator'],['rebel','sage'],['jester','everyman']]){const h=boot(file,{offsetMs:new Date('2026-12-13T12:00:00+03:00')-Date.now()});newUser(h,'А');
 h.R(`S.goal=2;P().genre='${g}';P().role='voc';P().stg=2;P().pos={arch:${JSON.stringify(arch)},face:1,opn:1};flow={name:'Свет',date:add(today(),${d}),type:'Сингл',rh:'${rh}',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel()`);
 const v=+h.R(`(()=>{const L=P().tasks.filter(t=>!t.done&&rbBlockOf(t));return L.filter(t=>rbBlockOf(t)==='proc').length/L.length})()`);sh.push(v);if(v<0.15)low++}
const avg=sh.reduce((a,b)=>a+b,0)/sh.length;T('«Процесс» в среднем ≥ 18% и планов ниже 15% нет ('+(avg*100).toFixed(1)+'%, ниже 15%: '+low+' из '+sh.length+')',avg>=0.18&&low===0,low);
// 2. советы на малых цифрах
{const h=boot(file);newUser(h,'С');const s=h.R(`(()=>{const L=JSON.stringify(stTips0.toString());return /Пока цифры маленькие/.test(document.body?'':'')||/Пока цифры маленькие/.test(stTips0.toString())||/Пока цифры маленькие/.test(document.documentElement?'':'')})()`);
 const src=require('fs').readFileSync(file,'utf8');T('совет по площадкам на малых цифрах — без «публикуй там в первую очередь»',/pl\[0\]\.a<200\?`📱 Пока цифры маленькие/.test(src))}
// 3. перенос просроченных
{const h=boot(file);newUser(h,'П');mkRel(h,'Первый',40);mkRel(h,'Второй',70);h.setDay(25);h.R('render()');
 const cnt=()=>JSON.parse(h.R(`JSON.stringify((()=>{const c={};P().tasks.filter(x=>!x.done&&x.date>=today()).forEach(x=>c[x.date]=(c[x.date]||0)+1);return c})())`));const b0=cnt();h.R('shiftOd()');const a0=cnt(),cap=+h.R('CAPN()'),t0=h.R('today()');
 const lt=/Не влезло до релиза/.test(String(h.R('mod')))?(String(h.R('mod')).match(/<li>/g)||[]).length:0;
 const D0=JSON.parse(h.R('JSON.stringify(P().releases.map(r=>r.date).sort())'));const full=d=>h.R(`(()=>{const R=P().releases.map(r=>r.date).sort().find(x=>x>'${d}');if(!R)return false;const c={};P().tasks.filter(x=>!x.done).forEach(x=>c[x.date]=(c[x.date]||0)+1);for(let x='${d}';x<R;x=add(x,1))if((c[x]||0)<CAPN())return false;return true})()`);
 const over=Object.entries(a0).filter(([d,n])=>n>(b0[d]||0)&&n>cap&&!(d===t0&&n-(b0[d]||0)<=lt+cap)&&!full(d));T('перенос просроченных: перегруз только если до релиза нет свободного дня',over.length===0,JSON.stringify(over))}
// 4. финал рубрик
{const h=boot(file);newUser(h,'Ф');h.R(`P().pos={arch:['lover','creator'],face:1,opn:1}`);const a=h.R(`arcAsk(P(),0)`);T('финал без «Вопрос подписчикам в конце — по желанию:»',!/в конце — по желанию:/.test(a)&&/^ Финал: .*\. Вопрос подписчикам — по желанию\.$/.test(a),a);
 h.R(`P().tasks=[{id:'1',title:'Рубрика: Про меня',date:today(),hint:'Подпись. Вопрос подписчикам в конце — по желанию: закончи светлой мыслью или пожеланием.'},{id:'2',title:'x',date:today(),hint:'Вопрос подписчикам в конце — по желанию: закончи мыслью.',done:true}];delete S.m316;mig316()`);
 const x=JSON.parse(h.R('JSON.stringify(P().tasks.map(t=>t.hint))'));T('миграция финала',x[0]==='Подпись. Финал: закончи светлой мыслью или пожеланием. Вопрос подписчикам — по желанию.'&&/в конце — по желанию:/.test(x[1]),JSON.stringify(x))}
{const h=boot(file);T('WNV ≥ 316',+h.R('WNV')>=316)}
process.exit(bad?1:0);
