import sys,re
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
# 1) обращение по роду: весь экран и окна проходят через tmGend
rep("A.innerHTML=h+`<nav class=\"tabs\">","A.innerHTML=tmGend(h)+`<nav class=\"tabs\">")
rep("</nav>`+mod;try{A.classList.toggle('wide'","</nav>`+tmGend(mod);try{A.classList.toggle('wide'")
# 2) название — в русском без заглавных в каждом слове
s=s.replace('Твой Музыкальный Менеджер','Твой музыкальный менеджер').replace('Твой<br>Музыкальный<br>Менеджер','Твой<br>музыкальный<br>менеджер')
# 3) советы — короче и по делу (префиксы сохранены: по ним работают фильтры)
rep("Сейчас темп ровный — держи ритм: регулярность и даёт этот рост.`","Последние недели без скачков — рост держится на регулярных публикациях.`")
rep("— рост идёт. Держи ритм: регулярность и есть то, что его даёт.`","— рост идёт. Ровный период — норма, продолжай публиковать по плану.`")
# 4) имя на главной без 🎵
rep("<small>Привет,</small><b>${esc(p.name)} 🎵</b></div><div class=\"dtl\">","<small>Привет,</small><b>${esc(p.name)}</b></div><div class=\"dtl\">")
rep("<div><small>Привет,</small><b>${esc(p.name)} 🎵</b></div></div>","<div><small>Привет,</small><b>${esc(p.name)}</b></div></div>")
# 5) обложка-заглушка: градиент и буквы названия вместо 🎵
rep("<div class=\"l\" style=\"background:${r.cover?`url(${r.cover}) center/cover`:M[0]}\">${r.cover?'':'🎵'}","<div class=\"l\" style=\"background:${r.cover?`url(${r.cover}) center/cover`:tmCovBg(r.name)}\">${r.cover?'':tmCovTx(r.name,34)}")
rep("<div class=\"mi\" style=\"background:${r.cover?`url(${r.cover}) center/cover`:'#9b6bff'}\">${r.cover?'':'🎵'}</div>","<div class=\"mi\" style=\"background:${r.cover?`url(${r.cover}) center/cover`:tmCovBg(r.name)}\">${r.cover?'':tmCovTx(r.name,20)}</div>")
# 6) плитки на «Релизах» — три в ряд, без обрезки
rep("<div class=\"hs\"><div class=\"tl\">💿<b class=\"y\">${p.releases.length}</b>Всего релизов</div>","<div class=\"hs hs3\"><div class=\"tl\">💿<b class=\"y\">${p.releases.length}</b>Всего релизов</div>")

rep("<div class=\"mut\" style=\"font-size:17px;margin:2px 0 8px\">${esc(p.genre||'Не указан')}</div>","<div class=\"mut\" style=\"font-size:17px;margin:2px 0 8px\">${esc(p.genre||'Не указан')}${tmVgRow(p)}</div>")
JS=r'''
/*TMM-W358 «солиднее»: обращение по роду, обложки-заглушки, битые картинки*/
(function(){try{const st=document.createElement('style');st.textContent='.hs.hs3{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;overflow:visible!important}.hs.hs3 .tl{min-width:0!important;width:auto!important;padding-left:6px;padding-right:6px}.hs.hs3 .tl b{font-size:clamp(20px,6.4vw,30px);white-space:nowrap}.tmcov{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-weight:800;color:rgba(255,255,255,.92);letter-spacing:-.02em;text-shadow:0 1px 6px rgba(0,0,0,.25)}';document.head.appendChild(st)}catch(e){}})();
const TMCOV=[['#7a5cff','#2d1f6e'],['#ff5f7e','#6e1a36'],['#2fa6ff','#123a73'],['#22c58b','#0d4e38'],['#ff9a3c','#6e340c'],['#c86bff','#45196e'],['#f5c842','#7a5a0c']];
function tmHash(x){let h=0;x=String(x||'');for(let i=0;i<x.length;i++)h=(h*31+x.charCodeAt(i))|0;return Math.abs(h)}
function tmCovBg(n){const c=TMCOV[tmHash(n)%TMCOV.length];return `linear-gradient(135deg,${c[0]},${c[1]})`}
function tmIni(n){const w=String(n||'').replace(/[«»"]/g,'').trim().split(/\s+/).filter(Boolean);if(!w.length)return '♪';return (w.length>1?w[0][0]+w[1][0]:w[0].slice(0,2)).toUpperCase()}
function tmCovTx(n,fs){return `<span class="tmcov" style="font-size:${fs}px">${esc(tmIni(n))}</span>`}
// битая картинка (аватар/обложка) — прячем вместо значка «сломанного изображения»
try{document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'){t.style.visibility='hidden'}},true)}catch(e){}
// «вырос(ла)», «сделал(а)» → по роду артиста (p.vg: 'm' | 'f'); пока не выбран — как было
const TMGF={'прошёл':'прошла','свёл':'свела','Он':'Она','он':'она','внёс':'внесла','нашёл':'нашла','пришёл':'пришла'};
function tmGendW(w,x,f){if(!f)return w;
 if(x==='а')return TMGF[w]||w+'а';
 if(x==='ла')return TMGF[w]||w+'ла';
 if(x==='ась')return w.replace(/ся$/,'')+'ась';
 if(x==='лась')return w.replace(/лся$/,'')+'лась';
 if(x==='ая')return w.replace(/(ый|ой|ий)$/,'')+'ая';
 if(x==='на')return w.replace(/ен$/,'')+'на';
 if(x==='неё')return 'неё';
 if(x==='ой')return w.replace(/(ым|ом)$/,'')+'ой';
 if(x==='шла')return w.replace(/(шёл|шел)$/,'')+'шла';
 return w}
function tmGend(h){try{const p=P(),g=p&&p.vg;if(g!=='m'&&g!=='f')return h;const f=g==='f';return String(h).replace(/([А-Яа-яЁё]+)\((а|ла|ась|лась|ая|на|неё|ой|шла)\)/g,(m,w,x)=>tmGendW(w,x,f))}catch(e){return h}}

// как обращаться: «он / она» — один раз на главной и в профиле
function tmVgSet(v){const p=P();if(!p)return;p.vg=v;save();render()}
function tmVgRow(p){const g=p&&p.vg,b=(v,n)=>`<a role="button" style="cursor:pointer;margin-left:6px;${g===v?'color:#ffd23f;font-weight:700':'text-decoration:underline;text-underline-offset:3px'}" onclick="event.stopPropagation();tmVgSet('${v}')">${n}</a>`;return `<span style="font-size:14px"> · обращаться:${b('m','он')}${b('f','она')}</span>`}
{const _home358=home;home=function(p){let h=_home358.apply(this,arguments);try{if(p&&!p.vg&&!flow){const c=`<div class="c" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px"><span style="flex:1 1 180px;font-size:15px">Как к тебе обращаться в подсказках?</span><span><button class="ghost" style="width:auto;margin:0 6px 0 0;padding:8px 16px" onclick="tmVgSet('m')">Он</button><button class="ghost" style="width:auto;margin:0;padding:8px 16px" onclick="tmVgSet('f')">Она</button></span></div>`;const i=h.indexOf('Релизы в работе');const j=i>0?h.lastIndexOf('<h2',i):-1;h=j>0?h.slice(0,j)+c+h.slice(j):h+c}}catch(e){}return h}}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
s=s.replace("const VKVER='357';","const VKVER='358';",1)
open(dst,'w').write(s)
