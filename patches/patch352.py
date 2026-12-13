import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
# текст лирики — через vkTxt (нет/тень/обводка/плашка + цвет текста), без подмены fillText
rep("L.forEach((l,k)=>g.fillText(l,vkCX(),H*0.52+","L.forEach((l,k)=>vkTxt(g,l,vkCX(),H*0.52+")
rep("B.L.forEach((l,j)=>g.fillText(l,cx,top+j*B.lh+B.lh*0.78))","B.L.forEach((l,j)=>vkTxt(g,l,cx,top+j*B.lh+B.lh*0.78))")
rep("g.fillText(wd,xx,yy)","vkTxt(g,wd,xx,yy)")
rep("const e=VK.tfx||'sh';","const e='__v352';")
rep("TX={sh:'тень',ol:'обводка',bx:'плашка'}","TX={no:'без обводки',sh:'тень',ol:'обводка',bx:'плашка'}")
# цвет фона
rep("const pal=im&&im.width?vkPal(im):{acc:'#7a5cff',dark:'#141428'};VK.pal=pal;","const pal=im&&im.width?vkPal(im):vkColPal();VK.pal=pal;")
rep("(ims?vkPal(ims[0]):{acc:'#7a5cff',dark:'#141428'})","(ims?vkPal(ims[0]):vkColPal())")
JS=r'''
/*TMM-W352*/
const VKTC=[['w','#ffffff'],['y','#ffd23f'],['k','#111111'],['p','#ff7ab6'],['c','#7fe7ff'],['r','#ff4d4d']];
const VKBGC=[['auto','','','из обложки'],['v','#7a5cff','#141428'],['r','#e0394d','#1a0508'],['b','#2f7bff','#06122a'],['g','#22c58b','#04190f'],['p','#ff5fa2','#22061a'],['o','#ff8a2a','#1d0c02'],['k','#3a3a3a','#000000'],['w','#ffffff','#d9d9de']];
try{VKKEEP.push('tc','bgc')}catch(e){}
function vkColPal(){const k=VK&&VK.bgc;const c=VKBGC.find(x=>x[0]===k&&x[1]);if(c)return {acc:c[1],dark:c[2]};try{const im=vkCov();if(im&&im.width)return vkPal(im)}catch(e){}return {acc:'#7a5cff',dark:'#141428'}}
{const _bf352=vkBgFor;vkBgFor=async function(bg){const r=await _bf352.apply(this,arguments);try{if(bg==='color'&&r&&!r.im&&!r.ims&&!r.vfr){const c=VKBGC.find(x=>x[0]===VK.bgc&&x[1]);if(c){r.pal={acc:c[1],dark:c[2]};VK.pal=r.pal}}}catch(e){}return r}}
function vkTCol(fs){const tc=VK&&VK.tc;if(!tc||tc==='w')return fs;const f=String(fs).toLowerCase();if(f==='#ffffff'||f==='#fff'||f==='white')return (VKTC.find(x=>x[0]===tc)||VKTC[0])[1];return fs}
function vkTxt(g,t,x,y){t=String(t==null?'':t);const P=CanvasRenderingContext2D.prototype;if(!t.trim())return;const e=(VK&&VK.tfx)||'sh',fs=parseFloat((String(g.font).match(/(\d+(?:\.\d+)?)px/)||[0,80])[1])||80;g.save();const col=vkTCol(g.fillStyle),dark=vkLum(String(col))<0.45;
 if(e==='bx'){g.shadowBlur=0;g.shadowColor='transparent';const w=g.measureText(t).width,al=g.textAlign,x0=al==='center'?x-w/2:al==='right'?x-w:x,p=fs*0.24;g.fillStyle=dark?'rgba(255,255,255,.9)':'rgba(0,0,0,.8)';vkRR(g,x0-p,y-fs*0.9,w+p*2,fs*1.22,fs*0.24);g.fill()}
 else if(e==='ol'){g.shadowBlur=0;g.shadowColor='transparent';g.lineJoin='round';g.miterLimit=2;g.lineWidth=Math.max(6,fs*0.17);g.strokeStyle=dark?'rgba(255,255,255,.95)':'rgba(0,0,0,.92)';P.strokeText.call(g,t,x,y)}
 else if(e==='sh'){g.shadowColor=dark?'rgba(255,255,255,.75)':'rgba(0,0,0,.9)';g.shadowBlur=Math.max(14,fs*0.32);g.shadowOffsetX=0;g.shadowOffsetY=Math.max(3,fs*0.06)}
 else{g.shadowBlur=0;g.shadowColor='transparent'}
 g.fillStyle=col;P.fillText.call(g,t,x,y);if(e==='sh')P.fillText.call(g,t,x,y);g.restore()}
// экран: без «Зон TikTok»; «Текст»: Нет/Тень/Обводка/Плашка; цвет текста; цвет фона; «Оформление» (с плашкой хука) — перед предпросмотром
{const _v352=vkV;vkV=function(){if(VK&&VK.dsg===undefined)VK.dsg=1;if(VK)VK.sz=0;let h=_v352.apply(this,arguments);try{
 h=h.replace(/<button class="chip"[^>]*onclick="VK\.sz=VK\.sz\?0:1;render\(\)">Зоны TikTok<\/button>/,'');h=h.replace(/<div class="mut" style="font-size:12px;margin-top:6px">Красное — [^<]*<\/div>/,'');
 const chipS=on=>`style="${on?'background:#ffd23f;color:#111;':''}width:auto;padding:7px 12px;margin:0 6px 6px 0;"`;
 h=h.replace(/(<button class="chip"[^>]*onclick="VK\.tfx='sh';render\(\)">Тень<\/button>)/,`<button class="chip" ${chipS(VK.tfx==='no')} onclick="VK.tfx='no';render()">Нет</button>$1`);
 const dot=(on,bg,js,ti)=>`<button title="${ti||''}" style="width:34px;height:34px;min-height:34px;border-radius:50%;padding:0;margin:0 8px 6px 0;background:${bg};border:${on?'3px solid #ffd23f':'2px solid #555'}" onclick="${js};render()"></button>`;
 const tcs=VKTC.map(([k,c])=>dot((VK.tc||'w')===k,c,`VK.tc='${k}'`)).join('');
 h=h.replace('<b style="font-size:15px;display:block;margin-top:6px">Эффект</b>',`<b style="font-size:15px;display:block;margin-top:6px">Цвет текста</b><div style="margin-top:6px">${tcs}</div><b style="font-size:15px;display:block;margin-top:6px">Эффект</b>`);
 if(VK.bg==='color'){const bcs=VKBGC.map(([k,a,d,n])=>dot((VK.bgc||'auto')===k,k==='auto'?'linear-gradient(135deg,#ff6b6b,#7a5cff)':`linear-gradient(135deg,${a},${d})`,`VK.bgc='${k}'`,n||'')).join('');h=h.replace('<div class="mut" style="font-size:13px">«Атмосфера»',`<div style="margin:6px 0 4px">${bcs}</div><div class="mut" style="font-size:13px">«Атмосфера»`)}
 if(!vkSts().some(x=>x===0||x===1||x===3)){const f0=h.indexOf('<b style="font-size:15px">Шрифт</b>'),f1=h.indexOf('<b style="font-size:15px;display:block;margin-top:6px">Эффект</b>');if(f0>=0&&f1>f0)h=h.slice(0,f0)+h.slice(f1).replace('display:block;margin-top:6px">Эффект','display:block;margin-top:0">Эффект')}
 // вынуть плашку хука и цвета чата
 let extra='';const m1=h.match(/<div class="mut" style="font-size:13px;margin:4px 0">Плашка хука:<\/div><div>[\s\S]*?<\/div>/);if(m1){extra+=m1[0].replace('font-size:13px;margin:4px 0">Плашка хука:','font-size:15px;font-weight:700;color:inherit;margin:8px 0 6px">Плашка хука');h=h.replace(m1[0],'')}
 const m2=h.match(/<div class="mut" style="font-size:13px;margin:4px 0">(?:«Переписка»\/«Голосовое» — фон вокруг чата:|Фон вокруг чата:)<\/div><div>[\s\S]*?<\/div><div class="mut" style="font-size:13px;margin:4px 0">Цвет хука:<\/div><div>[\s\S]*?<\/div>/);if(m2){extra+=m2[0];h=h.replace(m2[0],'')}
 // вынуть «Оформление»
 let det='';const d0=h.indexOf('<details '),d1=d0>=0?h.indexOf('</details>',d0):-1;if(d0>=0&&d1>0){det=h.slice(d0,d1+10);h=h.slice(0,d0)+h.slice(d1+10)}
 if(det)det=det.replace('</details>',extra+'</details>');else if(extra)det=`<details ${VK.dsg?'open':''} ontoggle="VK.dsg=this.open?1:0"><summary style="cursor:pointer;font-weight:700;font-size:15px;padding:6px 0">🎨 Оформление</summary>${extra}</details>`;
 const pi=h.indexOf('<div class="c" style="text-align:center"><b>Предпросмотр</b>');if(det){if(pi>=0)h=h.slice(0,pi)+`<div class="c">${det}</div>`+h.slice(pi);else h=h.replace('<div class="c"><button class="btn"',`<div class="c">${det}</div><div class="c"><button class="btn"`)}
}catch(e){}return h}}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
s=s.replace("const VKVER='351';","const VKVER='352';",1)
open(dst,'w').write(s)
