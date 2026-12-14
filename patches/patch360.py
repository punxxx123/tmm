import sys,re
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
rep("const VKVER='359';","const VKVER='360';")
# знак ТММ: жёлтый квадрат со скруглением и растущим эквалайзером (вместо ноты)
LOGO=lambda w,extra='':f'<svg width="{w}" height="{w}" viewBox="0 0 32 32"{extra} style="flex:none;border-radius:{round(w*0.28)}px"><rect width="32" height="32" rx="9" fill="#f5c842"/><g fill="#14152a"><rect x="6.5" y="15" width="3.4" height="8" rx="1.7"/><rect x="11.7" y="11" width="3.4" height="12" rx="1.7"/><rect x="16.9" y="13" width="3.4" height="10" rx="1.7"/><rect x="22.1" y="8" width="3.4" height="15" rx="1.7"/></g></svg>'
rep('<svg width="20" height="20" viewBox="0 0 24 24" fill="#f5c842"><path d="M9 3v11.3A3.5 3.5 0 1 0 11 17.5V7h6V3z"/></svg>',LOGO(22))
rep('<svg width="26" height="26" viewBox="0 0 24 24" fill="#f5c842"><path d="M9 3v11.3A3.5 3.5 0 1 0 11 17.5V7h6V3z"/></svg>',LOGO(30))
rep('<svg width="30" height="30" viewBox="0 0 24 24" fill="#f5c842" aria-hidden="true"><path d="M9 3v11.3A3.5 3.5 0 1 0 11 17.5V7h6V3z"/></svg>',LOGO(32,' aria-hidden="true"'))
# поиск по задачам: значок лупы в поле, без эмодзи
rep('placeholder="🔎 Поиск по задачам"','placeholder="Поиск по задачам"')
JS=r'''
/*TMM-W360 знак ТММ, поле поиска*/
(function(){try{const st=document.createElement('style');st.textContent="#tqi{padding-left:44px!important;background:var(--card) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238b8fb5' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E\") no-repeat 14px 50%/20px 20px!important;border:1px solid var(--line)!important;border-radius:14px!important}#tqi::placeholder{color:var(--mut)}#tqi::-webkit-search-cancel-button{filter:invert(.6)}";document.head.appendChild(st)}catch(e){}})();
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
open(dst,'w').write(s)
