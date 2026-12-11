#!/usr/bin/env python3
"""ТММ v257 — звук и показ нового трека (владелец 05.11, «После полуночи» на ВЫХОДНЕ: «непонятно, какой звук: петь что-то?
я вживую без автотюна петь не умею и не хочу» + аудит: не ограничивать звук голосом/живым звуком/библиотекой; убрать жёсткое
«сниппеты за 3 недели» — учитывать календарь релиза; не требовать каждый раз снимать новый материал).
1) Звук до показа трека (при показе задачи, старые задачи тоже): одна понятная строка — петь не нужно: звук места,
   свой вышедший трек (если есть) или библиотека площадки; «Новый трек не ставим до <дата>» — дата из релиза.
   Поёт вживую — добавляется «можно и спеть старую песню или кавер». Голосовые рубрики — «просто говоришь».
2) Профиль: p.pos.sing=0 «Не пою вживую в кадре» (кнопка в «Стратегии» рядом с лицом, план будущих релизов пересобирается):
   «Голос без обработки» заменяется роликом на готовом треке (x.rbS — исходник, вернётся), не предлагается при замене;
   «Тренировка артиста» без распевки, «Тизер 2» без распевки, сниппет — «открываешь рот под запись», кавер — можно
   записанной версией с обработкой.
3) Релиз: «🎧 Новый трек показываем» — за 3 недели (по умолчанию) / за 2 недели / за неделю (r.rd.shw). Сниппеты,
   тесты хука и пресейв со звуком трека сдвигаются не раньше этой даты; «за неделю» — без тестов хука (не успеть).
   SHW по релизу: shwOf(o) — trkOpen, rbHint, «Старт с нуля», карточка релиза.
4) «Нет материала» у видео: «не обязательно снимать заново — собери из уже снятых кадров, если подходят по настроению».
Маркер /*TMM-SN257*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-SN257*/' in s: sys.exit('Патч 257 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ожидалось %d: %r'%(c,n,a[:100]))
    s=s.replace(a,b)
DEF=r"""/*TMM-SN257*/const shwOf=o=>{let r=null;try{const p=P();r=o&&o.date&&o.rd&&!o.rid?o:(p&&(p.releases||[]).find(q=>q.id===(o&&o.rid)))}catch(e){}const v=r&&r.rd&&+r.rd.shw;return v===7||v===14?v:21};
const sngOf=p=>!(p&&p.pos&&p.pos.sing===0);
const NOSG=['После полуночи','Одним дублем','Трек в пути','Трек в неожиданном месте','Где живёт этот трек'];
const SNGX=[['распевка, дикция, сцена','дикция, сцена, работа с камерой'],['вокальная распевка или аккорды','аккорды или бит'],['ты крупно поёшь под фрагмент','ты крупно открываешь рот под запись фрагмента — петь вживую не нужно'],['ты исполняешь кусок популярного трека в своём стиле: под гитару, свой бит или акапелла.','ты исполняешь кусок популярного трека в своём стиле. Петь вживую не обязательно: запиши кавер как трек, с обработкой, и сними под него кадры или открывай рот под запись.']];
const SNW0=['Звук: новый трек пока не показываем — твой голос, живой звук или музыка из библиотеки площадки. Сниппеты нового трека начнём за 3 недели до релиза.','Звук: твой голос, живой звук с места или фоновая музыка из библиотеки площадки. Новый трек пока не используем — сниппеты начнём за 3 недели до релиза.','Звук: твой голос или живой звук. Новый трек пока не показываем.','Звук: из нового трека — максимум 2–3 секунды, без припева и узнаваемых строк.'];
const SNDM='Звук: твой голос 15–30 секунд — распевка, старая песня или кавер. Из нового трека — максимум 2–3 секунды, без припева и узнаваемых строк: сниппеты начнём за 3 недели до релиза.',SNVO='Звук: твой голос. Новый трек пока не ставим — сниппеты начнём за 3 недели до релиза.';
const SNNM=' Не обязательно снимать заново: собери ролик из уже снятых кадров — со съёмочного дня или старых видео, если они подходят по настроению.';
function sndFix(p,x,h){if(!h||!x)return h;const sg=sngOf(p);if(!sg)SNGX.forEach(([a,b])=>{if(h.indexOf(a)>=0)h=h.split(a).join(b)});
 if(x.type==='video'&&h.indexOf('уже снятых кадров')<0)h=h.replace(/(Нет материала: [^\n]*)/,'$1'+SNNM);
 const r=p&&x.rid&&(p.releases||[]).find(q=>q.id===x.rid);if(!r||!vd(r.date)||!x.date||x.date>=r.date)return h;
 const rv=add(r.date,-shwOf(r)),dl=nice(rv).replace(/ 20\d\d$/,''),warm=x.date<rv,
  W='Звук: петь не нужно — возьми звук места (улица, дождь, шаги, такси — снимай со звуком телефона), свой уже вышедший трек, если он есть, или музыку из библиотеки площадки под настроение ролика.'+(sg?' Можно и спеть вживую старую песню или кавер.':'')+' Новый трек не ставим до '+dl+': с этого дня начинаются сниппеты.';
 if(warm){SNW0.forEach(a=>{if(h.indexOf(a)>=0)h=h.split(a).join(W)});
  if(h.indexOf(SNDM)>=0)h=h.split(SNDM).join(sg?'Звук: твой голос вживую 15–30 секунд — старая песня или кавер. Новый трек не ставим до '+dl+'.':W);
  if(h.indexOf(SNVO)>=0)h=h.split(SNVO).join('Звук: твой голос — просто говоришь, петь не нужно. Новый трек не ставим до '+dl+'.');
  h=h.replace(/Звук: фрагмент нового трека(?:, 10–\d+ секунд)?\./g,W)}
 h=h.replace(/Сниппеты нового трека начнём за 3 недели до релиза\./g,'Новый трек — с '+dl+'.').replace(/сниппеты начнём за 3 недели до релиза/g,'новый трек — с '+dl);
 return h}
Object.keys(VFXD).forEach(k=>{if(k!=='reveal'&&VFXD[k]&&typeof VFXD[k][2]==='string'&&VFXD[k][2].indexOf('уже снятых')<0)VFXD[k][2]=VFXD[k][2].replace(/\.?$/,'.')+' Или собери ролик из уже снятых кадров, если они подходят по настроению.'});
function singTog(){const p=P();if(!p||!p.pos)return;p.pos.sing=p.pos.sing===0?1:0;let n=0;(p.releases||[]).forEach(r=>{if(r.date>=today()&&p.tasks.some(t=>t.rid===r.id&&!t.done)){regen(p,r);n++}});save();render();alert(p.pos.sing===0?'Готово: в задачах не будет живого пения — звук места, твои вышедшие треки или библиотека площадки'+(n?', план перестроен':''):'Готово: живое пение снова можно'+(n?', план перестроен':''))}
function shwSet(id,v){const p=P(),r=p&&p.releases.find(x=>x.id===id);if(!r)return;r.rd=r.rd||{};r.rd.shw=+v;if(vd(r.date)&&r.date>today())regen(p,r);save();render();alert('Новый трек показываем с '+nice(add(r.date,-shwOf(r))).replace(/ 20\d\d$/,'')+'. Раньше этой даты в роликах — звук места, твои вышедшие треки или библиотека площадки'+(+v===7?'. Тесты хука убраны: за неделю их не успеть':''))}
"""
rep("var _RDY=true,_RDN=false;",DEF+"var _RDY=true,_RDN=false;")
# показ: list + taskOpen
rep("visFix(P(),x.hint)","sndFix(P(),x,visFix(P(),x.hint))")
rep("visFix(p,x.hint)","sndFix(p,x,visFix(p,x.hint))")
# SHW по релизу
rep("function trkOpen(t,D){if(!t||!t.hint||!D||!t.date||t.date<add(D,-SHW)","function trkOpen(t,D){if(!t||!t.hint||!D||!t.date||t.date<add(D,-shwOf(t))")
rep("const early=D&&x.date&&x.date<add(D,-SHW);let nn=early?(used.has('Голос без обработки')?null:'Голос без обработки'):",
    "const early=D&&x.date&&x.date<add(D,-shwOf(x));let nn=early?((sngOf(p)?['Голос без обработки']:[]).concat(['После полуночи','Одним дублем']).find(k=>!used.has(k))||null):")
rep("warm=D?x.date<add(D,-SHW):x.ph==='warm'","warm=D?x.date<add(D,-shwOf(x)):x.ph==='warm'")
rep("' · с '+sh(add(D,-SHW))+' —","' · с '+sh(add(D,-shwOf(r)))+' —")
# «Голос без обработки» для тех, кто не поёт вживую — после блока «до 50»
rep("x.rbt='';delete x.rbZ;return rbHint(x,p,D)}}\n const n=(x.title||'').replace(/^Рубрика: /,'');let rr=",
    "x.rbt='';delete x.rbZ;return rbHint(x,p,D)}}\n {const n3=(x.title||'').replace(/^Рубрика: /,'');if(!sngOf(p)&&n3==='Голос без обработки'&&!x.cu){const used=new Set(((p&&p.tasks)||[]).filter(t=>t!==x&&t.rid===x.rid).map(t=>(t.title||'').replace(/^Рубрика: /,'')));(window._NWU||[]).forEach(k=>used.add(k));const nn=NOSG.find(k=>!used.has(k));if(nn){if(window._NWU)window._NWU.push(nn);x.rbS=n3;x.title='Рубрика: '+nn;x.rbt=RDYD[nn].t;x.rbb='mus';if(x.rb)x.rb=nn}}else if(sngOf(p)&&x.rbS&&NOSG.includes(n3)){x.title='Рубрика: '+x.rbS;if(x.rb)x.rb=x.rbS;x.rbt='';delete x.rbS;return rbHint(x,p,D)}}\n const n=(x.title||'').replace(/^Рубрика: /,'');let rr=")
# rbSwap: не предлагать «Голос без обработки», если не поёт
rep("&&!(na&&NARC.includes(z.n)));","&&!(na&&NARC.includes(z.n))&&!(!sngOf(p)&&z.n==='Голос без обработки'));")
# сдвиг показа трека по релизу
rep(" if(f.date)out.forEach(q=>trkOpen(q,f.date));\n {const pz=P();",
    " {const sw=f.rd&&(+f.rd.shw===7||+f.rd.shw===14)?+f.rd.shw:0;if(sw&&f.date){const rv=add(f.date,-sw);if(sw===7)for(let i=out.length-1;i>=0;i--)if(out[i].vf==='hookt')out.splice(i,1);let d=rv;out.filter(q=>q.date<rv&&(q.vf==='snip'||q.vf==='hookt'||/^Пресейв: (сторис со ссылкой|видео с призывом)/.test(q.title||''))).sort((a,b)=>a.date<b.date?-1:1).forEach(q=>{q.date=d<f.date?d:add(f.date,-1);d=add(d,1)})}}\n if(f.date)out.forEach(q=>trkOpen(q,f.date));\n {const pz=P();")
# кнопка в «Стратегии»
rep("<button class=\"ghost\" onclick=\"sbStart()\">Изменить бриф и архетипы</button>`}\nfunction faceTog(){",
    "<button class=\"ghost\" onclick=\"singTog()\">${p.pos.sing===0?'🎤 Я пою вживую в кадре':'🎤 Не пою вживую в кадре'}</button><button class=\"ghost\" onclick=\"sbStart()\">Изменить бриф и архетипы</button>`}\nfunction faceTog(){")
# карточка релиза
rep("onchange=\"arcTog('${r.id}',this.checked)\"></label>",
    "onchange=\"arcTog('${r.id}',this.checked)\"></label><label class=\"row\" style=\"padding:10px 0;gap:12px;align-items:center\"><span style=\"flex:1\">🎧 Новый трек показываем<small class=\"mut\" style=\"display:block;font-size:13px\">С этого дня в роликах звучит новый трек. Раньше — звук места, твои вышедшие треки или библиотека площадки</small></span><select style=\"width:auto;margin:0\" onchange=\"shwSet('${r.id}',this.value)\">${[[21,'за 3 недели'],[14,'за 2 недели'],[7,'за неделю']].map(([v,l])=>`<option value=\"${v}\" ${shwOf(r)===v?'selected':''}>${l}</option>`).join('')}</select></label>")
open(dst,'w',encoding='utf-8').write(s);print('OK patch257',len(s))
