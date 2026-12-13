#!/usr/bin/env python3
"""ТММ v335 (владелец 13.12: «пока играет отрывок, жму синхронизацию — всё зависает»): vkPlay — переключатель; vkSyncStart
при играющем превью «нажимал стоп» (vkPlay возвращал null), а экран уже был в режиме тапов — тапы некуда писать.
Теперь: синхронизация сначала останавливает превью и запускает отрезок заново; «Послушать» во время синхронизации — отмена
синхронизации с перерисовкой. Маркер /*TMM-W335*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W335*/' in s: sys.exit('v335 уже накатан')
JS=r"""
/*TMM-W335*/
{const _ss=vkSyncStart;vkSyncStart=function(){try{if(VKP)vkStop();VK.sync=0}catch(e){}const r=_ss.apply(this,arguments);try{if(VK&&VK.sync&&!VKP){VK.sync=0;render()}}catch(e){}return r}}
{const _pl=vkPlay;vkPlay=function(onT){try{if(VK&&VK.sync&&VKP&&!onT){vkStop();VK.sync=0;render();return null}}catch(e){}return _pl.apply(this,arguments)}}
"""
a='\n</script><!--QA309b-->'
if s.count(a)!=1: sys.exit('якорь')
s=s.replace(a,'\n'+JS+a);open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
