import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
rep("const VKVER='360';","const VKVER='361';")
rep("VKBG={cover:'обложка',color:'цвет',own:'свои кадры'}","VKBG={cover:'обложка',color:'цвет',own:'свои кадры',atm:'атмосфера'}")
rep("if(VK.bg==='own'&&VK.om&&VK.om.type==='img')im=VK.om.ims[0];else if(VK.bg!=='color')im=vkCov()","if(VK.bg==='own'&&VK.om&&VK.om.type==='img')im=VK.om.ims[0];else if(VK.bg==='atm')im=(VK.atmV&&VK.atmV.pim)||null;else if(VK.bg!=='color')im=vkCov()")
rep("if(VK.bg==='own'&&VK.om&&VK.om.type==='img'){ims=VK.om.ims}else if(VK.bg!=='color')im=vkCov()","if(VK.bg==='own'&&VK.om&&VK.om.type==='img'){ims=VK.om.ims}else if(VK.bg==='atm')im=(VK.atmV&&VK.atmV.pim)||null;else if(VK.bg!=='color')im=vkCov()")
JS=r'''
/*TMM-W361 «Атмосфера»: готовые вертикальные видео по настроению (Coverr через наш сервер)*/
const ATMM=[['Дождь','rain'],['Ночь','night sky'],['Город','city night'],['Неон','neon'],['Море','ocean waves'],['Огонь','fire'],['Дым','smoke'],['Снег','snow'],['Лес','forest'],['Небо','clouds'],['Дорога','road night'],['Плёнка','vintage film']];
try{VKKEEP.push('atm')}catch(e){}
function tmTok(){try{const a=tgAcc();return a&&a.tok||''}catch(e){return ''}}
async function tmAtmSearch(q,more){q=String(q||'').trim();if(!q)return;const tok=tmTok();VK.atmQ=q;VK.atmE='';if(!more){VK.atmR=[];VK.atmP=1}else VK.atmP=(VK.atmP||1)+1;
 if(!tok){VK.atmE='off';render();return}VK.atmL=1;render();
 try{const r=await api('GET','/api/stock?kind=video&q='+encodeURIComponent(q)+'&page='+VK.atmP,undefined,tok);const b=r.b||{};
  if(r.st!==200)VK.atmE=r.st===403?'off':'err';else if(b.off)VK.atmE='srv';else if(b.busy)VK.atmE='busy';else if(!b.ok)VK.atmE='err';else{VK.atmR=(VK.atmR||[]).concat(b.items||[]);VK.atmM=!!b.more;if(!VK.atmR.length)VK.atmE='none'}}
 catch(e){VK.atmE='net'}VK.atmL=0;render()}
async function tmMedia(url){try{const r=await fetch(url,{mode:'cors'});if(r.ok)return await r.blob()}catch(e){}
 const tok=tmTok();if(!tok)throw new Error('нет входа');const r=await fetch(API+'/api/stock/file?u='+encodeURIComponent(url),{headers:{authorization:'Bearer '+tok}});if(!r.ok)throw new Error('файл не загрузился');return await r.blob()}
async function tmAtmLoad(){const a=VK.atm;if(!a||!a.src)return;if(VK.atmV&&VK.atmV.id===a.id)return;const id=a.id;VK.atmLd=1;VK.atmV=null;try{render()}catch(e){}
 try{let pim=null;if(a.poster){try{const pb=await tmMedia(a.poster);pim=new Image();pim.src=URL.createObjectURL(pb);await new Promise(ok=>{pim.onload=ok;pim.onerror=ok;setTimeout(ok,6000)})}catch(e){pim=null}}
  const vb=await tmMedia(a.src);const el=document.createElement('video');el.muted=true;el.playsInline=true;el.setAttribute('playsinline','');el.preload='auto';el.src=URL.createObjectURL(vb);
  await new Promise((ok,no)=>{el.onloadeddata=ok;el.onerror=()=>no(new Error('видео не открылось'));setTimeout(ok,15000)});
  if(!pim||!pim.width){try{await vkSeek(el,Math.min(1,(el.duration||2)/2));const c=document.createElement('canvas');c.width=Math.max(2,el.videoWidth||540);c.height=Math.max(2,el.videoHeight||960);c.getContext('2d').drawImage(el,0,0,c.width,c.height);pim=c}catch(e){}}
  if(VK.atm&&VK.atm.id===id)VK.atmV={id,vid:el,pim}}catch(e){VK.atmE='load'}VK.atmLd=0;try{render()}catch(e){}}
function tmAtmPick(i){const it=(VK.atmR||[])[i];if(!it)return;VK.atm={id:it.id,src:it.src,poster:it.poster||it.thumb||'',title:it.title||'',dur:it.dur||0};VK.bg='atm';VK.atmE='';tmAtmLoad()}
{const _bf361=vkBgFor;vkBgFor=async function(bg){if(bg==='atm'&&VK.atm){try{await tmAtmLoad()}catch(e){}const A=VK.atmV;if(A&&A.vid){const v=A.vid,c=document.createElement('canvas'),k=Math.min(1,1080/Math.max(1,v.videoWidth));c.width=Math.max(2,Math.round(v.videoWidth*k));c.height=Math.max(2,Math.round(v.videoHeight*k));let pal={acc:'#ffd23f',dark:'#111'};try{if(A.pim)pal=vkPal(A.pim)}catch(e){}return {vid:v,vfr:c,pal}}}return _bf361.call(this,bg==='atm'?'color':bg)}}
function tmAtmH(){const R=VK.atmR||[],sel=VK.atm&&VK.atm.id,chip=(on,t,js)=>`<button class="chip" style="${on?'background:#ffd23f;color:#111;':''}width:auto;padding:7px 12px;margin:0 6px 6px 0;font-size:14px" onclick="${js}">${t}</button>`;
 const E={off:'Поиск фонов работает в приложении на tvoymuzmanager.ru после входа через Telegram.',srv:'Поиск фонов на сервере пока выключен.',busy:'Лимит поиска на этот час исчерпан — выбери из найденного или попробуй через час.',none:'Ничего не нашлось — попробуй другое настроение или слово по-английски.',net:'Нет связи с сервером — проверь интернет.',err:'Не получилось найти — попробуй ещё раз.',load:'Видео не загрузилось — выбери другое.'}[VK.atmE]||'';
 return `<div style="margin-top:8px"><div class="mut" style="font-size:13px;margin:0 0 6px">Готовые вертикальные видео по настроению:</div><div>${ATMM.map(([n,q])=>chip(VK.atmQ===q,n,`tmAtmSearch('${q}')`)).join('')}</div>
 <div style="display:flex;gap:8px;margin:2px 0 8px"><input id="atmq" placeholder="Своё по-английски: sunset, crowd…" value="${esc(ATMM.some(x=>x[1]===VK.atmQ)?'':(VK.atmQ||''))}" onkeydown="if(event.key==='Enter')tmAtmSearch(this.value)" style="flex:1;margin:0"><button class="ghost" style="width:auto;margin:0;padding:8px 14px" onclick="tmAtmSearch(document.getElementById('atmq').value)">Найти</button></div>
 ${VK.atm?`<div style="font-size:14px;margin:0 0 8px">${VK.atmLd?'Загружаю выбранное видео…':(VK.atmV&&VK.atmV.id===VK.atm.id?'✓ Фон выбран'+(VK.atm.title?': '+esc(VK.atm.title):''):'')}</div>`:''}
 ${E?`<div class="mut" style="font-size:13px;margin:0 0 8px">${E}</div>`:''}${VK.atmL&&!R.length?'<div class="mut" style="font-size:13px">Ищу…</div>':''}
 ${R.length?`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${R.map((it,i)=>`<button aria-label="${esc(it.title||'видео')}" onclick="tmAtmPick(${i})" style="position:relative;padding:0;margin:0;min-height:0;aspect-ratio:9/16;border-radius:12px;overflow:hidden;border:${sel===it.id?'3px solid #ffd23f':'1px solid var(--line)'};background:#111 url('${esc(it.thumb||it.poster||'')}') center/cover"><span style="position:absolute;right:4px;bottom:4px;font-size:11px;background:rgba(0,0,0,.6);color:#fff;border-radius:6px;padding:1px 5px">${it.dur?it.dur+' с':''}</span>${sel===it.id?'<span style="position:absolute;left:4px;top:4px;background:#ffd23f;color:#111;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-weight:800">✓</span>':''}</button>`).join('')}</div>${VK.atmM?`<button class="ghost" style="margin-top:8px" ${VK.atmL?'disabled':''} onclick="tmAtmSearch(VK.atmQ,1)">${VK.atmL?'Ищу…':'Ещё'}</button>`:''}`:''}
 <div class="mut" style="font-size:12px;margin-top:8px">Видео: <a href="https://coverr.co" target="_blank" rel="noopener" style="color:inherit">Coverr</a> · в ролике подписи не будет</div></div>`}
{const _v361=vkV;vkV=function(){let h=_v361.apply(this,arguments);try{
 h=h.replace(/(onclick="VK\.bg='own';render\(\)">Свои кадры<\/button>)/,`$1<button class="chip" style="${VK.bg==='atm'?'background:#ffd23f;color:#111;':''}width:auto;padding:8px 14px;margin:0 6px 6px 0" onclick="VK.bg='atm';render()">Атмосфера</button>`);
 h=h.replace('«Атмосфера» (готовые кадры по настроению) — следующим шагом.',VK.bg==='atm'?tmAtmH():'');
}catch(e){}return h}}
// после восстановления настроек — подгрузить выбранное видео
{const _o361=vkOpen;vkOpen=function(){const r=_o361.apply(this,arguments);try{if(VK&&VK.bg==='atm'&&VK.atm&&!VK.atmV)setTimeout(()=>tmAtmLoad(),300)}catch(e){}return r}}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
open(dst,'w').write(s)
