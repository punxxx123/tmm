#!/usr/bin/env python3
"""ТММ v252 — цепочки задач и статус видеошота (аудит ВЫХОДНЕ, владелец 05.11 «делаем»).
- Цепочка контента релиза: 🎯 Выбери кусок → 🎬 Съёмочный день → ✂️ Монтаж → 📲 Публикации (сделано/всего) → 📊 Итоги.
  В окне каждого шага — блок «🔗 Цепочка»: шаги со статусом и датой, нажатие открывает шаг; итог прошлого шага;
  поле «📝 Итог шага» (x.out) — его видит следующий шаг (выбранный сниппет → съёмка → монтаж).
- Цепочка общения: Частые вопросы → Видео-ответ: вопросы из первого шага видны во втором.
- «Итоги через 7 дней»: список того, что выходило по релизу (дата, задача, площадки, ссылка, просмотры, если внесены),
  и поле для 2–3 выводов.
- «Видеошот»: отдельные отметки — принимает ли дистрибьютор (нет → предложение удалить задачу) и статус
  (готовлю / отправил(а) / появился в плеере); напоминание, что обложка карточки артиста — отдельная вещь.
Маркер /*TMM-CH252*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-CH252*/' in s: sys.exit('Патч 252 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ожидалось %d: %r'%(c,n,a[:100]))
    s=s.replace(a,b)
CH=r"""/*TMM-CH252*/const CHS=[['pick','🎯 Выбери кусок',t=>t.title===SPK,'Основной сниппет и запасные: тайм-коды или строчки, например «1:12–1:27 припев; запасной — строчка про такси»'],['shoot','🎬 Съёмочный день',t=>/^Съёмочный день/.test(t.title||''),'Что снято: какие кадры получились и где лежат файлы'],['edit','✂️ Монтаж',t=>/^Монтаж заготовок/.test(t.title||''),'Что готово: сколько роликов и на какие даты'],['pub','📲 Публикации',t=>t.type==='video'&&!/^(Съёмочный день|Монтаж заготовок)/.test(t.title||'')],['d7','📊 Итоги',t=>/^Итоги через 7 дней/.test(t.title||''),'2–3 вывода и гипотезы для следующего релиза']],
CHC=[['faq','💬 Частые вопросы',t=>/^Комьюнити: выпиши частые вопросы/.test(t.title||''),'Вопросы, которые повторяются, — по одному в строке'],['rep','🎥 Видео-ответ',t=>t.vf==='reply']];
function chOf(x){for(const C of [CHS,CHC]){const i=C.findIndex(c=>c[0]!=='pub'&&c[2](x));if(i>=0)return{C,i}}return null}
function chView(p,x){const o=chOf(x);if(!o)return'';const {C,i}=o,ts=p.tasks.filter(t=>t.rid===x.rid&&!t.del),st=C.map(c=>{const a=ts.filter(c[2]).sort((u,v)=>u.date<v.date?-1:1);return{c,a,d:a.length&&a.every(t=>t.done),n:a.filter(t=>t.done).length}});
 if(st.filter(z=>z.a.length&&z.c[0]!=='pub').length<2)return'';
 const row=(z,j)=>{if(!z.a.length)return'';const one=z.a.length===1?z.a[0]:null,cur=j===i,ic=z.d?'✅':cur?'👉':'○',tx=z.c[0]==='pub'?z.c[1]+' · '+z.n+' из '+z.a.length:z.c[1]+(one?' · '+sh(one.date):''),cl=one&&!cur?` onclick="mod='';taskOpen('${one.id}')" style="cursor:pointer"`:'';return `<div${cl} style="display:flex;gap:8px;padding:6px 0;${cur?'font-weight:700;':''}${cl?'cursor:pointer':''}"><span>${ic}</span><span style="flex:1">${esc(tx)}</span>${cl?'<span class="mut">›</span>':''}</div>`};
 let prev='';for(let j=i-1;j>=0;j--){const z=st[j];if(z.c[0]==='pub')continue;const t=z.a.find(t=>t.out);if(t){prev=`<p style="font-size:14px;margin:8px 0 0;line-height:1.45"><b>Итог шага «${esc(z.c[1].replace(/^\S+ /,''))}»:</b> ${esc(t.out)}</p>`;break}}
 const und=st.slice(0,i).filter(z=>z.c[0]!=='pub'&&z.a.length&&!z.d).map(z=>z.c[1].replace(/^\S+ /,''));
 const ph=C[i][3];
 return `<div class="c" style="margin:0 0 12px;padding:12px 14px"><b>🔗 Цепочка</b><div style="font-size:15px;margin-top:6px">${st.map(row).join('')}</div>${und.length&&!x.done?`<p class="mut" style="font-size:13px;margin:6px 0 0">Удобнее сначала: ${esc(und.join(', '))}. Но можно и в другом порядке.</p>`:''}${prev}${ph?`<label style="display:block;margin-top:10px">📝 Итог шага<textarea id="chOut" rows="2" placeholder="${esc(ph)}" style="width:100%;margin:6px 0 8px;padding:12px;border-radius:14px;border:1px solid var(--line);background:var(--card2);color:var(--ink);font:inherit">${esc(x.out||'')}</textarea></label><button class="ghost" style="margin:0" onclick="chSave('${x.id}')">Сохранить итог</button>`:''}</div>`}
function chSave(id){const p=P(),x=p.tasks.find(t=>t.id===id),e=document.getElementById('chOut');if(!x||!e)return;x.out=String(e.value||'').trim().slice(0,600);save();alert(x.out?'Итог сохранён — его увидит следующий шаг':'Итог очищен')}
function d7Pubs(p,x){if(!/^Итоги через 7 дней/.test(x.title||''))return'';const L=p.tasks.filter(t=>t.rid===x.rid&&t.done&&['video','post','story'].includes(t.type)).sort((a,b)=>a.date<b.date?-1:1);
 return `<div class="c" style="margin:0 0 12px;padding:12px 14px"><b>🗂 Что выходило по релизу</b><span class="mut" style="font-size:13px;display:block">Сопоставь с цифрами площадок. Совпадение по времени — ещё не причина.</span>${L.length?L.map(t=>`<div style="padding:6px 0;border-top:1px solid var(--line);font-size:14px"><b>${sh(t.date)}</b> · ${esc(t.title)}<span class="mut"> · ${esc((t.pl||[]).join(', ')||'—')}${t.m&&t.m.v?' · 👁 '+K(t.m.v):''}</span>${t.link?`<div class="mut" style="font-size:12px;overflow-wrap:anywhere">${esc(t.link)}</div>`:''}</div>`).join(''):'<p class="mut" style="font-size:14px;margin:6px 0 0">Отмеченных публикаций пока нет.</p>'}</div>`}
const VSD=[['y','Да'],['n','Нет'],['u','Не знаю']],VSS=[['prep','Готовлю'],['sent','Отправил(а)'],['live','Появился в плеере']];
function vsView(p,x){if(!/^Видеошот для Яндекс/.test(x.title||''))return'';const v=x.vs||{},ch=(k,L)=>L.map(([a,b])=>`<button class="chip ${v[k]===a?'on':''}" style="padding:8px 12px;font-size:14px" onclick="vsSet('${x.id}','${k}','${a}')">${b}</button>`).join('');
 return `<div class="c" style="margin:0 0 12px;padding:12px 14px"><b>🎞 Видеошот трека</b><div class="mut" style="font-size:14px;margin:8px 0 6px">Дистрибьютор принимает видеошоты?</div><div style="display:flex;flex-wrap:wrap;gap:6px">${ch('d',VSD)}</div>${v.d==='n'?`<p style="font-size:14px;margin:8px 0 0">Тогда видеошот не загрузить — задачу можно удалить.</p><button class="ghost" style="margin:6px 0 0;color:#ff6b81" onclick="mod='';delTaskAsk('${x.id}')">🗑 Удалить задачу</button>`:''}${v.d==='u'?'<p class="mut" style="font-size:14px;margin:8px 0 0">Спроси в поддержке или в личном кабинете дистрибьютора.</p>':''}${v.d!=='n'?`<div class="mut" style="font-size:14px;margin:12px 0 6px">Статус</div><div style="display:flex;flex-wrap:wrap;gap:6px">${ch('s',VSS)}</div>${v.s==='sent'?'<p class="mut" style="font-size:14px;margin:8px 0 0">После выхода трека проверь в плеере Яндекс Музыки, что видео появилось.</p>':''}`:''}<p class="mut" style="font-size:13px;margin:10px 0 0">Это видео за конкретным треком. Обложка карточки артиста — отдельная вещь: одна на весь профиль, этой задачей не меняется.</p></div>`}
function vsSet(id,k,v){const x=P().tasks.find(t=>t.id===id);if(!x)return;x.vs=x.vs||{};x.vs[k]=x.vs[k]===v?'':v;save();taskOpen(id)}
"""
rep("function arcLook(p,x,r){",CH+"function arcLook(p,x,r){",1)
rep("${psView(x)}${msView(x)}","${chView(p,x)}${d7Pubs(p,x)}${vsView(p,x)}${psView(x)}${msView(x)}")
open(dst,'w',encoding='utf-8').write(s);print('OK patch252',len(s))
