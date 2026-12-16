import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
D=os.path.dirname(os.path.abspath(__file__))
FX=open(os.path.join(D,'fx374.js'),encoding='utf8').read()
# VHS: нижняя строка счётчика/даты была в зоне подписи TikTok
rep("padStart(2,'0'),92,1092);if(o.date){g.fillText(o.date,FXW-92-g.measureText(o.date).width,1092)}","padStart(2,'0'),92,1000);if(o.date){g.fillText(o.date,FXW-92-g.measureText(o.date).width,1000)}")
# подписи плиток: без переноса посреди слова, длинные — мельче
rep('''<span style="position:absolute;left:0;right:0;bottom:0;font-size:11px;line-height:1.15;padding:10px 3px 4px;overflow-wrap:anywhere;background:linear-gradient(transparent,rgba(0,0,0,.85));color:#fff">${esc(P[0])}</span>''','''<span style="position:absolute;left:0;right:0;bottom:0;font-size:${tmFxFs(tmFxNm(P[0]))}px;line-height:1.15;padding:10px 2px 4px;overflow-wrap:normal;word-break:normal;hyphens:none;white-space:normal;background:linear-gradient(transparent,rgba(0,0,0,.85));color:#fff">${esc(tmFxNm(P[0]))}</span>''')
rep('''<button aria-label="${esc(P[0])}" onclick="tmFxPick''','''<button aria-label="${esc(tmFxNm(P[0]))}" onclick="tmFxPick''')
rep('''h+=`<div class="mut" style="font-size:13px;margin-top:8px">✓ Фон: ${esc(CC[1]+' · '+CC[2][+i0][0])}.''','''h+=`<div class="mut" style="font-size:13px;margin-top:8px">✓ Фон: ${esc(CC[1]+' · '+tmFxNm(CC[2][+i0][0]))}.''')
rep("if(C[0]==='vhs'||C[0]==='film')h+='<div class=\"mut\" style=\"font-size:13px;margin-top:4px\">Варианты «Обложка» берут обложку релиза, без неё будет цветной фон.</div>';",
    "if((C[0]==='vhs'||C[0]==='film')&&tmFxCov())h+='<div class=\"mut\" style=\"font-size:13px;margin-top:4px\">Варианты «Обложка» берут обложку релиза.</div>';if((C[0]==='vhs'||C[0]==='film')&&!tmFxCov())h+='<div class=\"mut\" style=\"font-size:13px;margin-top:4px\">Загрузи обложку в релиз — варианты «Пятна света» станут фоном из обложки.</div>';")
JS='''
'''+FX+'''
function tmFxNm(n){try{if(/^Обложка/.test(n)&&!tmFxCov())return n.replace(/^Обложка/,'Пятна света')}catch(e){}return n}
function tmFxFs(n){const L=Math.max(...String(n).split(/\\s+/).map(w=>w.length));return L>=11?9:L>=9?10:11}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
# «Тоннель»: стены и пол видно
rep("g.strokeStyle='rgba(255,176,90,.12)';g.lineWidth=2;","g.strokeStyle='rgba(255,176,90,.35)';g.lineWidth=3;")
rep("VKVER='373'","VKVER='374'")
open(sys.argv[2],'w',encoding='utf8').write(s)
