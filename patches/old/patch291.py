#!/usr/bin/env python3
"""ТММ v291 — владелец 28.11 «все да» по утренней сводке 28.11 (ночной отчёт 28.11):
1) Окна задач в CAP209: «Мягкий запуск» — D−12…D−8 (не влезает — не ставим), «Финальная проверка перед релизом» — D−7…D−3,
   «Переход на слове» по цели дня больше не выпадает (остаётся в своём дне, лишней убирается рубрика).
2) Свои подтверждения вместо системного confirm() (cfm/cfYes, окно #cfmx поверх всего): ссылка не той площадки, автоплатёж,
   аккаунт лейбла, «Не получилось» для старых, удаление замера, дубль/соседний/прошедший релиз, восстановление копии.
   Подменённый confirm (тесты) работает как раньше.
3) Пустые дни новичка: obStart — если до плана 10+ дней, до 3 роликов без нового трека (NPLV) в свободные дни (t.gap1).
4) Бренды под возраст: аудитория 35+ без 17–24 — без «молодёжной одежды», «самокатов», «энергетиков», «стритвира».
5) Статистика: «🧪 эксперимент» не повторяет «🎯 лучший формат» про тот же формат.
Маркер /*TMM-W291*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W291*/' in s: sys.exit('Патч 291 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ожидалось %d: %r'%(c,n,a[:100]))
    s=s.replace(a,b)
# 1. окна
rep("if(q.ph==='pre'){lo=add(D,-7);hi=add(D,-1);if(lo<t0)lo=t0}",
    "/*TMM-W291*/if(q.vf==='soft'){lo=add(D,-12);hi=add(D,-8);if(lo<t0)lo=t0}else if(/^Финальная проверка перед релизом/.test(q.title||'')){lo=add(D,-7);hi=add(D,-3);if(lo<t0)lo=t0}else if(q.ph==='pre'){lo=add(D,-7);hi=add(D,-1);if(lo<t0)lo=t0}")
rep("if(to){cnt[d]--;cnt[to]=(cnt[to]||0)+1;q.date=to}else if((q._nw||/^Рубрика: /.test(q.title||''))&&q.ph!=='prep'){cnt[d]--;q._dr=1}",
    "if(to){cnt[d]--;cnt[to]=(cnt[to]||0)+1;q.date=to}else if((q._nw||/^Рубрика: /.test(q.title||''))&&q.ph!=='prep'&&q.vf!=='trans'){cnt[d]--;q._dr=1}")
# 2. подтверждения
CF=r'''/*TMM-W291*/var CFS=new Set();
function cfm(m,again,yes){if(CFS.has(m))return true;try{if(typeof confirm==='function'&&!/\[native code\]/.test(String(confirm)))return confirm(m)}catch(e){}
 try{const o=document.getElementById('cfmx');if(o)o.remove();const d=document.createElement('div');d.id='cfmx';d.className='mod';d.style.zIndex='70';d.innerHTML=`<div><p style="font-size:16px;line-height:1.5;margin:0 0 16px">${esc(m)}</p><button class="btn" id="cfy">${esc(yes||'Да')}</button><button class="ghost" id="cfn">Отмена</button></div>`;document.body.appendChild(d);
 const y=d.querySelector('#cfy'),n=d.querySelector('#cfn');if(y)y.onclick=()=>{CFS.add(m);d.remove();try{again&&again()}catch(e){}if(!document.getElementById('cfmx'))CFS.clear()};if(n)n.onclick=()=>{CFS.clear();d.remove()};d.onclick=e=>{if(e.target===d){CFS.clear();d.remove()}}}catch(e){}return false}
'''
rep("const OBST=[",CF+"const OBST=[")
rep("&&!confirm('Ссылка ведёт на '+lp[0]+', а задача для '+tp.join(', ')+'. Всё равно засчитать?'))return}",
    "&&!cfm('Ссылка ведёт на '+lp[0]+', а задача для '+tp.join(', ')+'. Всё равно засчитать?',()=>doneT(id),'Засчитать'))return}")
rep("if(!on&&!confirm('Отключить автопродление? Подписка останется до '+payD(PL&&PL.until)+', сохранённая карта будет удалена.'))return;",
    "if(!on&&!cfm('Отключить автопродление? Подписка останется до '+payD(PL&&PL.until)+', сохранённая карта будет удалена.',()=>payAuto(on),'Отключить'))return;")
rep("function lblOn(){if(!confirm('Включить аккаунт лейбла? Сможешь добавлять артистов и переключаться между ними. Во время беты бесплатно.'))return;",
    "function lblOn(){if(!cfm('Включить аккаунт лейбла? Сможешь добавлять артистов и переключаться между ними. Во время беты бесплатно.',()=>lblOn(),'Включить'))return;")
rep("onclick=\"if(confirm(\\'Отметить «Не получилось» у всех ${oldA.length} публикаций старше 5 дней без цифр?\\'))stSkipOld()\"",
    "onclick=\"if(cfm(\\'Отметить «Не получилось» у всех ${oldA.length} публикаций старше 5 дней без цифр?\\',stSkipOld,\\'Отметить\\'))stSkipOld()\"")
rep("if(!p||!confirm('Удалить замер за '+d+'?'))return;","if(!p||!cfm('Удалить замер за '+d+'?',()=>blDel(d,sv),'Удалить'))return;")
rep("r.date===f.date)&&!confirm('Релиз «'+nm+'» на эту дату уже есть. Создать ещё один?'))return;",
    "r.date===f.date)&&!cfm('Релиз «'+nm+'» на эту дату уже есть. Создать ещё один?',()=>mkRel(),'Создать'))return;")
rep("Лучше разнести на 3 недели. Всё равно создать?'))return}","Лучше разнести на 3 недели. Всё равно создать?',()=>mkRel(),'Всё равно создать'))return}")
rep("if(nb&&!f.gid&&!confirm('Рядом релиз «'","if(nb&&!f.gid&&!cfm('Рядом релиз «'")
rep("if(pd&&!confirm('Эта дата уже прошла. Соберу план «после выхода»: без подготовки и прогрева, только то, что ещё можно сделать. Создать?'))return;",
    "if(pd&&!cfm('Эта дата уже прошла. Соберу план «после выхода»: без подготовки и прогрева, только то, что ещё можно сделать. Создать?',()=>mkRel(),'Создать'))return;")
rep("if(!confirm('Заменить все текущие данные данными из поля? Отменить это будет нельзя.'))return",
    "if(!cfm('Заменить все текущие данные данными из поля? Отменить это будет нельзя.',()=>bkRestore(),'Заменить'))return")
# 3. пустые дни новичка
old3="n++})}\nfunction crashV"
i=s.find("function obStart(");j=s.find(old3,i)
if i<0 or j<0: sys.exit('obStart')
s=s[:j]+"n++});/*TMM-W291*/try{if(gap>=10&&typeof NPLV!=='undefined'){const pl=((p.pos&&p.pos.plat)||[]).filter(k=>FM[k]&&FM[k].includes('video')),PL=pl.length?pl:['TikTok','ВК'],used=new Set(p.tasks.map(t=>t.title));let m=0,vi=0;for(let k=3;k<gap-1&&m<3;k++){const d=add(t0,k);if(busy(d)||busy(add(d,-1))||busy(add(d,1)))continue;while(vi<NPLV.length&&used.has(NPLV[vi][0]))vi++;if(vi>=NPLV.length)break;const v=NPLV[vi++];p.tasks.push({id:uid(),rid:null,title:v[0],date:d,type:'video',ph:'warm',pl:PL.slice(),x:PL.length>1,xp:40,gap1:1,done:false,hint:v[1](p)});m++;k+=2}}}catch(e){}}\nfunction crashV"+s[j+len(old3):]
# 4. бренды под возраст
rep("L.push(['Коллаборации и бренды',uq([...(DBR[gFam(p.genre)]?['Под твой жанр: '+DBR[gFam(p.genre)]]:[]),...A.map(a=>a.br)])]);",
    "L.push(['Коллаборации и бренды',uq([...(DBR[gFam(p.genre)]?['Под твой жанр: '+DBR[gFam(p.genre)]]:[]),...A.map(a=>a.br)].map(x=>brAge(d,x)))]);")
rep("const OBST=[",r"""/*TMM-W291*/function brAge(d,x){try{const a=(d&&d.age)||[];if(!a.includes('35+')||a.some(z=>z==='до 17'||z==='18–24'))return x;return String(x).replace('молодёжная одежда','одежда и стиль').replace('самокаты','дача и отдых').replace('всё для вечеринок','всё для праздников').replace('энергетики','кофе и чай').replace('одежда и кроссовки, стритвир','одежда и обувь').replace('стритвир','одежда').replace(', игры',', хобби')}catch(e){return x}}
const OBST=[""")
# 5. 🎯 и 🧪 про одно и то же
rep("const _st289=stTips0;","/*TMM-W291*/const _st291=stTips0;stTips0=function(p){const o=_st291(p);try{const b=o.find(x=>/^🎯/.test(x.txt||'')),m=b&&(b.txt.match(/«(.+?)»/)||[])[1];if(m){const i=o.findIndex(x=>/^🧪/.test(x.txt||'')&&x.txt.includes(m));if(i>=0)o.splice(i,1)}}catch(e){}return o};\nconst _st289=stTips0;")
s=s.replace("const WNV=289,WND='2026-11-27',WN=[","const WNV=291,WND='2026-11-28',WN=[['🗓','Задачи — в своё время','«Мягкий запуск» и «Финальная проверка» больше не уезжают далеко от релиза.'],['💬','Свои окна подтверждений','Вопросы «точно создать?», «удалить замер?» и другие теперь в окне приложения — работают и внутри Claude.'],",1)
open(dst,'w',encoding='utf-8').write(s);print('OK patch291',len(s))
