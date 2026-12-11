// QA272: «в камеру» у артиста без лица; «текст песни» у ins/el; плитки недели. node qa272.js tmm.html
const {boot,newUser,mkRel}=require('./harness');const file=process.argv[2]||'tmm.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+String(i).slice(0,300):''));
function plan(role,face){const h=boot(file);newUser(h,'Т');h.R(`P().role='${role}';P().genre='хаус';P().pos={arch:['sage','creator'],face:${face}};`);mkRel(h,'Трек',30,['YouTube','TikTok','Telegram']);
 const ids=JSON.parse(h.R('JSON.stringify(P().tasks.map(t=>t.id))'));let all='';for(const id of ids){try{h.R(`taskOpen('${id}')`);all+=String(h.R('mod')).replace(/<[^>]+>/g,' ')+'\n';h.R("mod=''")}catch(e){all+='ERR '+e.message}}return all}
const nf=plan('voc',0);T('без лица: нет «в камеру» и «комфортно в кадре» в вариантах',!/в камеру/.test(nf)&&!/без лица[^;\n]*; подходит, если комфортно в кадре/.test(nf),(nf.match(/[^\n]{0,60}в камеру[^\n]{0,40}/)||[''])[0]);
T('без лица: есть «голосом за кадром»',/голосом за кадром/.test(nf));
const wf=plan('voc',1);T('с лицом: вариант «в камеру» остаётся',/в камеру/.test(wf)&&/подходит, если комфортно в кадре/.test(wf));
for(const r of ['el','ins']){const t=plan(r,1);T(r+': нет «Текст песни поверх обложки» и «можно подпевать»',!/Текст песни поверх обложки|можно подпевать/.test(t),(t.match(/[^\n]{0,60}(текст песни|подпевать)[^\n]{0,40}/i)||[''])[0])}
const v=plan('voc',1);T('вокалист: «Текст песни поверх обложки» остаётся',/Текст песни поверх обложки/.test(v)||!/Визуализатор/.test(v));
const css=require('fs').readFileSync(file,'utf8');T('плитки недели на компьютере: подпись переносится',/\.wk7 button em\{white-space:normal/.test(css));
console.log(out.join('\n'));console.log(out.some(x=>x.startsWith('BUG'))?'\nЕСТЬ ОШИБКИ':'\nВСЁ ОК: '+out.length);
