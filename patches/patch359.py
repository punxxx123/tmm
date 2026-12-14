import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
rep("const VKVER='358';","const VKVER='359';")
# опыт и винилы — только в профиле: убираем с карточек задач и с полосы на главной
rep('<b class="y">+${xpOf(x)} опыта</b>${x.done?\'\':`<div class="mut" style="font-size:12px">+${vin(x)} 💿</div>`}','')
rep('<span>❄️ <b>${fzN(p)}</b></span><span>💿 <b>${p.vn||0}</b></span>','')
rep('<span>❄️ ${fzN(p)}</span><span>💿 <b>${p.vn||0}</b></span>','')
i=s.index("const strip=`<div class=\"c\" data-tour=\"strip\"");j=s.index("</div>`;",i)+len("</div>`;")
s=s[:i]+"const strip=`<div data-tour=\"strip\" class=\"tmstrip\" onclick=\"go('more')\" aria-label=\"Серия и уровень\"><div class=\"tmpill\">🔥<b>${streak(p)}</b>${streak(p)?dnW(streak(p))+' подряд':'дней подряд'}</div><div class=\"tmpill\">⭐<b>${lvl(p)}</b>уровень</div></div>`;"+s[j:]
# поддержка на экране входа
rep("Продолжая, ты принимаешь условия использования и политику конфиденциальности</p>","Продолжая, ты принимаешь условия использования и политику конфиденциальности<br>Поддержка: <a href=\"mailto:tvoymuzmanager@gmail.com\" style=\"color:inherit\">tvoymuzmanager@gmail.com</a></p>")
JS=open('/home/claude/t/icons359.js').read()+r'''
// экран: иконки после каждой отрисовки, тосты тоже
{const _r359=render;render=function(){const o=_r359.apply(this,arguments);try{tmIcons(document.getElementById('app'))}catch(e){}return o}}
{const _a359=window.alert;window.alert=function(m){const o=_a359.apply(this,arguments);try{tmIcons(document.getElementById('toast'))}catch(e){}return o}}
// подсказки вкладок — одной строкой, показываются один раз (до перезапуска приложения)
const TMHS={};
hint=function(k){if(k==='rel'&&RFOC&&relV===RFOC)return '';S.hn=S.hn||{};if(!HN[k]||tutI>=0)return '';if(S.hn[k]&&!TMHS[k])return '';if(!S.hn[k]){S.hn[k]=1;TMHS[k]=1;try{save()}catch(e){}}const h=HN[k];return `<div class="tmhint"><span class="tmhi">ℹ</span><span style="flex:1">${h[1]}</span><button aria-label="Скрыть" onclick="TMHS['${k}']=0;render()">✕</button></div>`};
// маскот на главной — компактнее
{const _m359=masSay;masSay=function(t,act,w,mood){let h=_m359.apply(this,arguments);try{if(typeof tab!=='undefined'&&tab==='home'&&!ob)h=h.replace(/<div class="mhw" style="width:\d+px">/,'<div class="mhw" style="width:56px">').replace('class="mas3 say"','class="mas3 say tmsm"')}catch(e){}return h}}
(function(){try{const st=document.createElement('style');st.textContent=
'.tmstrip{display:flex;gap:8px;margin:0 0 12px;cursor:pointer}.tmpill{flex:1;display:flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px;font-size:14px;color:var(--mut)}.tmpill b{color:var(--ink);font-size:17px}'
+'.alert.up{border-color:var(--line);color:var(--ink);background:var(--card);animation:none}.alert.up .tmic:first-child{color:var(--g)}'
+'.mas3 .bub,.mas2 .bub{background:var(--card);border-color:var(--line);color:var(--ink)}.mas3.tmsm{align-items:center;margin:2px 0 12px}.mas3.tmsm .bub{font-size:15px;padding:12px 30px 12px 14px;border-radius:16px}'
+'.tmhint{display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45;color:var(--mut);margin:0 0 14px;padding:2px 0}.tmhint .tmhi{color:var(--y);flex:none;margin-top:1px}.tmhint button{flex:none;width:auto;min-height:0;margin:0;padding:0 4px;background:none;border:0;color:var(--mut);font-size:15px;line-height:1.4;cursor:pointer}';
document.head.appendChild(st)}catch(e){}})();
'''
rep("\n</script><!--QA309b-->","\n"+JS+"\n</script><!--QA309b-->")
open(dst,'w').write(s)
