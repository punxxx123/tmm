import sys,os
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
D=os.path.dirname(os.path.abspath(__file__))
ST=open(os.path.join(D,'st377.js'),encoding='utf8').read()
rep("\n</script><!--QA309b-->","\n"+ST+"\n</script><!--QA309b-->")
rep("const WNV=364,WND='2026-12-14',WN=[","const WNV=377,WND='2026-12-16',WN=[['⏳','Новое в «Студии видео»','Обратный отсчёт до релиза — серия «Осталось 3 дня … Завтра» одним нажатием, сплит-экран «как снимали», ответ на комментарий с наклейкой, speed up и slowed для звука.'],['🗂','Новые форматы в плане','Speed up / slowed, сплит-экран, «Выбери название трека», «Мой плейлист для…», «Почему я начал делать музыку», пение перед прохожими. Инструменталистам и электронщикам — «Угадай жанр» и «Бит по заявке».'],")
rep("VKVER='376'","VKVER='377'")
open(sys.argv[2],'w',encoding='utf8').write(s)
