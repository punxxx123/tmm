// v324: устойчивое кодирование AAC — ADTS снимается, повтор форматов, отчёт «AAC: …». Подставной AudioEncoder. node w324.js tmm.html fixture.json adts.aac out.mp4
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [file,fx,adts,out]=process.argv.slice(2);let bugs=0;const ok=(c,m,d)=>{if(c)console.log('OK   '+m);else{bugs++;console.log('BUG  '+m+(d?' → '+d:''))}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await ctx.addInitScript(A=>{const u=Uint8Array.from(atob(A),c=>c.charCodeAt(0));const fr=[];let i=0;while(i<u.length){const ln=((u[i+3]&3)<<11)|(u[i+4]<<3)|(u[i+5]>>5);fr.push(u.slice(i,i+ln));i+=ln}
  window.AudioEncoder=class{static async isConfigSupported(c){return {supported:true,config:c}}constructor(o){this.o=o;this.n=0}configure(c){this.c=c}encode(d){if(d.format==='f32-planar'){d.close&&d.close();return}this.acc=(this.acc||0)+d.numberOfFrames*48000/d.sampleRate;while(this.acc>=1024){this.acc-=1024;const k=this.n++;if(k<fr.length){const x=fr[k];this.o.output({byteLength:x.length,copyTo:t=>t.set(x),timestamp:Math.round(k*1024/48000*1e6),type:'key'},{})}}}async flush(){}close(){}};
 },fs.readFileSync(adts).toString('base64'));
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.dismiss());await pg.goto('file://'+path.resolve(file)+'?dev=1');await pg.waitForTimeout(300);
 await pg.evaluate(f=>{const d=JSON.parse(f);AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S=d.S;ob=0;mod='';go('more');pgGo('vm0')},fs.readFileSync(fx,'utf8'));
 await pg.waitForFunction(()=>VM0.wcok===true,null,{timeout:10000});await pg.click('text=Собрать 15 сек');await pg.waitForFunction(()=>!VM0.busy&&(VM0.res||VM0.err),null,{timeout:120000});
 const r=await pg.evaluate(()=>({r:VM0.res,e:VM0.err,i:VM0.ainfo}));console.log('INFO',JSON.stringify(r));
 ok(r.r&&/f32-planar: 0 кусков/.test(r.i)&&/f32: \d{3} кусков/.test(r.i),'f32-planar молчит → повтор с f32',r.i);ok(/ADTS снят/.test(r.i),'ADTS-заголовок снят',r.i);
 ok(r.r&&/есть \(15\.\d с, без провалов\)/.test(r.r.aud),'звук читается браузером, без провалов',r.r&&r.r.aud);ok(/AAC: /.test(await pg.evaluate(()=>vmRep())),'в отчёте строка AAC');
 fs.writeFileSync(out,Buffer.from(await pg.evaluate(async()=>{const a=new Uint8Array(await VM0.blob.arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode.apply(null,a.subarray(i,i+32768));return btoa(s)}),'base64'));
 ok(!errs.length,'без ошибок JS',errs.join(';'));await b.close();console.log(bugs?'Итого ошибок: '+bugs:'Все проверки пройдены');process.exitCode=bugs?1:0})();
