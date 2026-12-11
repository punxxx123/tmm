/*TMM-W303 проверка текста перед отгрузкой*/
const LXC={drug:['💊','Запрещённые вещества','С 1 марта 2026 упоминание наркотиков без осуждения — нарушение, лейблы и дистрибьюторы убирают такие строки. Сленг и иносказания не спасают. Убери строку или поменяй её смысл.'],
 sui:['🖤','Суицид и самоповреждение','Призыв или способ — повод для отказа и блокировки. Если это про боль — пой о чувстве, без способа и без призыва.'],
 ext:['⛔','Запрещённые движения и символика','Символика и лозунги запрещённых движений — отказ и блокировка. Убери.'],
 vio:['🔪','Призыв к насилию','Прямой призыв «убей / взорви» площадки не пропускают. Рассказ и образ — спорно: проверь, не звучит ли строка как призыв.'],
 hate:['🚫','Оскорбления по национальности и другим признакам','Площадки не пропускают дискриминацию. Замени слово.'],
 prop:['⚖️','Темы под законом о «пропаганде»','В России закон запрещает «пропаганду» ЛГБТ и чайлдфри. Дистрибьюторы осторожничают — уточни у своего до отгрузки.'],
 pol:['🏛','Армия и политика','Тема не запрещена, но слова об армии могут подпасть под статью о «дискредитации». Уточни у дистрибьютора.'],
 pol2:['🚓','Полиция','Само слово не запрещено. Риск — призыв к насилию против полиции. Некоторые дистрибьюторы осторожничают.'],
 mat:['🔞','Мат','Не причина отказа. Отметь Explicit при загрузке — площадки поставят метку «18+». Без отметки трек могут вернуть.']};
const LXR=[
 ['drug','r',/ (наркот|наркоман|кокаин|героин|мефедрон|амфетамин|метамфетамин|экстази|мдма|mdma|гашиш|анаш|марихуан|каннабис|канабис|спайс|закладк|кладмен|барыг|кодеин|ксанакс|трамадол|метадон|кетамин|псилоцибин|ганж|обдолба|упорот|накурен|накурил|укурен|угашен|занюх|нюхнул|вмазал|вмазат|торчок|торчк)[^ ]*/],
 ['drug','r',/ (кокс|меф|лсд|lsd|бонг|джоинт|блант|косой|гаш|соль на|пыхнул|пыхнем|дунул|дунем|дунуть)(?= )/],
 ['sui','r',/ (суицид|самоубийств)[^ ]*/],
 ['sui','r',/ (поконч[^ ]* с собой|убью себя|убить себя|вскр[^ ]* вены|реж[^ ]* вены|резать вены|в петлю|повешусь|повеситься|повесился|повесилась|выпрыгну|спрыгну с крыши|шагну с крыши|шагнуть с крыши|наглотаюсь)(?= )/],
 ['sui','y',/ (хочу умереть|не хочу жить|жить не хочу|уйти из жизни|уйду из жизни|режу руки|резать руки|порезы на)(?= )/],
 ['ext','r',/ (ауе|арестантск[^ ]* уклад|колумбайн[^ ]*|скулшут[^ ]*|зиг хайль|хайль гитлер|sieg heil|14 88|white power|свастик[^ ]*|игил|isis|аль каид[^ ]*)(?= )/],
 ['vio','y',/ (убей|убейте|убивайте|взорв[^ ]*|расстреляй[^ ]*|расстреляем|стреляйте|замочи|замочим|режьте)(?= )/],
 ['hate','r',/ (хач[^ ]*|чурк[^ ]*|жид|жиды|жидов|жидовск[^ ]*|нигер[^ ]*|ниггер[^ ]*|nigger[^ ]*)(?= )/],
 ['hate','y',/ (хохлы|хохлов|хохлам|nigga|нигга|пидор[^ ]*|пидар[^ ]*|пидр[^ ]*)(?= )/],
 ['prop','y',/ (лгбт[^ ]*|lgbt[^ ]*|гей|геи|геев|лесби[^ ]*|трансгендер[^ ]*|чайлдфри|однопол[^ ]*)(?= )/],
 ['pol','y',/ (сво|спецоперац[^ ]*|мобилизац[^ ]*|мобилизова[^ ]*)(?= )/],
 ['pol2','y',/ (мусора|мусоров|мусорам|мусорами|мусорня|acab|1312)(?= )/],
 ['mat','i',/ (пизд|(на|по|от|ни|за|до|о)?ху[йяеию]|бля(?!ш|х)|(за|на|вы|у|от|до|раз|пере|по|при|про|въ|подъ|разъ|съ|отъ|объ)?[её]б(?!ед)|муд(ак|ил|о)|пидор|пидар)[^ ]*/]];
const LXAMB=/ (трав(к[^ ]*|а|у|ой)|косяк[^ ]*|шишк[^ ]*|бошк[^ ]*|колес[^ ]*|таблет[^ ]*|доз(а|у|ы|ой)|трип[^ ]*|лин|лиин|дорожк[^ ]*|порош[^ ]*|грибы|грибочк[^ ]*|фен|скорост[^ ]*|кайф[^ ]*)(?= )/,
 LXCTX=/ (кур(ю|ить|им|ил|ила|ит|ят|ем)|дым[^ ]*|нюха[^ ]*|затяг[^ ]*|напас[^ ]*|доз(а|у|ы)|грамм[^ ]*|торк[^ ]*|вставил[^ ]*|пр[её]т|улет[^ ]*|в хлам|кумар[^ ]*|отход[^ ]*|закин[^ ]*|забив[^ ]*|забей|скрут[^ ]*|колес[^ ]*|таблет[^ ]*|трип[^ ]*|кайф[^ ]*)(?= )/;
function lxNorm(l){return ' '+String(l||'').toLowerCase().replace(/ё/g,'е').replace(/[@]/g,'а').replace(/[^a-zа-я0-9*\/]+/g,' ').replace(/\//g,' ').trim()+' '}
function lxRun(txt){const L=String(txt||'').split(/\r?\n/),N=L.map(lxNorm),F=[];
 N.forEach((n,i)=>{if(!n.trim())return;LXR.forEach(([c,lv,re])=>{const m=n.match(re);if(m&&!F.some(f=>f.i===i&&f.c===c))F.push({i,c,lv,w:m[0].trim()})});
  if(/[а-яa-z]\*+[а-яa-z]?/.test(n)&&!F.some(f=>f.i===i&&f.c==='mat'))F.push({i,c:'mat',lv:'i',w:'*',st:1});
  if(!F.some(f=>f.i===i&&f.c==='drug')){const a=n.match(LXAMB);if(a){const ctx=[N[i-1]||'',n.replace(a[0],' '),N[i+1]||''].join(' ');const b=ctx.match(LXCTX);if(b&&b[0].trim()!==a[0].trim())F.push({i,c:'drug',lv:'y',w:a[0].trim(),ctx:b[0].trim()})}}});
 const red=F.some(f=>f.lv==='r'),yel=F.some(f=>f.lv==='y');return {L,F,lv:red?'r':yel?'y':'g',n:L.filter(x=>x.trim()).length}}
let LYT='',LYR=null,LYID='';
function lyOpen(rid){const p=P(),r=rid&&p&&(p.releases||[]).find(x=>x.id===rid);LYID=rid||'';LYT=(r&&r.lyr)||(!rid&&S.lyr)||LYT||'';LYR=null;lyDraw();window.scrollTo&&0}
function lyDraw(){const p=P(),r=LYID&&p&&(p.releases||[]).find(x=>x.id===LYID),R=LYR;
 const head=`<h2 style="margin-top:0">🛡 Проверка текста перед отгрузкой</h2><p class="mut" style="font-size:14px;margin:0 0 10px">${r?'«'+esc(r.name)+'». ':''}Вставь полный текст трека. Проверка идёт на телефоне — текст никуда не отправляется.</p><textarea id="lyt" style="width:100%;box-sizing:border-box;min-height:180px;font-size:15px;line-height:1.5" placeholder="Куплет, припев, бридж — целиком">${esc(LYT)}</textarea><button class="btn" onclick="lyGo()">Проверить текст</button>`;
 let res='';if(R){if(!R.n)res=`<p class="mut">Текст пустой — вставь слова трека.</p>`;else{const big={r:['🔴','Высокий риск отказа','r'],y:['🟡','Есть риск отказа','y'],g:['🟢','Явных рисков не нашёл','ok']}[R.lv],nr=new Set(R.F.filter(f=>f.lv!=='i').map(f=>f.i)).size;
  const items=R.F.slice().sort((a,b)=>(a.lv==='r'?0:a.lv==='y'?1:2)-(b.lv==='r'?0:b.lv==='y'?1:2)||a.i-b.i);const matN=items.filter(f=>f.c==='mat').length;
  const rows=items.filter(f=>f.c!=='mat').map(f=>{const C=LXC[f.c];return `<div style="border-left:3px solid ${f.lv==='r'?'#ff6b6b':'#ffd84d'};background:${f.lv==='r'?'#1d1530':'#211d12'};border-radius:8px;padding:8px 10px;margin:8px 0;font-size:14px;line-height:1.45"><b style="color:${f.lv==='r'?'#ff6b6b':'#ffd84d'}">${f.lv==='r'?'🔴':'🟡'} ${C[1]} · строка ${f.i+1}</b><br>«${esc(R.L[f.i].trim().slice(0,90))}»${f.ctx?` — рядом «${esc(f.ctx)}»: может читаться как употребление.`:''}<div class="mut" style="font-size:13px;margin-top:4px">${C[2]}</div></div>`}).join('');
  const mt=matN?`<div style="border-left:3px solid #8589b3;background:#14152a;border-radius:8px;padding:8px 10px;margin:8px 0;font-size:14px;line-height:1.45"><b>${LXC.mat[0]} Мат · строк: ${matN}</b><div class="mut" style="font-size:13px;margin-top:4px">${LXC.mat[2]}${items.some(f=>f.st)?' Звёздочки в тексте не спасают — флаг Explicit всё равно нужен.':''} Решаешь сам.</div></div>`:'';
  const hit=new Set(R.F.map(f=>f.c)),none=['drug','sui','ext','vio','hate'].filter(k=>!hit.has(k)).map(k=>LXC[k][1].toLowerCase());
  res=`<div class="c" style="margin-top:14px"><div style="font-size:21px;font-weight:800" class="${big[2]}">${big[0]} ${big[1]}</div><div class="mut" style="font-size:14px;margin-top:4px">${R.lv==='g'?'Проверил '+R.n+' строк по словарю. Тонкие места — метафоры и двойной смысл — словарь не видит: перечитай текст глазами дистрибьютора.':nr+' '+pl(nr,'строку','строки','строк')+' стоит поправить до отгрузки. Гарантии нет: у каждого дистрибьютора свои правила.'}</div></div>${rows}${mt}${none.length?`<div class="c" style="font-size:14px"><b class="ok">🟢 Не найдено:</b> <span class="mut">${none.join(', ')}</span></div>`:''}<p class="mut" style="font-size:12px">Это подсказка по словарю, а не юридическая проверка. Фит с иноагентом проверь отдельно — по реестру Минюста.</p>`}}
 mod=`<div class="mod" id="lym" onclick="if(event.target===this){mod='';render()}"><div>${head}${res}<button class="ghost" onclick="mod='';render()">Закрыть</button></div></div>`;render();try{if(R){const e=document.querySelector('#lym .c');e&&e.scrollIntoView({block:'start'})}}catch(e){}}
function pl(n,a,b,c){const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c}
function lyGo(){const el=document.getElementById('lyt');LYT=el?el.value:LYT;LYR=lxRun(LYT);const p=P(),r=LYID&&p&&(p.releases||[]).find(x=>x.id===LYID);if(r){r.lyr=LYT.slice(0,8000);r.lyrL=LYR.lv;r.lyrD=today()}else S.lyr=LYT.slice(0,8000);try{save()}catch(e){}lyDraw()}
const LYOK=p=>!!p&&!/^(ins|el)$/.test(p.role||'');
{const _tO303=taskOpen;taskOpen=function(id){const r=_tO303.apply(this,arguments);try{const p=P(),x=p&&p.tasks.find(t=>t.id===id);if(x&&!x.done&&LYOK(p)&&/^Отгрузка дистрибьютору/.test(x.title||'')&&typeof mod==='string'&&mod&&!mod.includes('lyOpen(')){const rl=(p.releases||[]).find(z=>z.id===x.rid),st=rl&&rl.lyrL?{r:' · 🔴 есть риск',y:' · 🟡 есть замечания',g:' · 🟢 проверен'}[rl.lyrL]:'';const a=`<button class="btn" onclick="mod='';openDone('${id}')">`;if(mod.includes(a)){mod=mod.replace(a,`<button class="ghost" onclick="lyOpen('${x.rid||''}')">🛡 Проверить текст перед отгрузкой${st}</button>`+a);render()}}}catch(e){}return r}}
