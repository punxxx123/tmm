// Быстрый старт (v203): 4 шага знакомства и план. node ob203.js tmm.html
// QA 17.12: с v368 площадки на шаге 4 не отмечены заранее — тест отмечает flow.vp сам.
const {boot}=require('./harness');
const file=process.argv[2]||'tmm.html';const out=[];const T=(n,ok,i)=>out.push((ok?'OK  ':'BUG ')+n+(i?' — '+i:''));
const safe=(n,f)=>{try{f()}catch(e){T(n,false,'исключение: '+e.message)}};
const txt=h=>h.R("document.getElementById('app').innerHTML").replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
function start(h){h.R(`AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S={p:[],cur:null,goal:2};ob=0;render()`)}
function step1(h,role){h.els['#pn']={value:'Лиса'};h.els['#pg']={value:'Инди-поп'};if(role!==undefined)h.R(`obRoleSet(${role})`);h.R('newP()')}
function step2(h){h.R(`stgA('rel',1);stgA('subs',1);stgA('wait',1);stgSave(1)`)}
function me(h,a){h.R('render()');const q=JSON.parse(h.R('JSON.stringify(OBQ().map(q=>[q[0],q[3]]))'));const A=a||{face:0,opn:1,trt:[0,4]};for(const [k] of q){if(k==='trt')A.trt.forEach(i=>h.R(`obMeA('trt',${i})`));else h.R(`obMeA('${k}',${A[k]})`)}h.R('obMeNext()');h.R("obModel('classic')")}
function vp(h){if(!(+h.R('(flow.vp||[]).length')>0))h.R("flow.vp=['TikTok','ВК']")}
function track(h,lead){h.R('render()');h.R(`flow.name='Первый снег';flow.date=add(today(),${lead||35});flow.type='Сингл'`);vp(h);h.R('obRelNext()')}
safe('путь новичка',()=>{const h=boot(file);start(h);let t=txt(h);
 T('после входа сразу «Знакомимся», шаг 1 из 4',/Знакомимся/.test(t)&&/1 из 4/.test(t)&&!/Установи ТММ/.test(t)&&+h.R('ob')===1,t.slice(0,80));
 T('вопрос «Что ты делаешь в музыке?»',/Что ты делаешь в музыке/.test(t),'');
 step1(h);T('без роли профиль не создаётся',+h.R('S.p.length')===0&&/Выбери, чтобы идти дальше/.test(txt(h)),'');
 step1(h,0);T('с ролью — шаг 2 «Где ты сейчас»',+h.R('S.p.length')===1&&+h.R('ob')===3&&/2 из 4/.test(txt(h))&&/Где ты сейчас/.test(txt(h)),'ob='+h.R('ob'));
 t=txt(h);T('3 вопроса, роль не повторно',!/Что ты делаешь в музыке/.test(t)&&/Сколько твоих треков/.test(t)&&!/\b4 Есть люди/.test(t),'');
 T('дата создания',h.R('P().cr')===h.R('today()'),'');
 step2(h);T('шаг 3 «Немного о тебе»',+h.R('ob')===8&&/3 из 4/.test(txt(h))&&/Немного о тебе/.test(txt(h))&&/Покажешь лицо/.test(txt(h))&&/личной жизни/.test(txt(h))&&/характер/.test(txt(h)),'ob='+h.R('ob'));
 T('ступень и роль сохранены',h.R('P().stg')!==null&&h.R('P().role')==='voc','');
 h.R('obMeNext()');T('без ответов не пускает',+h.R('ob')===8&&/Ответь, чтобы идти дальше/.test(txt(h)),'');
 h.R('navBack()');T('«назад» с шага 3 к ступени',+h.R('ob')===3,'');h.R('ob=8;render()');
 me(h);T('шаг 4 «Твой трек», «Создать план»',+h.R('ob')===7&&/Твой трек/.test(txt(h))&&/4 из 4/.test(txt(h))&&/Создать план/.test(txt(h)),'ob='+h.R('ob'));
 T('ответы о себе сохранены',h.R("P().brief.face==='да'&&P().brief.opn==='немного личного'&&P().brief.trt.length===2"),'');
 T('площадки НЕ отмечены заранее (решение 16.12, v368)',+h.R('(flow.vp||[]).length')===0,h.R('JSON.stringify(flow.vp)'));
 h.R("flow.name='';flow.date=add(today(),35)");vp(h);h.R('obRelNext()');T('без названия план не создаётся',+h.R('ob')===7&&h.al.some(x=>/называется трек/.test(x))&&+h.R('P().releases.length')===0,'');
 h.R("flow.name='Первый снег';flow.date=add(today(),-3)");h.R('obRelNext()');T('прошедшая дата не принимается',+h.R('ob')===7,'');
 h.R("flow.date=add(today(),35)");h.R('navBack();render()');T('«назад» к «о себе», данные не теряются',+h.R('ob')===8&&h.R('flow.name')==='Первый снег'&&/class="chip on"[^>]*>да</.test(h.R("document.getElementById('app').innerHTML")),'');h.R('obMeNext()');
 track(h);
 T('план создан, знакомство закончено',+h.R('ob')===0&&+h.R('P().releases.length')===1&&+h.R('P().tasks.length')>20,'задач '+h.R('P().tasks.length'));
 T('предварительная стратегия mini',h.R('!!(P().pos&&P().pos.mini&&P().pos.arch.length)')&&h.R('P().pos.face')===1,h.R('JSON.stringify(P().pos)'));
 T('площадки стратегии — из трека',h.R("JSON.stringify(P().pos.plat)")===h.R("JSON.stringify(P().releases[0].vp)"),'');
 const sb=JSON.parse(h.R("JSON.stringify(P().tasks.find(t=>t.sbT))"));T('«Собери стратегию артиста» на завтра, +60',sb&&sb.date===h.R('add(today(),1)')&&sb.xp===60&&!sb.rid,sb&&sb.date);
 h.R("tab='home';relV=null;render()");t=txt(h);
 T('превью «Похоже, ты — …» и 3 идеи',/Похоже, ты — /.test(t)&&/Собрать полную стратегию/.test(t)&&+h.R(`(document.getElementById('app').innerHTML.match(/data-tour="pv"[\\s\\S]*?<ol[^>]*>([\\s\\S]*?)<\\/ol>/)||['',''])[1].split('<li').length-1`)===3,'');
 T('нет undefined/NaN',!/undefined|NaN/.test(t),'');
 T('в первый день нет карточек соцсетей и установки',!/Соцсети оформлены\?/.test(t)&&!/Добавь ТММ на экран/.test(t),'');
 h.setDay(1);h.R('render()');T('со второго дня карточка соцсетей',/Соцсети оформлены\?/.test(txt(h)),'');
 h.R("P().pos.pvX=1;render()");T('«Дособери стратегию»',/Дособери стратегию/.test(txt(h))&&!/Похоже, ты — /.test(txt(h)),'');
 h.R("tab='more';sub='pos';render()");T('в Профиле «предварительная стратегия»',/Это предварительная стратегия/.test(txt(h)),'');
 h.R("tab='home';sub=null;render()");const id=h.R("P().tasks.find(t=>t.sbT).id");h.R(`taskOpen('${id}')`);T('задача открывает бриф',h.R("tab==='more'&&sub==='pos'&&!!sb"),'');
 T('бриф с ответами знакомства',h.R("sb.d.face==='да'&&sb.d.trt.length===2"),'');
 const xp0=+h.R('P().xp');h.R(`sb.d=Object.assign(sb.d,{goal:['узнаваемость'],lyr:'поровну',hum:'нет',swr:'нет',insp:'Земфира',age:['18–24'],sex:'все поровну',int:['кино и книги'],city:'Пермь',emo:['ностальгию'],str:'тексты',wk:'редко выкладываю',hob:'фото',val:['искренность'],fear:'быть непонятым',idea:'о первой зиме в новом городе'});sb.pk=aPick(sb.d);sbDone()`);
 T('полный бриф: mini снят, задача закрыта, опыт',h.R('!P().pos.mini')&&h.R('P().tasks.find(t=>t.sbT).done')&&+h.R('P().xp')>xp0,'опыт +'+(+h.R('P().xp')-xp0));
 T('предлагает пересобрать план',/Пересобрать/.test(h.R('mod')),'');
 h.R('stgRegen()');T('пересборка без дублей задачи брифа',+h.R("P().tasks.filter(t=>t.sbT).length")===1,'');
 h.R("mod='';tab='home';render()");T('после брифа превью не показываются',!/Похоже, ты — |Дособери стратегию/.test(txt(h)),'');
});
safe('без трека',()=>{const h=boot(file);start(h);step1(h,1);step2(h);me(h,{face:2,opn:0,trt:[3,13]});h.R('render();obRelSkip()');
 T('«Трека пока нет»: профиль и стратегия есть, релиза нет',+h.R('ob')===0&&+h.R('P().releases.length')===0&&h.R('!!P().pos.mini'),'');
 T('задача брифа на сегодня',h.R("P().tasks.find(t=>t.sbT).date")===h.R('today()'),'');
 h.R("tab='home';render()");const t=txt(h);T('«Выпустить релиз» и превью',/Выпустить релиз/.test(t)&&/Похоже, ты — /.test(t),'');
 T('инструменталист',h.R('P().role')==='ins','');
 T('«не показываю лицо», «только музыку»',h.R('P().pos.face')===0&&h.R('P().pos.opn')===0,'');});
safe('второй артист',()=>{const h=boot(file);start(h);step1(h,0);step2(h);me(h);track(h);h.R('S.tut=1;S.lbl=1;S.cur=null;ob=1;render()');T('второй артист: короткое знакомство',/Знакомимся/.test(txt(h))&&/Новый артист/.test(txt(h)),'');
 h.els['#pn']={value:'Второй'};h.els['#pg']={value:'Рок'};h.R('obRoleSet(0);newP()');step2(h);me(h,{face:1,opn:2,trt:[1]});track(h,50);T('второй артист со своим планом',+h.R('S.p.length')===2&&+h.R('P().releases.length')===1&&h.R('P().name')==='Второй','')});
safe('мини-расшифровка',()=>{const h=boot(file);start(h);step1(h,0);step2(h);const bad=[],few=[];const tr=JSON.parse(h.R("JSON.stringify(BQ[2][1].find(q=>q[0]==='trt')[3])"));let n=0;
 for(let f=0;f<3;f++)for(let o=0;o<3;o++)for(let a=0;a<tr.length;a+=2)for(let b=1;b<tr.length;b+=5){if(a===b)continue;n++;h.R(`P().brief={face:['да','иногда','нет'][${f}],opn:['только музыку','немного личного','всё открыто'][${o}],trt:[${JSON.stringify(tr[a])},${JSON.stringify(tr[b])}]};P().pos={arch:aPick(P().brief).length?aPick(P().brief):['creator'],plat:['ВК'],opn:${o===0?0:o===2?2:1},face:${f===2?0:1},mini:1}`);
  const D=JSON.parse(h.R('JSON.stringify(decData(P()))')),s=JSON.stringify(D),ids=(D.find(x=>x[0]==='Что снимать')||[0,[]])[1];if(/undefined|NaN|null/.test(s))bad.push(tr[a]+'+'+tr[b]);if(ids.length<3)few.push(tr[a]+'+'+tr[b]+':'+ids.length);
  const c=h.R('pvCard(P())');if(!/Похоже, ты — /.test(c)||/undefined/.test(c))bad.push('карточка '+tr[a])}
 T('мини-расшифровка на '+n+' сочетаниях без undefined',!bad.length,bad.slice(0,3).join('; '));T('минимум 3 идеи',!few.length,few.slice(0,3).join('; '))});
console.log(out.join('\n'));if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
