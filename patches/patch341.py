#!/usr/bin/env python3
"""ТММ v341 — стресс-тест «Видео за минуту» (владелец 13.12): исправления и улучшения.
Ошибки: (1) битый аудиофайл — ошибка не показывалась (только после загрузки трека) + необработанный отказ decodeAudioData;
(2) ролики прошлых сборок не освобождались из памяти (5 сборок — 5 наборов); (3) уход «К задаче» во время сборки — сборка шла дальше.
UX: живой предпросмотр кадра над «Собрать» (первый выбранный формат, обновляется при изменениях); «Шрифт/Текст/Эффект» свёрнуты
в «🎨 Оформление» (сводка в заголовке); кнопка «⬆ Загрузить трек / Заменить трек» вместо системного «Choose File»; «5. Стиль текста» →
«5. Формат»; после сборки экран прокручивается к роликам. Маркер /*TMM-W341*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W341*/' in s: sys.exit('v341 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
n=s.count("await new Promise((ok,no)=>AC.decodeAudioData(ab,ok,no))")
s=s.replace("await new Promise((ok,no)=>AC.decodeAudioData(ab,ok,no))","await vkDec(AC,ab)")
print('decode заменено',n)
rep("VK.busy=1;VK.res=null;VK.res3=null;","VK.busy=1;VK.cancel=0;(VK.res3||[]).forEach(x=>{try{URL.revokeObjectURL(x.url)}catch(e){}});VK.res=null;VK.res3=null;")
rep("for(let f=0;f<N;f++){if(verr)throw verr;const t=f/FPS;if(o.vid)","for(let f=0;f<N;f++){if(verr)throw verr;if(VK&&VK.cancel)throw new Error('Сборка остановлена');const t=f/FPS;if(o.vid)")
rep('\n</script><!--QA309b-->',r"""
/*TMM-W341*/
function vkDec(AC,ab){return new Promise((ok,no)=>{let d=0;try{const p=AC.decodeAudioData(ab,b=>{if(!d){d=1;ok(b)}},e=>{if(!d){d=1;no(e||new Error('не аудио'))}});if(p&&p.then)p.then(b=>{if(!d){d=1;ok(b)}},e=>{if(!d){d=1;no(e)}})}catch(e){if(!d){d=1;no(e)}}})}
{const _bk=vkBack;vkBack=function(){try{if(VK&&VK.busy)VK.cancel=1}catch(e){}return _bk.apply(this,arguments)}}
{const _b341=vkBuild;vkBuild=async function(){const r=await _b341.apply(this,arguments);try{if(pgr==='vmk'&&VK&&VK.res3&&VK.res3.length)setTimeout(()=>{const v=document.querySelector('#app video');if(v)v.scrollIntoView({behavior:'smooth',block:'center'})},120)}catch(e){}return r}}
let VKPVC=null,VKPVT=0;
function vkPv(){try{const el=document.getElementById('vkpv');if(!el||!VK||VK.busy)return;const S=vkSts(),st=S[0],D=VK.D||15;let L=vkSel();if(!L.length)L=['Твоя строка песни','появится здесь'];const T=vkTimes(L,D),k=Math.min(1,T.length-1),tp=VKFULL.has(st)?Math.min(D-0.5,(T[k]?T[k][0]:2)+0.8):Math.min(D-0.5,(T[0]?T[0][0]:1)+0.7);
 let im=null;if(!VKFULL.has(st)){if(VK.bg==='own'&&VK.om&&VK.om.type==='img')im=VK.om.ims[0];else if(VK.bg!=='color')im=vkCov()}const pal=im&&im.width?vkPal(im):{acc:'#7a5cff',dark:'#141428'};VK.pal=pal;
 const g=el.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,el.width,el.height);g.setTransform(el.width/1080,0,0,el.height/1920,0,0);vkDraw2(g,tp,D,0.35,{im:im&&im.width?im:null,pal,L,T,st,hook:String(VK.hook||'').trim(),hall:VK.hall!==0});g.setTransform(1,0,0,1,0,0)}catch(e){}}
function vkPvSoon(){clearTimeout(VKPVT);VKPVT=setTimeout(vkPv,250)}
{const _r341=render;render=function(){const o=_r341.apply(this,arguments);try{if(pgr==='vmk')requestAnimationFrame(vkPv)}catch(e){}return o}}
document.addEventListener('input',()=>{try{if(pgr==='vmk')vkPvSoon()}catch(e){}},true);
{const _v341=vkV;vkV=function(){let h=_v341.apply(this,arguments);try{
 // трек
 const a=h.indexOf('<div class="c"><b>1. Трек</b>'),b2=a>=0?h.indexOf('</label></div>',a):-1;if(a>=0&&b2>a){const dur=VK.buf?VK.buf.duration:0;const card=`<div class="c"><b>1. Трек</b><div class="mut" style="margin:6px 0 8px;font-size:14px">${VK.auN?'✓ '+esc(VK.auN)+(VK.buf?' · '+vkMM(dur):'')+(VK.saved?' · сохранён на телефоне':''):'Загрузи мастер — mp3, wav или m4a'}</div><label style="display:block;text-align:center;padding:12px;border:1px solid var(--line,#333);border-radius:14px;font-weight:700;cursor:pointer;margin:0">${VK.buf?'Заменить трек':'⬆ Загрузить трек'}<input type="file" accept="audio/*,.mp3,.wav,.m4a" onchange="vkPick(this)" style="display:none"></label>${VK.err&&!VK.buf?`<p style="color:var(--bad,#ff6b81);margin:8px 0 0">${esc(VK.err)}. Попробуй другой файл — mp3, wav или m4a.</p>`:''}</div>`;h=h.slice(0,a)+card+h.slice(b2+'</label></div>'.length)}
 h=h.replace('<b>5. Стиль текста</b>','<b>5. Формат</b>');
 // оформление
 const f0=h.indexOf('<div style="margin-top:10px"><b style="font-size:15px">Шрифт</b>');if(f0>=0){const e0=h.indexOf('Эффект</b>',f0),e1=e0>0?h.indexOf('</div></div>',e0):-1;if(e1>0){const inner=h.slice(f0,e1+12),F=(VKFONTS.find(x=>x[0]===(VK.fnt||'sys'))||VKFONTS[0])[1],TX={sh:'тень',ol:'обводка',bx:'плашка'}[VK.tfx||'sh'],EF={no:'без эффекта',film:'плёнка',vhs:'VHS',cam:'камкордер'}[VK.efx||'no'];
  h=h.slice(0,f0)+`<details ${VK.dsg?'open':''} ontoggle="VK.dsg=this.open?1:0" style="margin-top:10px"><summary style="cursor:pointer;font-weight:700;font-size:15px;padding:6px 0">🎨 Оформление <span class="mut" style="font-weight:500;font-size:13px">· ${esc(F)} · ${TX} · ${EF}</span></summary>${inner}</details>`+h.slice(e1+12)}}
 // предпросмотр
 const iB=h.indexOf('<div class="c"><button class="btn"');if(iB>=0){const S=vkSts();h=h.slice(0,iB)+`<div class="c" style="text-align:center"><b>Предпросмотр</b> <span class="mut" style="font-size:13px">· ${esc(VKST[S[0]])}${S.length>1?' и ещё '+(S.length-1):''}</span><canvas id="vkpv" width="270" height="480" style="width:180px;height:320px;border-radius:14px;display:block;margin:8px auto 0;background:#000"></canvas><div class="mut" style="font-size:12px;margin-top:6px">Один кадр, без движения — чтобы прикинуть вид</div></div>`+h.slice(iB)}
 }catch(e){}return h}}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
