import sys
s=open(sys.argv[1]).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
rep("async function vkPick(inp){const f=inp.files&&inp.files[0];if(!f)return;VK.auN=f.name;VK.err='';render();try{const AC=new (window.AudioContext||window.webkitAudioContext)();const ab=await f.arrayBuffer();VK.buf=await vkDec(AC,ab);",
    "async function vkPick(inp){const f=inp.files&&inp.files[0];if(!f)return;VK.auN=(vkIsVid(f)?'звук из видео · ':'')+f.name;VK.err='';VK.auLd=1;render();try{const AC=new (window.AudioContext||window.webkitAudioContext)();const ab=await f.arrayBuffer();VK.buf=await vkDecAny(AC,ab,f);VK.auLd=0;")
rep("VK.times=null}catch(e){VK.buf=null;VK.err='Не получилось прочитать файл: '+(e.message||e)}render()}","VK.times=null}catch(e){VK.buf=null;VK.auLd=0;VK.err='Не получилось прочитать файл: '+(e.message||e)}render()}")
rep("vkPut(VK.rid,{name:f.name,blob:f,off:VK.off})","vkPut(VK.rid,{name:VK.auN||f.name,blob:vkIsVid(f)?vkWav(VK.buf):f,off:VK.off})")
rep("""${VK.buf?'Заменить трек':'⬆ Загрузить трек'}<input type="file" accept="audio/*,.mp3,.wav,.m4a" onchange="vkPick(this)" style="display:none"></label>${VK.err&&!VK.buf?`<p style="color:var(--bad,#ff6b81);margin:8px 0 0">${esc(VK.err)}. Попробуй другой файл — mp3, wav или m4a.</p>`:''}""",
    """${VK.buf?'Заменить трек':'⬆ Загрузить трек'}<input type="file" accept="audio/*,.mp3,.wav,.m4a" onchange="vkPick(this)" style="display:none"></label><label style="display:block;text-align:center;padding:12px;border:1px solid var(--line,#333);border-radius:14px;font-weight:700;cursor:pointer;margin:8px 0 0">🎬 Звук из видео или записи экрана<input type="file" accept="video/*,.mp4,.mov,.m4v" onchange="vkPick(this)" style="display:none"></label><div class="mut" style="font-size:12px;margin-top:6px">Откроется галерея — выбери запись экрана или любое видео, возьму из него звук.</div>${VK.auLd&&!VK.buf?'<p class="mut" style="margin:8px 0 0">Достаю звук…</p>':''}${VK.err&&!VK.buf?`<p style="color:var(--bad,#ff6b81);margin:8px 0 0">${esc(VK.err)}. Попробуй другой файл — mp3, wav, m4a или видео.</p>`:''}""")
rep("VKVER='364'","VKVER='365'")
js=open('/home/claude/t/au365.js').read()
rep("\n</script><!--QA309b-->","\n"+js+"</script><!--QA309b-->")
open(sys.argv[2],'w').write(s)
