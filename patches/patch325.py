#!/usr/bin/env python3
"""ТММ v325 — видео, Этап 0: iPhone (Safari 18.7) отдаёт описание AAC не как AudioSpecificConfig (2 байта), а целым
ES_Descriptor (03 80 80 80 22 … 05 80 80 80 02 11 90 …). v324 читал из него «22050 Гц» и писал в MP4 неверное описание —
звук не воспроизводился. Дорожка из файла владельца, переупакованная с 11 90, — 15,06 с без провалов.
vmASC: из ES_Descriptor/DecoderConfigDescriptor извлекается DecoderSpecificInfo (тег 05). Маркер /*TMM-W325*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W325*/' in s: sys.exit('v325 уже накатан')
a="try{const FI=[96000,88200,64000,48000,44100,32000,24000,22050,16000,12000,11025,8000],fi2="
b="if(desc&&(desc[0]===3||desc[0]===4)){const z=vmASC(desc);if(z&&z.length>=2){desc=z;info.push('описание извлечено из ES')}}"+a
if s.count(a)!=1: sys.exit('якорь')
s=s.replace(a,b)
s=s.replace('\n</script><!--QA309b-->',r"""
/*TMM-W325*/
function vmASC(u){try{let i=0;const rl=()=>{let l=0,b,k=0;do{b=u[i++];l=(l<<7)|(b&127)}while((b&128)&&++k<4);return l};
 while(i<u.length){const tag=u[i++],len=rl(),end=i+len;if(tag===5)return u.slice(i,end);if(tag===3){i+=2;const f=u[i++];if(f&128)i+=2;if(f&64)i+=1+u[i];if(f&32)i+=2}else if(tag===4){i+=13}else i=end}}catch(e){}return null}
</script><!--QA309b-->""",1)
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
