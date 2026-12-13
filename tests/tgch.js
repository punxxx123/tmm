// TGCH: мягкое приглашение в Telegram-канал. node tgch.js tmm.html
const {boot,newUser,doToday,mkRel}=require('./harness');
const file=process.argv[2]||'tmm.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
const safe=(n,f)=>{try{f()}catch(e){T(n,false,'исключение: '+e.message)}};
const H=h=>h.R("document.getElementById('app').innerHTML");
const CARD=/Новости ТММ — в Telegram-канале/;
safe('новичок',()=>{const h=boot(file);newUser(h,'Ч');h.R("tab='home';render()");T('без релиза карточки нет',!CARD.test(H(h)));
 mkRel(h,'Трек',40);h.R("tab='home';render()");T('релиз есть, но ни одной выполненной задачи — карточки нет',!CARD.test(H(h)));
 let d=0;while(!h.R('P().tasks.some(x=>x.done)')&&d<20){h.setDay(d);doToday(h,1,null);d++}h.R("tab='home';render()");const html=H(h);T('после первой выполненной задачи карточка на главной',CARD.test(html));
 h.R("nbK='ch';render()");T('ссылка на канал t.me/tvoymuzmanager (v221: в «Что сделать сегодня» — после раскрытия строки)',/href="https:\/\/t\.me\/tvoymuzmanager"/.test(H(h)));h.R("nbK=''");
 T('нет обещаний «обязательно» / «подпишись, чтобы»',!/обязательн|подпишись, чтобы/i.test(html.replace(/<[^>]+>/g,' ')));
 h.R('chLater()');h.R("render()");T('«Не сейчас» скрывает',!CARD.test(H(h)));
 h.setDay(d-1+13);h.R("render()");T('через 13 дней ещё скрыта',!CARD.test(H(h)));
 h.setDay(d-1+14);h.R("render()");T('через 14 дней снова видна',CARD.test(H(h)));
 h.R('chLater()');h.setDay(60);h.R("render()");T('после второго «Не сейчас» больше не показывается',!CARD.test(H(h))&&h.R('S.chOk')===1);});
safe('открыть',()=>{const h=boot(file);newUser(h,'Ч2');mkRel(h,'Трек',40);for(let d=0;d<20&&!h.R('P().tasks.some(x=>x.done)');d++){h.setDay(d);doToday(h,1,null)}h.R('chGo()');h.R("tab='home';render()");T('после «Открыть канал» карточка исчезает',!CARD.test(H(h)));});
safe('профиль',()=>{const h=boot(file);newUser(h,'Ч3');h.R("tab='more';sub=null;pgr='help';render();pgr=null");const t=H(h);T('в Профиле («Помощь») карточка канала рядом с «Сообщить о проблеме»',/Канал ТММ в Telegram/.test(t)&&/Сообщить о проблеме/.test(t)&&t.indexOf('Сообщить о проблеме')<t.indexOf('Канал ТММ в Telegram'),'');});
console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
