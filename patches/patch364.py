import sys
s=open(sys.argv[1]).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
# «Видео за минуту» — всем (решение владельца 14.12); прототип «Этап 0» скрыт и у владельца
rep("if(pgr==='vmk'){if(!vmDev()||!VK)","if(pgr==='vmk'){if(!VK)")
rep("(t.vf==='lyric'||t.vf==='snip')&&vmDev()&&","(t.vf==='lyric'||t.vf==='snip')&&")
rep("vmAdm();if(!vmDev())return h;","if(!tgDev())return h;")
rep("'лирик-видео'} · видно только тебе</p>","'лирик-видео'}</p>")
rep("h=h.replace('видно только тебе</p>','видно только тебе</p><div","h=h.replace(/(сниппет|лирик-видео)<\\/p>/,'$1</p><div")
rep("h=h.replace('· видно только тебе</p>','· видно только тебе · <span style=\"opacity:.6\">версия '+VKVER+'</span></p>')","h=h.replace(/(сниппет|лирик-видео)<\\/p>/,'$1 · <span style=\"opacity:.6\">версия '+VKVER+'</span></p>')")
rep("const WNV=321,WND='2026-12-13',WN=[","const WNV=364,WND='2026-12-14',WN=[['🎬','Видео за минуту','В задачах «Лирик-видео» и «Сниппет» — кнопка «Сделать в ТММ». Загружаешь трек, выбираешь отрезок и строки — менеджер сам собирает вертикальный ролик 15 или 30 секунд с текстом песни. 11 форматов: переписка, голосовое, заметки, плеер, уведомления, поиск, полароиды, дневник и другие. Живые фоны (VHS, плёнка, дождь, неон, клуб, аниме), свои кадры, хук на экране. Ролик сохраняется в телефон — выкладывай и вставляй ссылку в задачу.'],")
rep("VKVER='363'","VKVER='364'")
rep("\n</script><!--QA309b-->","""
/*TMM-W364 «Видео за минуту» для всех: понятная ошибка, если браузер не умеет кодировать видео*/
{const _b364=vkBuild;vkBuild=async function(mute){try{if(VK&&VK.buf&&!VK.busy&&!(await vmWCok())){VK.err='На этом устройстве браузер не умеет собирать видео. Обнови систему и открой приложение в Safari на iPhone или в Chrome на Android и компьютере.';render();return}}catch(e){}return _b364.apply(this,arguments)}}
// владелец 14.12: «сделай мне как у всех» — на сайте один раз снимаем тестовые флаги (tmm_dev, tmm_adm); ?dev=1 по-прежнему включает их снова
try{if(srvOn()&&!window.TMM_API&&localStorage.getItem('tmm_m364')!=='1'){localStorage.removeItem('tmm_dev');localStorage.removeItem('tmm_adm');localStorage.setItem('tmm_m364','1')}}catch(e){}
</script><!--QA309b-->""")
open(sys.argv[2],'w').write(s)
