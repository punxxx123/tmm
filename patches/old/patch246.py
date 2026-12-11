#!/usr/bin/env python3
"""ТММ v246 — площадки у рубрик-роликов (владелец 05.11: «выбраны TikTok и Instagram, а рубрики только в Instagram»).
Причина: рубрики создаются как пост (rbApply, type:'post'), посту достаются площадки, где бывают посты (TikTok отпадает),
потом rbHint превращает рубрику в ролик, но оставляет площадки поста.
- rbHint: рубрика-ролик получает все площадки релиза, где бывают видео (в порядке выбора владельца), строка «Где» — тоже.
- Звук рубрик в прогреве: «покажем за неделю» → «сниппеты начнём за 3 недели» (хвост v245).
- mig49: невыполненные рубрики-ролики пересобираются (площадки и «Где»).
Маркер /*TMM-PL246*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-PL246*/' in s: sys.exit('Патч 246 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ожидалось %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
rep("if(vp.length||!(x.pl||[]).length){x.type='video';if(vp.length){x.pl=vp;x.x=vp.length>1}}}",
    "if(vp.length||!(x.pl||[]).length){x.type='video';if(vp.length){x.pl=vp;x.x=vp.length>1}}}\n /*TMM-PL246*/if(x.type==='video'&&/^Рубрика: /.test(x.title||'')){const r0=((p&&p.releases)||[]).find(q=>q.id===x.rid),rv=((r0&&r0.vp)||[]).filter(k=>FM[k]&&FM[k].includes('video'));if(rv.length&&rv.some(k=>!(x.pl||[]).includes(k))){x.pl=rv;x.x=rv.length>1}}")
rep("Новый трек пока не используем — его покажем за неделю до релиза.","Новый трек пока не используем — сниппеты начнём за 3 недели до релиза.")
rep("mig46();mig47();mig48();","mig46();mig47();mig48();mig49();")
rep("function mig48(){",r"""function mig49(){if(!S||!S.p)return;let ch=0;S.p.forEach(p=>(p.tasks||[]).forEach(t=>{if(t.done||t.m49||t.type!=='video'||!/^Рубрика: /.test(t.title||''))return;t.m49=1;ch=1;const r=(p.releases||[]).find(q=>q.id===t.rid);if(!r)return;const rv=(r.vp||[]).filter(k=>FM[k]&&FM[k].includes('video'));if(!rv.length||!rv.some(k=>!(t.pl||[]).includes(k)))return;try{rbHint(t,p,vd(r.date)?r.date:null)}catch(e){}if(rv.some(k=>!(t.pl||[]).includes(k))){t.pl=rv;t.x=rv.length>1;if(t.hint)t.hint=t.hint.replace(/(^|\n)Где: [^\n]*$/,'$1Где: '+rv.join(', ')+'.')}}));if(ch)save()}
function mig48(){""")
open(dst,'w',encoding='utf-8').write(s);print('OK patch246',len(s))
