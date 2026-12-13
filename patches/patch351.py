import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
JS=r'''
/*TMM-W351*/
// номер сборки видеоредактора на экране — чтобы было видно, что телефон уже на новой версии
const VKVER='351';
{const _v351=vkV;vkV=function(){let h=_v351.apply(this,arguments);try{h=h.replace('· видно только тебе</p>','· видно только тебе · <span style="opacity:.6">версия '+VKVER+'</span></p>')}catch(e){}return h}}
'''
a="\n</script><!--QA309b-->";assert s.count(a)==1
s=s.replace(a,JS+a);open(dst,'w').write(s)
