#!/usr/bin/env python3
"""ТММ v337 — «Видео за минуту»: оформление по трендам 2026 (владелец 13.12: «прошерстим тренды оформления, шрифты; цвет фона хука;
как улучшить визуально»). Источники: BlitzCut (подписи TikTok 2026: жирный гротеск, всегда обводка/тень, плашки, выделение слова
жёлтым), SMMplanner (типографика главным элементом, зерно/плёнка, псевдонебрежность), Opus (кинематографичный вид, зерно, аудио-реакция).
1) Цвет плашки хука: белый, чёрный, жёлтый, красный, из обложки, без плашки (белый текст с обводкой); цвет текста — по контрасту.
2) Шрифт субтитров (кириллица, Google Fonts): Системный, Unbounded (широкий), Playfair курсив (лирика), Caveat (от руки),
   Russo One (рэп/рок), Press Start 2P (пиксель/Y2K). Подмена семейства через свойство font контекста (размер подстраивается),
   ждём загрузку (до 4 с), иначе — системный с пометкой.
3) Текст: тень / обводка / плашка.
4) Эффект: нет / плёнка (виньетка, тёплый тон, зерно, засветка) / VHS (строки развёртки, полоса трекинга, PLAY и таймкод).
Для «Заметок» и «Переписки» 2–4 не применяются (свой интерфейс). Маркер /*TMM-W337*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W337*/' in s: sys.exit('v337 уже накатан')
def rep(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('Якорь найден %d раз(а), ждали %d: %r'%(c,n,a[:90]))
    s=s.replace(a,b)
# 1) хук — цвет плашки
rep("function vkHookDraw(g,h,W){g.save();g.font='800 54px system-ui,-apple-system,sans-serif';",
    "function vkHookDraw(g,h,W){g.save();g.__nofx=1;const HC=vkHC();g.font='800 54px system-ui,-apple-system,sans-serif';")
rep("g.fillStyle='rgba(255,255,255,.96)';g.beginPath();const r=22;g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+hh,r);g.arcTo(x+w,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fill();\n g.fillStyle='#111';L.forEach((l,i)=>g.fillText(l,W/2,y+pad*0.7+lh*0.78+i*lh));g.restore()}",
    "if(HC.bg){g.fillStyle=HC.bg;g.beginPath();const r=22;g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+hh,r);g.arcTo(x+w,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fill()}\n g.fillStyle=HC.tx;L.forEach((l,i)=>{const yy=y+pad*0.7+lh*0.78+i*lh;if(!HC.bg){g.lineJoin='round';g.lineWidth=9;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(l,W/2,yy)}g.fillText(l,W/2,yy)});g.__nofx=0;g.restore()}")
rep('\n</script><!--QA309b-->',r"""
/*TMM-W337*/
const VKFONTS=[['sys','Системный','system-ui,-apple-system,sans-serif','',1],['unb','Unbounded','"Unbounded",system-ui,sans-serif','',0.8],['pf','Playfair','"Playfair Display",Georgia,serif','italic',1.05],['cav','Caveat','"Caveat",system-ui,sans-serif','',1.22],['russo','Russo One','"Russo One",system-ui,sans-serif','',0.95],['px','Pixel','"Press Start 2P",ui-monospace,monospace','',0.56]];
const VKHCS=[['w','#ffffff'],['k','#111111'],['y','#ffd23f'],['r','#ff3b30'],['c',null],['n','']];
function vkLum(c){try{const m=c.match(/\d+/g);let r,g,b;if(c[0]==='#'){const h=c.slice(1);r=parseInt(h.slice(0,2),16);g=parseInt(h.slice(2,4),16);b=parseInt(h.slice(4,6),16)}else{[r,g,b]=m.map(Number)}return (0.299*r+0.587*g+0.114*b)/255}catch(e){return 1}}
function vkHC(){const k=(VK&&VK.hc)||'w';if(k==='n')return {bg:'',tx:'#fff'};let c=(VKHCS.find(x=>x[0]===k)||VKHCS[0])[1];if(k==='c')c=(VK&&VK.pal&&VK.pal.acc)||'#7a5cff';return {bg:c,tx:vkLum(c)>0.6?'#111':'#fff'}}
function vkFontsLoad(){try{if(document.getElementById('vkfonts'))return;const l=document.createElement('link');l.id='vkfonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Unbounded:wght@800&family=Playfair+Display:ital,wght@1,700&family=Caveat:wght@700&family=Russo+One&family=Press+Start+2P&display=swap';document.head.appendChild(l)}catch(e){}}
async function vkFontReady(id){const F=VKFONTS.find(x=>x[0]===id);if(!F||id==='sys')return true;try{vkFontsLoad();const spec=(F[3]?F[3]+' ':'')+'700 40px '+F[2];await Promise.race([document.fonts.load(spec,'АБВабвёЁ'),new Promise(r=>setTimeout(r,4000))]);return document.fonts.check(spec,'АБВабв')}catch(e){return false}}
function vkFam(v){const F=VKFONTS.find(x=>x[0]===(VK&&VK.fnt))||VKFONTS[0];if(F[0]==='sys'||VK.fntOk===false)return v;const m=v.match(/^\s*(\d+)\s+(\d+(?:\.\d+)?)px\s+(.*)$/);if(!m)return v;const sz=Math.round(+m[2]*F[4]);return (F[3]?F[3]+' ':'')+(F[0]==='russo'||F[0]==='px'?'400':m[1])+' '+sz+'px '+F[2]}
function vkFxCtx(g){if(g.__fxw)return;g.__fxw=1;const P=CanvasRenderingContext2D.prototype,D=Object.getOwnPropertyDescriptor(P,'font');
 Object.defineProperty(g,'font',{configurable:true,get(){return D.get.call(this)},set(v){D.set.call(this,this.__fx&&!this.__nofx?vkFam(v):v)}});
 g.fillText=function(t,x,y,mw){if(this.__fx&&!this.__nofx&&t&&String(t).trim()){const e=VK.tfx||'sh';if(e==='ol'){this.save();this.shadowBlur=0;this.shadowColor='transparent';const fs=parseFloat((D.get.call(this).match(/(\d+(?:\.\d+)?)px/)||[0,90])[1]);this.lineJoin='round';this.lineWidth=Math.max(6,fs*0.16);this.strokeStyle='rgba(0,0,0,.9)';P.strokeText.call(this,t,x,y);this.restore()}
  else if(e==='bx'){this.save();this.shadowBlur=0;this.shadowColor='transparent';const fs=parseFloat((D.get.call(this).match(/(\d+(?:\.\d+)?)px/)||[0,90])[1]),w=P.measureText.call(this,t).width,al=this.textAlign,x0=al==='center'?x-w/2:al==='right'?x-w:x,p=fs*0.22;this.fillStyle=this.globalAlpha>0?'rgba(0,0,0,.78)':'transparent';vkRR(this,x0-p,y-fs*0.92,w+p*2,fs*1.22,fs*0.22);this.fill();this.restore()}}
  return P.fillText.call(this,t,x,y,mw)}}
function vkFinish(g,t,D){const fx=VK&&VK.efx;if(!fx||fx==='no')return;const W=1080,H=1920;g.save();g.shadowBlur=0;
 if(fx==='film'){g.fillStyle='rgba(255,150,70,.07)';g.fillRect(0,0,W,H);const lx=W*(0.15+0.7*((Math.sin(t*0.5)+1)/2)),lg=g.createRadialGradient(lx,80,10,lx,80,700);lg.addColorStop(0,'rgba(255,120,40,.22)');lg.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=lg;g.fillRect(0,0,W,H);
  const vg=g.createRadialGradient(W/2,H/2,H*0.32,W/2,H/2,H*0.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H);const fz=Math.floor(t*12);g.globalAlpha=0.07;g.fillStyle=g.createPattern(vmNoise(),'repeat');g.translate((fz*131)%256,(fz*71)%256);g.fillRect(-256,-256,W+512,H+512)}
 else if(fx==='vhs'){g.fillStyle='rgba(0,0,0,.10)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,2);const by=(t*260)%(H+200)-100;g.fillStyle='rgba(255,255,255,.06)';g.fillRect(0,by,W,46);g.fillStyle='rgba(120,200,255,.05)';g.fillRect(0,0,W,H);
  g.font='400 44px ui-monospace,Menlo,monospace';g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=6;g.textAlign='left';g.fillText('PLAY ▶',70,150);const s=Math.floor(t),f=Math.floor((t%1)*30);g.fillText('SP 00:00:'+String(s).padStart(2,'0')+':'+String(f).padStart(2,'0'),70,H-120)}
 g.restore()}
{const _d2=vkDraw2;vkDraw2=function(g,t,D,lv,o){if(o.st===2||o.st===4)return _d2.apply(this,arguments);vkFxCtx(g);g.__fx=1;try{_d2.apply(this,arguments)}finally{g.__fx=0}vkFinish(g,t,D)}}
{const _bf=vkBgFor;vkBgFor=async function(bg){const r=await _bf.apply(this,arguments);try{VK.pal=r.pal}catch(e){}return r}}
{const _b337=vkBuild;vkBuild=async function(mute){if(VK&&VK.fnt&&VK.fnt!=='sys'&&VK.st!==2&&VK.st!==4){const e=document.getElementById('vkp');if(e)e.textContent='Загружаю шрифт…';VK.fntOk=await vkFontReady(VK.fnt)}else if(VK)VK.fntOk=true;return _b337.apply(this,arguments)}}
{const _o337=vkOpen;vkOpen=function(){vkFontsLoad();return _o337.apply(this,arguments)}}
{const _v337=vkV;vkV=function(){let h=_v337.apply(this,arguments);try{const full=VK.st===2||VK.st===4,chip=(on,tx,js,st)=>`<button class="chip" style="${on?'background:#ffd23f;color:#111;':''}width:auto;padding:7px 12px;margin:0 6px 6px 0;${st||''}" onclick="${js}">${tx}</button>`;
 if(!full){const fs=VKFONTS.map(F=>chip((VK.fnt||'sys')===F[0],F[1],`VK.fnt='${F[0]}';render()`,`font-family:${F[2].replace(/"/g,"'")};${F[3]?'font-style:'+F[3]+';':''}${F[0]==='px'?'font-size:11px;':''}`)).join('');
  const tf=[['sh','Тень'],['ol','Обводка'],['bx','Плашка']].map(([k,n])=>chip((VK.tfx||'sh')===k,n,`VK.tfx='${k}';render()`)).join('');const ef=[['no','Нет'],['film','Плёнка'],['vhs','VHS']].map(([k,n])=>chip((VK.efx||'no')===k,n,`VK.efx='${k}';render()`)).join('');
  const blk=`<div style="margin-top:10px"><b style="font-size:15px">Шрифт</b><div style="margin-top:6px">${fs}</div>${VK.fntOk===false&&VK.fnt!=='sys'?'<div class="mut" style="font-size:13px">Шрифт не загрузился (нет интернета?) — в ролике был системный.</div>':''}<b style="font-size:15px;display:block;margin-top:6px">Текст</b><div style="margin-top:6px">${tf}</div><b style="font-size:15px;display:block;margin-top:6px">Эффект</b><div style="margin-top:6px">${ef}</div></div>`;
  h=h.replace('<b style="display:block;margin-top:8px">6. Хук — по желанию</b>',blk+'<b style="display:block;margin-top:12px">6. Хук — по желанию</b>')}
 const hcs=VKHCS.map(([k,c])=>{const on=(VK.hc||'w')===k,bg=k==='c'?'linear-gradient(135deg,#ff6b6b,#7a5cff)':k==='n'?'transparent':c;return `<button title="${k==='c'?'из обложки':k==='n'?'без плашки':''}" style="width:34px;height:34px;min-height:34px;border-radius:50%;padding:0;margin:0 8px 6px 0;background:${bg};border:${on?'3px solid #ffd23f':'2px solid #555'};${k==='n'?'font-size:12px;color:#aaa':''}" onclick="VK.hc='${k}';render()">${k==='n'?'∅':''}</button>`}).join('');
 h=h.replace('<div class="mut" style="font-size:13px">Хук на экране:',`<div class="mut" style="font-size:13px;margin:4px 0">Плашка хука:</div><div>${hcs}</div><div class="mut" style="font-size:13px">Хук на экране:`)}catch(e){}return h}}
</script><!--QA309b-->""")
open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
