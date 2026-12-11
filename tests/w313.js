// QA313: node w313.js tmm.html
const {boot,newUser,mkRel}=require('./harness');const fs=require('fs');const F=process.argv[2]||'tmm.html';let bad=0;const T=(n,ok)=>{if(!ok)bad++;console.log((ok?'OK  ':'BUG ')+n)};
const src=fs.readFileSync(F,'utf8');
T('в тексте рубрик нет двойного «по желанию»',src.split('/*TMM-QA313*/')[0].indexOf('угадать, как это сделано, — по желанию')<0);
T('совет об охвате понятен для постов',src.includes('первую строку поста), вернуться'));
const h=boot(F);newUser(h);const old='Вопрос подписчикам в конце — по желанию: закончи мыслью о приёме; можно предложить угадать, как это сделано, — по желанию.';
h.R(`delete S.m313;P().tasks=[{id:'1',title:'a',hint:${JSON.stringify(old)},date:today()},{id:'2',title:'b',hint:${JSON.stringify(old)},date:today(),done:true},{id:'3',title:'c',hint:${JSON.stringify(old)},date:today(),cu:true},{id:'4',title:'d',hint:${JSON.stringify(old)},date:today(),ed:1}];mig313()`);
const x=JSON.parse(h.R('JSON.stringify(P().tasks.map(t=>t.hint))'));
T('миграция правит невыполненную',!x[0].includes('— по желанию.'));T('выполненные, свои и изменённые не тронуты',x[1]===old&&x[2]===old&&x[3]===old);
const h2=boot(F);newUser(h2);mkRel(h2,'Свет',40,['ВК']);T('в новом плане нет двойного «по желанию»',!h2.R('P().tasks.some(t=>/как это сделано, — по желанию/.test(t.hint))'));
process.exit(bad?1:0);
