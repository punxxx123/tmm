// v222: форматы скаута 29.10 («Саундтрек к…», «Сыграй мой трек», «Открытый куплет»), хуки, танец.
// node sc222.js tmm.html — все строки OK.
const {boot,newUser}=require('./harness');
const file=process.argv[2]||'tmm.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
const safe=(n,f)=>{try{f()}catch(e){T(n,false,'исключение: '+e.message)}};
const ad=(d,k)=>new Date(new Date(d+'T12:00:00Z').getTime()+k*864e5).toISOString().slice(0,10);
function plan(o){const h=boot(file);newUser(h,'Ск');h.R('render()');h.R(`P().genre=${JSON.stringify(o.g)};P().role='${o.role||'voc'}';P().stg=${o.stg==null?1:o.stg};P().pos={arch:['hero'],face:${o.face==null?1:o.face},opn:1,plat:['ВК']};P().brief=${JSON.stringify(o.br||null)};S.goal=${o.goal||2}`);
 const D=h.R(`add(today(),${o.lead||40})`);const L=JSON.parse(h.R(`JSON.stringify(mkTasks({name:'X',date:'${D}',type:'Сингл',rh:'${o.rh||'w'}',lv:'p',pitch:true,ht:true,rid:'r',vp:${JSON.stringify(o.vp||['ВК','TikTok','Instagram'])},rd:{}}))`));return {h,D,L,t0:h.R('today()')}}
const has=(L,vf)=>L.find(t=>t.vf===vf);
safe('жанры и роли',()=>{
 const M=[['Хип-хоп','voc',1,0,1],['Фонк','voc',1,0,0],['Рэп','voc',1,0,0],['Поп','voc',1,1,0],['Инди','voc',1,1,0],['Лоу-фай','el',1,0,0],['Рок','voc',0,1,0],['Рок','ins',0,1,0],['Шансон','voc',0,1,0],['Эстрада','voc',0,1,0],['Электроника','el',1,0,0],['Хаус','el',1,0,0],['Рэп','el',1,0,0]];
 for(const [g,role,sn,ch,ov] of M){const {L}=plan({g,role,br:g==='Хип-хоп'?{lyr:'текст'}:null});const r=[!!has(L,'sndt'),!!has(L,'chords'),!!has(L,'openv')].map(Number).join('');T(`${g}/${role}: саундтрек ${sn}, аккорды ${ch}, открытый куплет ${ov}`,r===[sn,ch,ov].join(''),r)}});
safe('ступень 0 и открытый куплет',()=>{const {L}=plan({g:'Хип-хоп',stg:0,br:{lyr:'текст'}});T('ступень 0: «Открытый куплет» не ставим (некому отвечать)',!has(L,'openv'));T('ступень 0: «Саундтрек к…» остаётся',!!has(L,'sndt'))});
safe('окна дат и поля',()=>{for(const g of ['Хип-хоп','Поп','Рок','Инди']){const {L,D,t0}=plan({g,br:{lyr:'текст'}});for(const vf of ['sndt','chords','openv']){const t=has(L,vf);if(!t)continue;
 T(`${g}/${vf}: после выхода, в окне D+1…D+16, ph post`,t.date>=ad(D,1)&&t.date<=ad(D,16)&&t.ph==='post'&&t.date>=t0,t.date+' / релиз '+D);
 T(`${g}/${vf}: id, релиз, видео, площадки, без undefined`,t.id&&t.rid==='r'&&t.type==='video'&&t.pl.length>0&&!/undefined|NaN|null/.test(t.title+t.hint),t.title)}}});
safe('лимит цели дня',()=>{const bad=[];for(const g of ['Рэп','Поп','Рок','Фонк'])for(const goal of [1,2,3])for(const lead of [21,40,60])for(const rh of ['l','w','x']){const {L,D}=plan({g,goal,lead,rh});const c={};L.forEach(t=>{c[t.date]=(c[t.date]||0)+(t.fx?goal:1)});
 const nw=L.filter(t=>['sndt','chords','openv'].includes(t.vf));nw.forEach(t=>{if(c[t.date]>goal&&t.date!==D)bad.push(`${g} цель ${goal} срок ${lead} ${rh}: ${t.vf} ${t.date} (${c[t.date]})`)})}
 T('новые форматы не ставятся в день, где уже больше цели дня',!bad.length,bad.slice(0,4).join('; '))});
safe('тексты',()=>{const a=plan({g:'Рок',role:'ins'}),c=has(a.L,'chords');T('инструменталист: «главная тема», ноты или табы, без «аккорды припева» и «поёшь»',c&&/главная тема/.test(c.title)&&/табы/.test(c.hint)&&!/поёшь|подпеваешь|припев с вокалом/.test(c.hint),c&&c.title);
 const b=plan({g:'Рок',role:'voc'}),cv=has(b.L,'chords');T('вокалист: «аккорды припева», подсказка для тех, кто не играет',cv&&/аккорды припева/.test(cv.title)&&/минусовку/.test(cv.hint));
 const n=plan({g:'Хип-хоп',face:0,br:{lyr:'текст'}});const s=has(n.L,'sndt'),o=has(n.L,'openv');T('без лица: в «Саундтрек к…» и «Открытом куплете» руки, силуэт или экран',s&&o&&/руки/.test(s.hint)&&/голос за кадром/.test(o.hint)&&!/ты читаешь свой куплет/.test(o.hint));
 const e=plan({g:'Электроника',role:'el'}),se=has(e.L,'sndt');T('электроника: «Саундтрек к…» про дроп, без «припев»',se&&/дроп/.test(se.hint)&&!/припев/.test(se.hint),se&&se.hint.slice(0,120));
 T('«Открытый куплет» помечен «по желанию»',/по желанию/.test(has(plan({g:'Лирический рэп'}).L,'openv').title))});
safe('справочники',()=>{const h=boot(file);newUser(h);T('новые форматы в VFN и VFT, но не в VFH (не попадают в «Эксперимент»)',h.R(`['sndt','chords','openv'].every(k=>VFN[k]&&VFT[k]&&!(k in VFH))`));
 T('хуки: «Ты знаешь, что ты сделал(а)» до и после, «Название трека прозвучит в последней строчке» до',h.R(`HKPRE.includes('Ты знаешь, что ты сделал(а)')&&HKPOST.includes('Ты знаешь, что ты сделал(а)')&&HKPRE.includes('Название трека прозвучит в последней строчке')`));
 T('«Танец или тренд»: без сложной хореографии',/Сложную хореографию не ставь/.test(h.R('VFH.dance')))});
safe('прошедший релиз',()=>{const h=boot(file);newUser(h);h.R(`P().genre='Рэп';P().stg=1`);const L=JSON.parse(h.R(`JSON.stringify(mkTasks({name:'X',date:add(today(),-3),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,rid:'r',vp:['ВК','TikTok'],rd:{}}))`));T('релиз в прошлом: новые задачи не раньше сегодня',L.filter(t=>['sndt','chords','openv'].includes(t.vf)).every(t=>t.date>=h.R('today()')))});
safe('случайные планы',()=>{let e=0;const G=['Рэп','Поп','Рок','Инди','Фонк','Эстрада','Шансон','Лоу-фай','Электроника','Джаз',''],R=['voc','ins','el'];for(let i=0;i<300;i++){try{const {L}=plan({g:G[i%G.length],role:R[i%3],stg:i%3,face:i%2,goal:1+i%3,lead:[5,14,21,40,60][i%5],vp:[['ВК','TikTok'],['Instagram'],['ВК','Telegram','YouTube','TikTok','Instagram']][i%3]});if(L.some(t=>/undefined|NaN/.test(t.title+(t.hint||''))||!t.id))e++}catch(x){e++}}T('300 случайных планов без ошибок и undefined',!e,String(e))});
// v223: «Открытый куплет» только классический хип-хоп и текстовики
safe('открытый куплет: кому',()=>{const C=[['Хип-хоп',{lyr:'текст'},1],['Олдскул-рэп',{str:'тексты и рифмы'},1],['Бумбэп',{lyr:'текст'},1],['Лирический рэп',null,1],['Рэп',{lyr:'текст'},1],['Русский рэп',{str:'панчлайны'},1],
 ['Хип-хоп',{lyr:'музыка'},0],['Хип-хоп',null,0],['Рэп',{lyr:'поровну',str:'голос'},0],['Трэп',{lyr:'текст'},0],['Дрилл',{lyr:'текст'},0],['Мелодик-рэп',{lyr:'текст'},0],['Клауд-рэп',{lyr:'текст'},0],['Эмо-рэп',{lyr:'текст'},0],['Поп-рэп',{lyr:'текст'},0],['Мемфис-рэп',{lyr:'текст'},0],['Рейдж',{lyr:'текст'},0],['Плагг',{lyr:'текст'},0]];
 const bad=[];for(const [g,br,w] of C){const {L}=plan({g,br});if(!!has(L,'openv')!==!!w)bad.push(g+' '+JSON.stringify(br)+' → '+(w?'нет':'есть'))}
 T('«Открытый куплет» только у классического хип-хопа и текстовиков (18 сочетаний)',!bad.length,bad.join('; '));
 const i=plan({g:'Хип-хоп',role:'ins',br:{lyr:'текст'}});T('инструменталисту «Открытого куплета» нет',!has(i.L,'openv'))});
console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
