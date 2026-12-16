import sys
s=open(sys.argv[1],encoding='utf8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(a[:70],c);s=s.replace(a,b)
# Хештеги для СМС-видео (владелец 16.12: «введи рекомендацию хештегов для смс видео тикток»)
rep('''oninput="VK.smsT=this.value;vkPvSoon()">${esc(VK.smsT||'')}</textarea>''','''oninput="VK.smsT=this.value;vkPvSoon();vkTagsUpd()">${esc(VK.smsT||'')}</textarea>''')
rep('''<p class="mut" style="font-size:13px;margin:6px 0 0">Звук — самый цепкий кусок трека. Публикуй со второго аккаунта TikTok, как сказано в задаче.</p></div>`}''','''<p class="mut" style="font-size:13px;margin:6px 0 0">Звук — самый цепкий кусок трека. Публикуй со второго аккаунта TikTok, как сказано в задаче.</p><div id="vktags">${vkTagsH()}</div></div>`}''')
JS=r'''
/*TMM-W373*/
function smsTags(ph,name){const x=String(ph||'').toLowerCase().replace(/ё/g,'е');let T;
 if(/не отвеча|перестать|забы|расста|без тебя|остать|скуча|ищу тебя|первым|прочитан|бывш|отпуст|уход|ушел|ушла|прощ|не вернешь|не пиши/.test(x))T=['#sms4love','#разлука','#отношения','#цитаты'];
 else if(/люб|обним|красот|звезд|тепл|важнее|тону|в гости|целу|мой человек|моя|мой/.test(x))T=['#sms4love','#любовь','#отношения','#цитаты'];
 else T=['#sms4love','#переписка','#отношения','#цитаты'];
 const n=String(name||'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]/g,'');if(n.length>=2&&n.length<=24&&!/^\d+$/.test(n))T.push('#'+n);return T}
function vkTagsH(){try{let nm='';try{const r=VK&&VK.rid?(P().releases||[]).find(q=>q.id===VK.rid):null;nm=r?r.name:''}catch(e){}const T=smsTags(VK&&VK.smsT,nm);
 return `<p style="font-size:14px;margin:12px 0 6px"><b>Хештеги для подписи в TikTok</b></p><div style="font-size:15px;line-height:1.5;word-break:break-word">${esc(T.join(' '))}</div><button class="chip" style="width:auto;padding:7px 12px;margin:8px 0 0;font-size:13px" onclick="vkTagsCp()">Скопировать хештеги</button><p class="mut" style="font-size:13px;margin:6px 0 0">Подбираются по фразе${nm?' и названию трека':''}. Хватит 3–5 — больше не нужно. В подпись можно добавить и саму фразу.</p>`}catch(e){return ''}}
function vkTagsUpd(){const e=document.getElementById('vktags');if(e)e.innerHTML=vkTagsH()}
function vkTagsCp(){let nm='';try{const r=VK&&VK.rid?(P().releases||[]).find(q=>q.id===VK.rid):null;nm=r?r.name:''}catch(e){}const t=smsTags(VK&&VK.smsT,nm).join(' ');try{navigator.clipboard.writeText(t).then(()=>alert('Хештеги скопированы'),()=>alert(t))}catch(e){alert(t)}}
try{const G=GD&&GD.vf_sms;if(G&&Array.isArray(G.s)&&!G.s.some(x=>/Хештеги/.test(x))){const k=G.s.findIndex(x=>/^На «что за трек\?»/.test(x));G.s.splice(k<0?G.s.length:k,0,'Хештеги: 3–5 по теме фразы, например #sms4love #разлука #отношения #цитаты (про любовь — #любовь вместо #разлука) и хештег с названием трека. В редакторе СМС-видео они подбираются сами.')}}catch(e){}
function mig373(){try{const H373='Хештеги: 3–5 по теме фразы — например #sms4love #разлука #отношения #цитаты и хештег с названием трека. В редакторе СМС-видео они подбираются сами.';if(!S||!Array.isArray(S.p)||S.m373)return;S.m373=1;S.p.forEach(p=>(p.tasks||[]).forEach(t=>{if(t.done||t.cu||t.ed||typeof t.hint!=='string'||/Хештеги:/.test(t.hint))return;if(t.vf==='sms'&&t.hint.includes('Больше — в инструкции.\nПотом:')){t.hint=t.hint.replace('Больше — в инструкции.\nПотом:','Больше — в инструкции.\n'+H373+'\nПотом:');return}if(t.title!==SMSP[0])return;t.hint=t.hint.replace('ссылка на основной профиль.\n','ссылка на основной профиль.\nХештеги: 3–5 по теме фразы — например #sms4love #разлука #отношения #цитаты и хештег с названием трека.\n')}))}catch(e){}}
{const _r373=render;render=function(){mig373();return _r373.apply(this,arguments)}}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
# задача «СМС-видео после релиза» — строка про хештеги
rep('''В шапке аккаунта: «трек — название» и ссылка на основной профиль.\\nПотом:''','''В шапке аккаунта: «трек — название» и ссылка на основной профиль.\\nХештеги: 3–5 по теме фразы — например #sms4love #разлука #отношения #цитаты и хештег с названием трека.\\nПотом:''')
rep('Больше — в инструкции.\\nПотом: на каждый «что за трек?»','Больше — в инструкции.\\nХештеги: 3–5 по теме фразы — например #sms4love #разлука #отношения #цитаты и хештег с названием трека. В редакторе СМС-видео они подбираются сами.\\nПотом: на каждый «что за трек?»')
rep("VKVER='372'","VKVER='373'")
open(sys.argv[2],'w',encoding='utf8').write(s)
