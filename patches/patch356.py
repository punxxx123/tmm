import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)
rep("const VKVER='355';","const VKVER='356';")
# эффекты «Плёнка»/«VHS» работают во всех шаблонах, не только «Камкордер»
rep("const F={2:vkNotes2,4:vkChatTT,5:vkPlayerTT,6:vkNotifTT,7:vkVoiceTT,8:vkSearchTT,9:vkPola,10:vkDiary}[o.st];if(F){F(g,t,D,o);if(VK&&VK.efx==='cam')vkFinish(g,t,D);return}",
    "const F={2:vkNotes2,4:vkChatTT,5:vkPlayerTT,6:vkNotifTT,7:vkVoiceTT,8:vkSearchTT,9:vkPola,10:vkDiary}[o.st];if(F){F(g,t,D,o);if(VK&&VK.efx&&VK.efx!=='no')vkFinish(g,t,D);return}")
# «Поиск»: выбор плашки уважается (тёмная — только по умолчанию)
rep("const hc=VK.hc;if(!hc||hc==='w'||hc==='n')VK.hc='k';","const hc=VK.hc;if(!hc)VK.hc='k';")
# свой цвет (#rrggbb) везде
rep("function vkHC(){const k=(VK&&VK.hc)||'w';if(k==='n')return {bg:'',tx:'#fff'};let c=(VKHCS.find(x=>x[0]===k)||VKHCS[0])[1];",
    "function vkHC(){const k=(VK&&VK.hc)||'w';if(k==='n')return {bg:'',tx:'#fff'};let c=/^#[0-9a-f]{6}$/i.test(k)?k:(VKHCS.find(x=>x[0]===k)||VKHCS[0])[1];")
rep("function vkTTBg(){const k=(VK&&VK.cbg)||'k';","function vkTTBg(){const k=(VK&&VK.cbg)||'k';if(/^#[0-9a-f]{6}$/i.test(k))return k;")
rep("function vkTTFc(){const b=(VK&&VK.cbg)||'k',k=(VK&&VK.cfc)||(b==='w'?'k':'w');","function vkTTFc(){const b=(VK&&VK.cbg)||'k',k=(VK&&VK.cfc)||(b==='w'||(/^#/.test(b)&&vkLum(b)>0.6)?'k':'w');if(/^#[0-9a-f]{6}$/i.test(k))return k;")
rep("function vkTCol(fs){const tc=VK&&VK.tc;if(!tc||tc==='w')return fs;","function vkTCol(fs){const tc=VK&&VK.tc;if(!tc||tc==='w')return fs;if(/^#[0-9a-f]{6}$/i.test(tc)){const f0=String(fs).toLowerCase();return (f0==='#ffffff'||f0==='#fff'||f0==='white')?tc:fs}")
rep("function vkColPal(){const k=VK&&VK.bgc;","function vkColPal(){const k=VK&&VK.bgc;if(/^#[0-9a-f]{6}$/i.test(k||''))return vkHexPal(k);")
rep("if(bg==='color'&&r&&!r.im&&!r.ims&&!r.vfr){const c=VKBGC.find(x=>x[0]===VK.bgc&&x[1]);","if(bg==='color'&&r&&!r.im&&!r.ims&&!r.vfr){if(/^#[0-9a-f]{6}$/i.test(VK.bgc||'')){r.pal=vkHexPal(VK.bgc);VK.pal=r.pal;return r}const c=VKBGC.find(x=>x[0]===VK.bgc&&x[1]);")
JS=r'''
/*TMM-W356*/
function vkHexPal(h){const n=parseInt(h.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255,d=x=>Math.round(x*0.18).toString(16).padStart(2,'0');return {acc:h,dark:'#'+d(r)+d(g)+d(b)}}
// кружок «свой цвет»: системная палитра; во время выбора обновляется только предпросмотр
function vkColPick(key,cur){const on=/^#[0-9a-f]{6}$/i.test(cur||''),v=on?cur:'#ff5fa2';return `<label title="свой цвет" style="position:relative;display:inline-block;vertical-align:top;width:34px;height:34px;border-radius:50%;margin:0 8px 6px 0;background:${on?cur:'conic-gradient(#ff4d4d,#ffd23f,#22c58b,#2f7bff,#a24cf2,#ff4d4d)'};border:${on?'3px solid #ffd23f':'2px solid #555'};box-sizing:border-box;cursor:pointer"><span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:16px;color:#fff;text-shadow:0 0 3px #000">${on?'':'+'}</span><input type="color" value="${v}" oninput="VK.${key}=this.value;try{vkPv()}catch(e){}" onchange="VK.${key}=this.value;render()" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;padding:0;cursor:pointer"></label>`}
{const _v356=vkV;vkV=function(){let h=_v356.apply(this,arguments);try{const S=vkSts();
 // «Эффект» есть во всех шаблонах (в «Заметках» и «Переписке» его не было)
 if(!/>Эффект<\/b>/.test(h)){const ef=VK.efx||'no',ch=(k,n)=>`<button class="chip" style="${ef===k?'background:#ffd23f;color:#111;':''}width:auto;padding:7px 12px;margin:0 6px 6px 0;" onclick="VK.efx='${k}';render()">${n}</button>`,blk=`<div style="margin-top:10px"><b style="font-size:15px;display:block;margin-top:0">Эффект</b><div style="margin-top:6px">${ch('no','Нет')}${ch('film','Плёнка')}${ch('vhs','VHS')}${ch('cam','Камкордер')}</div></div>`;
  if(/<details[^>]*>\s*<summary[\s\S]*?<\/summary>/.test(h))h=h.replace(/(<details[^>]*>\s*<summary[\s\S]*?<\/summary>)/,'$1'+blk);
  else{const pi=h.indexOf('<div class="c" style="text-align:center"><b>Предпросмотр</b>');if(pi>=0)h=h.slice(0,pi)+`<div class="c"><details ${VK.dsg?'open':''} ontoggle="VK.dsg=this.open?1:0"><summary style="cursor:pointer;font-weight:700;font-size:15px;padding:6px 0">🎨 Оформление</summary>${blk}</details></div>`+h.slice(pi)}}
 h=h.split('font-size:12px;color:#aaa"').join('font-size:12px;color:#aaa;vertical-align:top"');
 // имя в чате больше нигде не показывается
 h=h.replace(/<label style="margin-top:6px;display:block">Имя в чате<input[^>]*><\/label>/,'');
 // «от неё / от него» не подсвечены, когда входящего нет
 if(!VK.inc)h=h.replace(/(<button class="chip" style=")background:#ffd23f;color:#111;(width:auto;padding:6px 12px;margin:0 6px 6px 0;font-size:14px" onclick="VK\.incg='[fm]')/g,'$1$2');
 // плашка хука — только там, где хук на плашке
 const plate=S.some(x=>[0,1,3,5,6,8,9].includes(x));
 const pr=/<div class="mut" style="font-size:15px;font-weight:700;color:inherit;margin:8px 0 6px">Плашка хука<\/div><div>([\s\S]*?)<\/div>/;
 if(!plate)h=h.replace(pr,'');else h=h.replace(pr,(m,inner)=>m.replace(inner,inner.replace(/(border:)3px solid #ffd23f/,/^#/.test(VK.hc||'')?'$12px solid #555':'$13px solid #ffd23f')+vkColPick('hc',VK.hc)));
 // хук-заголовок в «Заметках»/«Дневнике» — всегда на экране
 if(S.every(x=>x===2||x===10))h=h.replace(/<div class="mut" style="font-size:13px">Хук на экране:[\s\S]*?<\/div>/,'<div class="mut" style="font-size:13px">Хук — заголовок записи, виден весь ролик.</div>');
 // свой цвет: текст, фон, чат
 const addPick=(re,key)=>{h=h.replace(re,(m,inner)=>m.replace(inner,(/^#/.test(VK[key]||'')?inner.replace(/3px solid #ffd23f/,'2px solid #555'):inner)+vkColPick(key,VK[key])))};
 addPick(/<b style="font-size:15px;display:block;margin-top:6px">Цвет текста<\/b><div style="margin-top:6px">([\s\S]*?)<\/div>/,'tc');
 addPick(/<div style="margin:6px 0 4px">((?:<button[^>]*onclick="VK\.bgc=[^>]*><\/button>)+)<\/div>/,'bgc');
 addPick(/(?:Фон вокруг чата:)<\/div><div>([\s\S]*?)<\/div>/,'cbg');
 addPick(/Цвет хука:<\/div><div>([\s\S]*?)<\/div>/,'cfc');
}catch(e){}return h}}
'''
rep("\n</script><!--QA309b-->",JS+"\n</script><!--QA309b-->")
open(dst,'w').write(s)
