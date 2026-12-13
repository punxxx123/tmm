#!/usr/bin/env python3
"""ТММ v342 — «Видео за минуту» (владелец 13.12 «все делаем» по итогам стресс-теста):
1) Настройки запоминаются для трека (r.vk): строки, тапы, отрезок, хук и его вид, форматы, оформление, фон, входящее, имя — при новом открытии всё на месте.
2) «▶ Проиграть» в предпросмотре — движение и звук отрезка до сборки.
3) «Зоны TikTok» — показать в предпросмотре, где лягут кнопки справа, подпись снизу и верхняя панель.
4) Свои фото меняются в ритм: смены ~каждые 2 с, подтянутые к ближайшим долям трека (ударам); переключатель «в ритм / равномерно».
5) После сборки у каждого ролика «📤 Опубликовать» (меню «Поделиться») и плашка «Выложил? → Вставить ссылку в задачу» (openDone).
Маркер /*TMM-W342*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W342*/' in s: sys.exit('v342 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
rep("function vkDraw2(g,t,D,lv,o){let o2=o;if(o.ims&&o.ims.length){const k=Math.min(o.ims.length-1,Math.floor(t/(D/o.ims.length)));",
    "function vkDraw2(g,t,D,lv,o){let o2=o;if(o.ims&&o.ims.length){const k=o.cuts?o.cuts.filter(c=>c<=t).length%o.ims.length:Math.min(o.ims.length-1,Math.floor(t/(D/o.ims.length)));")
rep('\n</script><!--QA309b-->',r"""
/*TMM-W342*/
const VKKEEP=['sel','own','times','lat','hook','hall','hc','sts','st','fnt','tfx','efx','bg','inc','incg','to','D','off','q','pc','vg'];
function vkSave(){try{if(!VK||!VK.rid)return;const r=vkRel();if(!r)return;const o={};VKKEEP.forEach(k=>{if(VK[k]!==undefined&&k!=='vg')o[k]=VK[k]});r.vk=o;save()}catch(e){}}
let VKSV=0;function vkSaveSoon(){clearTimeout(VKSV);VKSV=setTimeout(vkSave,800)}
{const _o342=vkOpen;vkOpen=function(tid){_o342.apply(this,arguments);try{const r=vkRel();if(r&&r.vk&&VK){const keepOff=VK.off;Object.keys(r.vk).forEach(k=>{if(VKKEEP.includes(k))VK[k]=r.vk[k]});VK.restored=1;if(VK.buf&&VK.off>VK.buf.duration)VK.off=keepOff;render()}}catch(e){}}}
{const _r342=render;render=function(){const o=_r342.apply(this,arguments);try{if(pgr==='vmk'&&VK&&!VK.busy)vkSaveSoon()}catch(e){}return o}}
document.addEventListener('input',()=>{try{if(pgr==='vmk')vkSaveSoon()}catch(e){}},true);
{const _bk342=vkBack;vkBack=function(){try{vkPvStop();vkSave()}catch(e){}return _bk342.apply(this,arguments)}}
// IDB: после восстановления не затирать отрезок из настроек
{const _op342=vkOpen;vkOpen=function(){_op342.apply(this,arguments);try{if(VK&&VK.restored&&VK.rid){const off=VK.off,rid=VK.rid;const iv=setInterval(()=>{if(!VK||VK.rid!==rid){clearInterval(iv);return}if(VK.buf){clearInterval(iv);if(off!=null&&off<=VK.buf.duration&&VK.off!==off){VK.off=off;render()}}},200);setTimeout(()=>clearInterval(iv),15000)}}catch(e){}}}
// 4 ритм
function vkOnsets(){try{const b=VK.buf,sr=b.sampleRate,c=b.getChannelData(0),s0=Math.round((VK.off||0)*sr),D=VK.D||15,w=Math.round(sr*0.05),E=[];for(let i=0;i<D/0.05;i++){let s=0;const a=s0+i*w;for(let j=a;j<a+w&&j<c.length;j+=4)s+=c[j]*c[j];E.push(s)}const F=E.map((e,i)=>Math.max(0,e-(i?E[i-1]:e)));const m=F.reduce((a,x)=>a+x,0)/Math.max(1,F.length);const P=[];for(let i=1;i<F.length-1;i++)if(F[i]>m*2.2&&F[i]>=F[i-1]&&F[i]>=F[i+1])P.push(i*0.05);return P}catch(e){return []}}
function vkCuts(){const D=VK.D||15,P=vkOnsets(),C=[];for(let t=2;t<D-0.5;t+=2){let best=t,bd=0.6;P.forEach(p=>{const d=Math.abs(p-t);if(d<bd){bd=d;best=p}});if(!C.length||best-C[C.length-1]>0.8)C.push(+best.toFixed(2))}return C}
{const _bf342=vkBgFor;vkBgFor=async function(bg){const r=await _bf342.apply(this,arguments);try{if(r&&r.ims&&r.ims.length>1&&VK.pc!=='even'&&VK.buf)r.cuts=vkCuts()}catch(e){}return r}}
// 2–3 живой предпросмотр и зоны
let VKPP=null;function vkPvStop(){try{if(VKPP){VKPP.stop=1;try{VKPP.src.stop()}catch(e){}try{VKPP.ac.close()}catch(e){}}}catch(e){}VKPP=null;const b=document.getElementById('vkpvb');if(b)b.textContent='▶ Проиграть';try{vkPv()}catch(e){}}
function vkPvPlay(){if(VKPP){vkPvStop();return}if(!VK||!VK.buf)return;vkStop();const el=document.getElementById('vkpv');if(!el)return;const ac=new (window.AudioContext||window.webkitAudioContext)(),src=ac.createBufferSource();src.buffer=VK.buf;src.connect(ac.destination);const D=VK.D||15,t0=ac.currentTime+0.1;src.start(t0,VK.off||0,D);
 const S=vkSts(),st=S[0];let L=vkSel();if(!L.length)L=['Твоя строка песни','появится здесь'];const T=vkTimes(L,D);let im=null,ims=null;if(!VKFULL.has(st)){if(VK.bg==='own'&&VK.om&&VK.om.type==='img'){ims=VK.om.ims}else if(VK.bg!=='color')im=vkCov()}const pal=(im&&im.width)?vkPal(im):(ims?vkPal(ims[0]):{acc:'#7a5cff',dark:'#141428'});const cuts=ims&&ims.length>1&&VK.pc!=='even'?vkCuts():null;
 const P0={ac,src,stop:0};VKPP=P0;const b=document.getElementById('vkpvb');if(b)b.textContent='■ Стоп';const g=el.getContext('2d');
 const f=()=>{if(P0.stop||VKPP!==P0)return;const t=ac.currentTime-t0;if(t>D+0.1){vkPvStop();return}const tt=Math.max(0,t);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,el.width,el.height);g.setTransform(el.width/1080,0,0,el.height/1920,0,0);try{vkDraw2(g,tt,D,0.3+0.2*Math.abs(Math.sin(tt*4)),{im:im&&im.width?im:null,ims,cuts,pal,L,T,st,hook:String(VK.hook||'').trim(),hall:VK.hall!==0});if(VK.sz)vkZones(g)}catch(e){}g.setTransform(1,0,0,1,0,0);requestAnimationFrame(f)};requestAnimationFrame(f)}
function vkZones(g){g.save();g.fillStyle='rgba(255,59,48,.22)';g.strokeStyle='rgba(255,59,48,.9)';g.lineWidth=6;[[0,0,1080,190,'панель'],[900,880,180,820,'кнопки'],[0,1600,880,320,'подпись']].forEach(([x,y,w,h,n])=>{g.fillRect(x,y,w,h);g.strokeRect(x+3,y+3,w-6,h-6);g.fillStyle='#fff';g.font='700 46px system-ui,sans-serif';g.textAlign='left';g.fillText(n,x+24,y+64);g.fillStyle='rgba(255,59,48,.22)'});g.restore()}
{const _pv342=vkPv;vkPv=function(){if(VKPP)return;_pv342.apply(this,arguments);try{if(VK&&VK.sz){const el=document.getElementById('vkpv');if(el){const g=el.getContext('2d');g.setTransform(el.width/1080,0,0,el.height/1920,0,0);vkZones(g);g.setTransform(1,0,0,1,0,0)}}}catch(e){}}}
{const _b342=vkBuild;vkBuild=async function(){vkPvStop();const r=await _b342.apply(this,arguments);try{vkSave()}catch(e){}return r}}
// 5 опубликовать
async function vkPub(i){await vkSave3(i);VK.pub=1;render()}
function vkToLink(){const id=VK&&VK.tid;vkBack();setTimeout(()=>{try{mod='';openDone(id)}catch(e){}},250)}
{const _v342=vkV;vkV=function(){let h=_v342.apply(this,arguments);try{
 h=h.replace('<div class="mut" style="font-size:12px;margin-top:6px">Один кадр, без движения — чтобы прикинуть вид</div>',`<div style="display:flex;gap:8px;justify-content:center;margin-top:8px"><button id="vkpvb" class="ghost" style="width:auto;padding:8px 14px;margin:0" ${VK.buf?'':'disabled'} onclick="vkPvPlay()">▶ Проиграть</button><button class="chip" style="width:auto;padding:8px 12px;margin:0;${VK.sz?'background:#ffd23f;color:#111':''}" onclick="VK.sz=VK.sz?0:1;render()">Зоны TikTok</button></div>${VK.sz?'<div class="mut" style="font-size:12px;margin-top:6px">Красное — куда лягут кнопки и подпись TikTok. Важный текст держи вне этих зон.</div>':''}`);
 const own=VK.bg==='own'&&VK.om&&VK.om.type==='img'&&VK.om.n>1;if(own&&!vkSts().every(x=>VKFULL.has(x)))h=h.replace(/(<input type="file" accept="image\/\*,video\/\*" multiple onchange="vkOwn\(this\)"><\/label>)/,`$1<div class="mut" style="font-size:13px;margin:6px 0 2px">Смена фото: <button class="chip" style="width:auto;padding:4px 10px;margin:0 4px;${VK.pc!=='even'?'background:#ffd23f;color:#111':''}" onclick="VK.pc='beat';render()">в ритм</button><button class="chip" style="width:auto;padding:4px 10px;margin:0 4px;${VK.pc==='even'?'background:#ffd23f;color:#111':''}" onclick="VK.pc='even';render()">равномерно</button></div>`);
 h=h.replace(/<button class="btn" style="margin-top:6px" onclick="vkSave3\((\d+)\)">💾 Сохранить видео<\/button>/g,'<div style="display:flex;gap:8px;margin-top:6px"><button class="btn" style="flex:1;margin:0" onclick="vkPub($1)">📤 Опубликовать</button><button class="ghost" style="flex:1;margin:0" onclick="vkSave3($1)">💾 Сохранить видео</button></div>');
 if(VK.res3&&VK.res3.length){const card=`<div class="c" style="border-color:#ffd23f"><b>${VK.pub?'Выложил?':'Как выложишь'}</b><div class="mut" style="font-size:14px;margin:6px 0 10px">Вставь ссылку на ролик в задачу — она засчитается и даст опыт.</div><button class="btn" onclick="vkToLink()">🔗 Вставить ссылку в задачу</button></div>`;h=h.replace('<div class="mut" style="font-size:13px">Выложи и вставь ссылку в задачу — она засчитается как обычно.</div>',card)}
 if(VK.restored){h=h.replace('видно только тебе</p>','видно только тебе</p><div class="mut" style="font-size:13px;margin:-6px 0 10px">↺ Настройки прошлой сборки для этого трека восстановлены</div>')}
 }catch(e){}return h}}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
