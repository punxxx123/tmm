import sys
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
# одна кнопка: трек-файл или видео (запись экрана) — iPhone сам предложит «Медиатека» или «Файлы»
rep("""<label style="display:block;text-align:center;padding:12px;border:1px solid var(--line,#333);border-radius:14px;font-weight:700;cursor:pointer;margin:0">${VK.buf?'Заменить трек':'⬆ Загрузить трек'}<input type="file" accept="audio/*,.mp3,.wav,.m4a" onchange="vkPick(this)" style="display:none"></label><label style="display:block;text-align:center;padding:12px;border:1px solid var(--line,#333);border-radius:14px;font-weight:700;cursor:pointer;margin:8px 0 0">🎬 Звук из видео или записи экрана<input type="file" accept="video/*,.mp4,.mov,.m4v" onchange="vkPick(this)" style="display:none"></label><div class="mut" style="font-size:12px;margin-top:6px">Откроется галерея — выбери запись экрана или любое видео, возьму из него звук.</div>""",
"""<label style="display:block;text-align:center;padding:12px;border:1px solid var(--line,#333);border-radius:14px;font-weight:700;cursor:pointer;margin:0">${VK.buf?'Заменить трек':'⬆ Загрузить трек'}<input type="file" accept="audio/*,video/*,.mp3,.wav,.m4a,.mp4,.mov,.m4v" onchange="vkPick(this)" style="display:none"></label><div class="mut" style="font-size:12px;margin-top:6px">Файл трека (mp3, wav, m4a) или видео — например, запись экрана: возьму из него звук.</div>""")
rep("VKVER='384'","VKVER='385'")
open(sys.argv[2],'w',encoding='utf8').write(s)
