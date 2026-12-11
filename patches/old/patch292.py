#!/usr/bin/env python3
"""ТММ v292 — владелец 28.11, журнал «Что передать в чат разработки»:
1) Вход без данных на сервере: кнопка «Открыть ТММ» в сообщении бота «Вход выполнен» ведёт на /#tglogin=<id> —
   приложение, открытое из Telegram (другой браузер), само завершает вход. При синхронизации: на сервере пусто,
   а артист на устройстве есть — отправляем данные сразу.
2) Знакомство, прерванное после имени (артист создан, стратегии/задач/релизов нет; перезагрузка или выход),
   продолжается с вопроса про трек — дальше план релиза или план «между релизами», а не пустой экран.
3) Просрочки старше 7 дней на «Главной» сворачиваются в одну строку «⏰ Пропущено N — начать заново?»
   с кнопкой «Начать заново» (раскладывает их с сегодняшнего дня, не больше дневного лимита). Свежие — как раньше.
Маркер /*TMM-W292*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W292*/' in s: sys.exit('Патч 292 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ожидалось %d: %r'%(c,n,a[:100]))
    s=s.replace(a,b)
# 3. просрочки
rep("function todayBlock(p){const t=today(),l=p.tasks.filter(x=>!x.done&&x.date<=t).sort(cmpT),od=l.filter(x=>x.date<t).length;return `${od?",
    "/*TMM-W292*/function odOld(p){const b=add(today(),-7);return p.tasks.filter(x=>!x.done&&x.date<b)}\n"
    "function odRestart(){const p=P();if(!p)return;const t=today(),cnt={};p.tasks.filter(x=>!x.done&&x.date>=t).forEach(x=>{cnt[x.date]=(cnt[x.date]||0)+1});const od=odOld(p).sort(cmpT);od.forEach(x=>{let d=t,g=0;while((cnt[d]||0)>=CAPN()&&g++<90)d=add(d,1);x.date=d;cnt[d]=(cnt[d]||0)+1});save();render();alert('Начали заново: '+od.length+' — разложил с сегодняшнего дня, не больше '+CAPN()+' в день')}\n"
    "function todayBlock(p){const t=today(),o7=odOld(p),oo=new Set(o7.map(x=>x.id)),l=p.tasks.filter(x=>!x.done&&x.date<=t&&!oo.has(x.id)).sort(cmpT),od=l.filter(x=>x.date<t).length;return `${o7.length?`<div class=\"c\" style=\"border-color:#7a4a16;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px\"><b style=\"flex:1 1 auto\">⏰ Пропущено ${o7.length} — начать заново?</b><button class=\"pill\" style=\"padding:8px 14px;font-size:14px;width:auto\" onclick=\"odRestart()\">Начать заново</button></div>`:''}${od?")
# 2. продолжить знакомство
rep("if(!p||ob>=2){A.className='ob';",
    "/*TMM-W292*/if(!ob&&p&&p.cr&&!p.pos&&!(p.tasks||[]).length&&!(p.releases||[]).length&&!mod){ob=3;flow=null;tab='home';sub=null}\n if(!p||ob>=2){A.className='ob';")
# 1а. на сервере пусто — отправить
rep("}else if(a.dirty)syPush()}catch(e){}}","}else if(a.dirty||(!r.b.data&&S.p&&S.p.length))syPush()}catch(e){}}")
# 1б. вход по ссылке из бота
i=s.find("setTimeout(tgPoll,300)}}catch(e){}")
if i<0: sys.exit('tgreq')
j=i+len("setTimeout(tgPoll,300)}}catch(e){}")
s=s[:j]+"/*TMM-W292*/try{const m=/tglogin=([A-Za-z0-9_-]{10,40})/.exec(location.hash||'');if(m){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(!AU.cur){TG.id=m[1];TG.link=TG.link||'';TG.exp=Date.now()+600e3;au='tgw';TG.q=0;setTimeout(tgPoll,300)}}}catch(e){}"+s[j:]
s=s.replace("const WNV=291,WND='2026-11-28',WN=[","const WNV=292,WND='2026-11-28',WN=[['⏰','Старые просрочки — одной строкой','Задачи, пропущенные больше недели назад, не заваливают «Главную»: одна строка и кнопка «Начать заново».'],['🧭','Знакомство продолжится','Если закрыл приложение посреди знакомства, оно продолжится с того же места — и сразу будет план.'],",1)
if "WNV=292" not in s: sys.exit('WNV')
open(dst,'w',encoding='utf-8').write(s);print('OK patch292',len(s))
