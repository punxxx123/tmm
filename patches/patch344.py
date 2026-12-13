import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
# v342 объявил второй function vkSave (память настроек) — он затёр сохранение видео. Переименовываем.
rep("\nfunction vkSave(){try{if(!VK||!VK.rid)return;","\nfunction vkSaveCfg(){try{if(!VK||!VK.rid)return;")
rep("VKSV=setTimeout(vkSave,800)","VKSV=setTimeout(vkSaveCfg,800)")
rep("vkBack=function(){try{vkPvStop();vkSave()}","vkBack=function(){try{vkPvStop();vkSaveCfg()}")
rep("const r=await _b342.apply(this,arguments);try{vkSave()}","const r=await _b342.apply(this,arguments);try{vkSaveCfg()}")
# убрать «Опубликовать»: только «Сохранить видео» на всю ширину
rep("""'<div style="display:flex;gap:8px;margin-top:6px"><button class="btn" style="flex:1;margin:0" onclick="vkPub($1)">📤 Опубликовать</button><button class="ghost" style="flex:1;margin:0" onclick="vkSave3($1)">💾 Сохранить видео</button></div>'""",
    """'<button class="btn" style="margin-top:6px" onclick="vkSave3($1)">💾 Сохранить видео</button>'""")
rep("<b>${VK.pub?'Выложил?':'Как выложишь'}</b>","<b>Выложил ролик?</b>")
s=s.replace("\n</script><!--QA309b-->","\n/*TMM-W344*/\n</script><!--QA309b-->",1)
open(dst,'w').write(s)
