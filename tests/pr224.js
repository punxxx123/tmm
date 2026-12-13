// v224: «Статистика» — блок «Последние публикации» и понятный пустой «Просмотры по форматам».
// node pr224.js tmm.html — все строки OK.
const {boot,newUser}=require('./harness');
const file=process.argv[2]||'tmm.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
const safe=(n,f)=>{try{f()}catch(e){T(n,false,'исключение: '+e.message)}};
function setup(tasks,srv){const h=boot(file);newUser(h,'Ст');h.R(`P().tasks=${JSON.stringify(tasks)}.map(x=>Object.assign({id:'t'+Math.random().toString(36).slice(2,7),type:'video',title:'Ролик',done:true,date:today(),pl:['ВК']},x,{dd:x.dd!=null?add(today(),x.dd):today()}))`);
 if(srv)h.R(`srvOn=()=>true;tgAcc=()=>({tok:'x'})`);return h}
const V=h=>h.R('statsV(P())');
safe('свежие цифры видны в «Последних публикациях»',()=>{const h=setup([{title:'Клип A',link:'https://vk.com/clip-1_2',dd:0}],1);
 h.R(`psApply([{key:P().id+':'+P().tasks[0].id,url:'https://vk.com/clip-1_2',platform:'vk',h1:{v:120,l:5},last:{v:340,l:9,at:new Date(Date.now()-2*36e5).toISOString()}}])`);
 const v=V(h);T('блок есть',/Последние публикации/.test(v));T('показаны последние 340 просмотров и лайки',/👁 340 · ❤ 9/.test(v),v.match(/👁[^<]*/g)+'');T('подпись «обновлено 2 ч назад»',/обновлено 2 ч назад/.test(v));
 T('«Просмотры по форматам» объясняет сравнение на 3-й день',/Первое сравнение —/.test(v)&&!/Внеси просмотры у выполненных/.test(v))});
safe('порядок контрольных точек без last',()=>{const h=setup([{link:'https://youtu.be/abcdefghijk',dd:-2}],1);
 h.R(`psApply([{key:P().id+':'+P().tasks[0].id,url:'https://youtu.be/abcdefghijk',platform:'yt',h1:{v:10},d1:{v:55}}])`);const v=V(h);T('берём 24 ч, а не 1 ч',/👁 55 <span class="mut" style="font-size:12px">· за 24 ч/.test(v))});
safe('Instagram без сервера и с ботом',()=>{let h=setup([{title:'Рилс',link:'https://instagram.com/reel/x',dd:-1}],0);let v=V(h);T('без бота: «Внеси просмотры на 3-й день — дата»',/Внеси просмотры на 3-й день —/.test(v));
 h=setup([{title:'Рилс',link:'https://instagram.com/reel/x',dd:-1}],1);v=V(h);T('с ботом: «бот спросит просмотры»',/бот спросит просмотры/.test(v));
 h=setup([{title:'Рилс',link:'https://instagram.com/reel/x',dd:-4}],1);v=V(h);T('4-й день: отсылка к «Внеси просмотры» и сама карточка есть',/Пора внести просмотры/.test(v)&&/<b>Внеси просмотры<\/b>/.test(v))});
safe('ручная цифра и ошибка площадки',()=>{let h=setup([{link:'https://tiktok.com/@a/video/1',dd:-5,m:{v:1500}}],1);let v=V(h);T('ручная цифра: «твоя цифра»',/👁 1.5K[^<]*<span class="mut" style="font-size:12px">· твоя цифра/.test(v));
 T('при цифре «Просмотры по форматам» заполнен',/×1/.test(v));
 h=setup([{link:'https://vk.com/wall-1_2',dd:-1}],1);h.R(`psApply([{key:P().id+':'+P().tasks[0].id,url:'https://vk.com/wall-1_2',platform:'vk',error:'Посты ВК пока без цифр'}])`);v=V(h);T('ошибка площадки показана',/⚠️ Посты ВК пока без цифр/.test(v))});
safe('пусто и лимит',()=>{let h=setup([],0);let v=V(h);T('без публикаций блока нет, подсказка про ссылку',!/Последние публикации/.test(v)&&/вставь ссылку в задачу/.test(v));
 h=setup(Array.from({length:12},(_,i)=>({title:'R'+i,link:'https://t.me/c/'+i,dd:-i,m:{v:10+i}})),1);v=V(h);T('не больше 8 публикаций, новые сверху',(v.match(/onclick="taskOpen\(/g)||[]).length>=8&&v.indexOf('R0')<v.indexOf('R1'));
 h=setup([{title:'Старое',link:'https://t.me/a/1',dd:-40,m:{v:5}},{title:'Без ссылки',dd:-1},{title:'Невыполнено',link:'https://t.me/a/2',done:false}],1);v=V(h);T('старше 30 дней, без ссылки и невыполненные не показываем',!/Последние публикации/.test(v));
 T('нет undefined/NaN',!/undefined|NaN/.test(v))});
console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
