#!/usr/bin/env python3
"""ТММ QA313 (ночь 11.12): постовые рубрики — без двойного «по желанию»; совет «Охват падает» понятен и тем,
кто публикует посты. mig313 правит только невыполненные, не свои и не изменённые задачи. Маркер /*TMM-QA313*/.
python3 patch313_qa.py tmm.html tmm.html"""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-QA313*/' in s: sys.exit('Патч QA313 уже накатан')
def rep(a,b):
    global s
    if s.count(a)!=1: sys.exit('Якорь найден %d раз(а): %r'%(s.count(a),a[:80]))
    s=s.replace(a,b)
rep('угадать, как это сделано, — по желанию','угадать, как это сделано')
rep('сменить заход в первые 2 секунды, вернуться к лучшему формату и не пропускать дни.','поменять начало (первые 2 секунды ролика или первую строку поста), вернуться к тому, что заходило лучше, и не пропускать дни.')
rep('\n</script><!--QA309b-->',"""

/*TMM-QA313*/
function mig313(){try{if(!S||!Array.isArray(S.p)||S.m313)return;S.m313=1;S.p.forEach(p=>(p.tasks||[]).forEach(t=>{if(!t.done&&!t.cu&&!t.ed&&t.hint)t.hint=t.hint.replace('угадать, как это сделано, — по желанию','угадать, как это сделано')}))}catch(e){}}
{const _r313=render;render=function(){mig313();return _r313.apply(this,arguments)}}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s)
