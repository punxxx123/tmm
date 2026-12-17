// Сравнение экранов новой и прошлой версии на одном и том же профиле.
// Запуск: node pw_visual.js tmm.html prev.html fixtures/profile_v132.json shots
// Экраны телефона 390×844 и компьютера 1366×768 (pc_*). Для каждого экрана: доля изменившихся пикселей. CHANGED (>2%) — открой shots/<экран>_cmp.png (слева было, справа стало) и оцени глазами: задуманное изменение или поломка.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),cp=require('child_process');
const [cur,prev,fx,dir]=process.argv.slice(2);fs.mkdirSync(dir,{recursive:true});const F=fs.readFileSync(fx,'utf8');
const SCR=[['home',"tab='home';sub=null"],['tasks',"tab='tasks';sub=null"],['rel',"tab='rel';sub=null"],['stat',"tab='stat';sub=null"],['profile',"tab='more';sub=null"],['soc',"tab='more';sub='soc';smSel='ВК'"],['grid',"tab='rel';sub=null;relV=null;rv='grid'"],['strategy',"tab='more';sub='pos'"],['formats',"tab='more';sub='fmt'"]];
const DSCR=[['pc_home',"tab='home';sub=null;relV=null"],['pc_tasks',"tab='tasks';sub=null"],['pc_release',"tab='rel';sub=null;relV=P().releases[P().releases.length-1].id"],['pc_task',"tab='home';relV=null;render();taskOpen(P().tasks.find(x=>!x.done).id)"]];
async function shoot(file,tag){const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.dismiss());
 await pg.clock.setFixedTime(new Date('2026-12-01T12:00:00+03:00'));await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(300);
 await pg.evaluate(f=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=d.S;ob=0;mod='';tipOff=true;try{S.hn={rel:1,grid:1,tasks:1,prof:1,stat:1}}catch(e){}render()},F);
 for(const [n,c] of SCR){try{await pg.evaluate(c=>{mod='';eval(c);render();window.scrollTo(0,0)},c);await pg.addStyleTag({content:'*{animation:none!important;transition:none!important}.phy{opacity:1!important}'});await pg.waitForTimeout(150);await pg.screenshot({path:path.join(dir,n+'_'+tag+'.png'),fullPage:true})}catch(e){errs.push(n+': '+e.message)}}
 await pg.setViewportSize({width:1366,height:768});
 for(const [n,c] of DSCR){try{await pg.evaluate(c=>{mod='';eval(c);render();window.scrollTo(0,0)},c);await pg.addStyleTag({content:'*{animation:none!important;transition:none!important}.phy{opacity:1!important}'});await pg.waitForTimeout(200);await pg.screenshot({path:path.join(dir,n+'_'+tag+'.png'),fullPage:n!=='pc_task'})}catch(e){errs.push(n+': '+e.message)}}
 await b.close();return errs}
(async()=>{const e1=await shoot(cur,'new'),e2=await shoot(prev,'old');
 const py=`import sys,os
from PIL import Image,ImageChops
d=sys.argv[1]
for n in sys.argv[2:]:
  a=os.path.join(d,n+'_old.png');b=os.path.join(d,n+'_new.png')
  if not(os.path.exists(a) and os.path.exists(b)):print(n,'нет снимка');continue
  A=Image.open(a).convert('RGB');B=Image.open(b).convert('RGB');w=max(A.width,B.width);h=max(A.height,B.height)
  A2=Image.new('RGB',(w,h));A2.paste(A);B2=Image.new('RGB',(w,h));B2.paste(B)
  df=ImageChops.difference(A2,B2).convert('L').point(lambda v:255 if v>24 else 0)
  pct=sum(df.histogram()[255:])/(w*h)*100
  if pct>2:
    c=Image.new('RGB',(w*2+10,h),'white');c.paste(A2,(0,0));c.paste(B2,(w+10,0));c.save(os.path.join(d,n+'_cmp.png'))
  print(n,round(pct,1),'CHANGED' if pct>2 else 'same', 'высота %d→%d'%(A.height,B.height))`;
 fs.writeFileSync(path.join(dir,'_diff.py'),py);
 const r=cp.execFileSync('python3',[path.join(dir,'_diff.py'),dir,...SCR.map(x=>x[0]),...DSCR.map(x=>x[0])]).toString();
 console.log(r.trim());if(e1.length)console.log('BUG ошибки на новой версии: '+e1.join('; '));if(e2.length)console.log('(ошибки на прошлой версии: '+e2.join('; ')+')');
 if(e1.length)process.exitCode=1})();
