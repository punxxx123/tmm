import sys
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
# 1. Шаг 4 знакомства: площадки не отмечены заранее (решение владельца 16.12)
rep("rd:{vid:0,txt:0,dsg:0}};const f=flow,o=(v,t,c)=>`<option value=\"${v}\" ${c===v?'selected':''}>${t}</option>`;\n return `${obStep(4)}","rd:{vid:0,txt:0,dsg:0}};const f=flow,o=(v,t,c)=>`<option value=\"${v}\" ${c===v?'selected':''}>${t}</option>`;\n return `${obStep(4)}")
rep("pitch:true,ht:true,vp:obVp(p),rd:{vid:0,txt:0,dsg:0}};","pitch:true,ht:true,vp:[],rd:{vid:0,txt:0,dsg:0}};/*TMM-W368*/")
rep("<h2 style=\"margin-top:6px\">Где будешь выкладывать видео?</h2><div class=\"c\"><div style=\"display:flex;flex-wrap:wrap;gap:8px\">","<h2 style=\"margin-top:6px\">Где будешь выкладывать видео?</h2><div class=\"c\"><p class=\"mut\" style=\"margin:0 0 10px;font-size:14px\">Отметь все площадки, где ведёшь видео, — план соберу только под них.</p><div style=\"display:flex;flex-wrap:wrap;gap:8px\">")
# 2. Электроника/диджей/продюсер: «Кавер» → «Флип» в твоём звуке
rep(",el:[[/нет инструмента и минуса","],el:[[/Кавер в своём стиле/g,'Флип: известный трек в твоём звуке'],[/ты исполняешь кусок популярного трека в своём стиле: под гитару, свой бит или акапелла\\./g,'кусок популярного трека в твоей обработке: свой бит, бас, дроп. В кадре — экран программы, контроллер или руки на пэдах.'],[/20–40 секунд кавера/g,'20–40 секунд твоей версии'],[/нет инструмента и минуса".replace('],el:[[','',1) if False else ",el:[[/Кавер в своём стиле/g,'Флип: известный трек в твоём звуке'],[/ты исполняешь кусок популярного трека в своём стиле: под гитару, свой бит или акапелла\\./g,'кусок популярного трека в твоей обработке: свой бит, бас, дроп. В кадре — экран программы, контроллер или руки на пэдах.'],[/20–40 секунд кавера/g,'20–40 секунд твоей версии'],[/нет инструмента и минуса")
js=r"""
/*TMM-W368 решения владельца 16.12: флип для электроники (миграция), понятная подсказка при опечатке в просмотрах*/
function mig368(){try{if(!S||!S.p||S.m368)return;let ch=0;S.p.forEach(p=>{if(p.role!=='el')return;(p.tasks||[]).forEach(t=>{if(t.vf!=='cover'||t.done||t.cu||t.ed)return;RLX.el.forEach(([a,b])=>{t.title=t.title.replace(a,b);if(t.hint)t.hint=t.hint.replace(a,b)});ch=1})});S.m368=1;save()}catch(e){}}
{const _r368=render;render=function(){try{mig368()}catch(e){}return _r368.apply(this,arguments)}}
function msBad(raw){return 'Не понял «'+String(raw).slice(0,20)+'» — напиши число, например 12 000 или 1,2к'}
{const _s368=stSave;stSave=function(id){try{const el=$('#mv_'+id),r=el&&el.value.trim();if(r&&isNaN(numIn(r)))return alert(msBad(r))}catch(e){}return _s368.apply(this,arguments)}}
{const _s7=stSave7;stSave7=function(id){try{const el=$('#m7_'+id),r=el&&el.value.trim();if(r&&isNaN(numIn(r)))return alert(msBad(r))}catch(e){}return _s7.apply(this,arguments)}}
"""
rep("'Введи число просмотров. Чтобы убрать цифру, нажми «Удалить цифру».'","(raw?msBad(raw)+'.':'Введи число просмотров.')+' Чтобы убрать цифру, нажми «Удалить цифру».'")
rep("\n</script><!--QA309b-->",js+"</script><!--QA309b-->")
open(sys.argv[2],'w',encoding='utf8').write(s)
