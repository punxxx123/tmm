// Тесты системы наград ТММ. Запуск: node unit_rewards.js tmm.html — все строки должны начинаться с OK.
const fs=require('fs'),vm=require('vm');const FILE=process.argv[2]||'tmm.html';
function boot(){const code=fs.readFileSync(FILE,'utf8').split('<script>')[1].split('</script>')[0];let OFF=0;const RD=Date;class FD extends RD{constructor(...a){if(a.length)super(...a);else super(RD.now()+OFF)}static now(){return RD.now()+OFF}}
const els={};const mk=()=>({value:'',checked:false,style:{setProperty(){}},innerHTML:'',textContent:'',classList:{add(){},remove(){}},addEventListener(){},appendChild(){},remove(){},querySelector(){return null}});
const ctx={Date:FD,document:{querySelector:q=>els[q]||(els[q]=mk()),querySelectorAll:q=>q==='.ml'?[{value:'https://a.com/'+Math.random()}]:[],getElementById:id=>els['#'+id]||(els['#'+id]=mk()),createElement:()=>mk(),addEventListener(){},body:mk()},localStorage:{getItem:()=>null,setItem(){}},navigator:{},setInterval(){},setTimeout:f=>{try{f()}catch(e){}},clearTimeout(){},console,Math,JSON};ctx.window=ctx;ctx.window.scrollTo=()=>{};vm.createContext(ctx);vm.runInContext(code,ctx);const R=s=>vm.runInContext(s,ctx);const al=[];ctx.__al=m=>al.push(m);R("window.alert=m=>__al(m);syncF=()=>{}");
R(`AU.cur='u@t.ru';AU.acc['u@t.ru']={pv:['email']};S={p:[{id:'a',name:'U',genre:'Поп',xp:0,vn:0,tasks:[],releases:[],stats:[],src:'Яндекс Музыка',pnag:1,lvAt:today(),fzDay:today(),achI:1}],cur:'a',goal:2};ob=0`);return{R,al,set:d=>OFF=d*864e5,els}}
const out=[];const T=(n,ok,info)=>out.push((ok?'OK  ':'BUG ')+n+(info?' — '+info:''));
// A: level-up via non-task xp sources
for(const [name,act] of [['замер слушателей',`document.querySelector('#sv').value='5';addSt()`],['цель дня',null],['соцсеть',`smCk('t1','TikTok');smCk('t2','TikTok');smCk('t3','TikTok');smCk('t4','TikTok');smCk('t5','TikTok')`]]){
 const {R}=boot();if(!act)continue;R(`P().lvR=1;P().xp=CUM[2]-5`);const vn0=R('P().vn'),fz0=R('fzN(P())');R(act);const L=R('lvl(P())');T('уровень через «'+name+'» даёт награду',!(L>=2&&R('P().vn')-vn0<lvRewOf(R,2)),'ур.'+L+', винилы +'+(R('P().vn')-vn0)+' (за уровень положено +'+lvRewOf(R,2)+'), заморозки '+fz0+'→'+R('fzN(P())'))}
function lvRewOf(R,l){return R('lvRew('+l+')')}
// goal-of-day xp crossing a level inside cel
{const {R}=boot();R(`P().tasks.push({id:'g1',title:'a',date:today(),type:'prep',done:false},{id:'g2',title:'b',date:today(),type:'prep',done:false});doneT('g1')`);const need=R('CUM[R2=lvl(P())+1]-P().xp');R(`P().xp+=${0}`);R(`P().xp=CUM[lvl(P())+1]-45`);const L0=R('lvl(P())'),vn0=R('P().vn');R(`doneT('g2')`);const L1=R('lvl(P())');T('уровень, взятый бонусом «цель дня» (+20), даёт награду',!(L1>L0&&R('P().vn')-vn0<5+5+lvRewOf(R,L1)),'ур.'+L0+'→'+L1+', винилы +'+(R('P().vn')-vn0))}
// B: addSt farm
{const {R}=boot();const x0=R('P().xp');for(let i=0;i<20;i++)R(`document.querySelector('#sv').value='${100+i}';addSt()`);T('повторный замер за день не даёт опыт бесконечно',R('P().xp')-x0<=10,'20 замеров за день: +'+(R('P().xp')-x0)+' опыта')}
{const {R}=boot();const x0=R('P().xp');['Яндекс Музыка','Spotify','VK Музыка','Apple Music','Другое'].forEach(s=>R(`P().src='${s}';document.querySelector('#sv').value='5';addSt()`));T('замеры по 5 площадкам за день',true,'+'+(R('P().xp')-x0)+' опыта (по 10 за каждую площадку)')}
// C: custom task with xp 500, unlimited
{const {R}=boot();for(let i=0;i<30;i++){R(`te={id:'',rid:null,title:'Своя ${i}',date:today(),type:'prep',pl:[],ph:'warm',hint:'',done:false,link:'',m:null,isNew:true};saveTE=saveTE;`);R(`(()=>{const p=P();p.tasks.push({id:'c${i}',cu:1,title:'Своя ${i}',date:today(),type:'prep',xp:500,done:false})})()`);R(`doneT('c${i}')`)}T('свои задачи с опытом 500 нельзя фармить',R('lvl(P())')<10,'30 своих задач за день → уровень '+R('lvl(P())')+', винилов '+R('P().vn'))}
// D: streak reward repeat after break
{const b=boot(),{R}=b;let got=0;for(let d=0;d<40;d++){b.set(d);R('render()');if(d%4!==3){R(`P().tasks.push({id:'s${d}',title:'x',date:today(),type:'prep',done:false});`);const v0=R('P().vn');R(`doneT('s${d}')`);}}const a=b.al.filter(x=>/Серия 3 дн/.test(x)).length;T('награда «серия 3 дня» не чаще раза в 30 дней',a<=2,'за 40 дней с пропуском каждый 4-й день — награда за серию 3 дня выдана '+a+' раз (с заморозкой серия держится)')}
// E: freeze & day off & purchase guards
{const {R}=boot();R('P().vn=1000;P().xp=CUM[20]');for(let i=0;i<10;i++)R('buyFz2()');T('заморозки не больше максимума',R('fzN(P())')<=R('fzMax(P())'),R('fzN(P())')+'/'+R('fzMax(P())'));const v=R('P().vn');R('buyOff()');R('buyOff()');T('выходной раз в 7 дней',v-R('P().vn')===40,'списано '+(v-R('P().vn')))}
{const {R}=boot();R('P().vn=10000;P().xp=CUM[80]');for(let i=0;i<6;i++)R(`buyGear(${i})`);const g=R('JSON.stringify([P().gear,eqs(P()),P().vn])');T('вся экипировка покупается на 80 ур., слоты не конфликтуют',JSON.parse(g)[0].length===6,g);R('buyGear(1)');T('надеть кепку снимает корону (один слот)',!R('eqs(P())').includes('👑'),R('JSON.stringify(eqs(P()))'));R('buyGear(1)');T('снять кепку',!R('eqs(P())').includes('🧢'),R('JSON.stringify(eqs(P()))'))}
{const {R}=boot();R('P().vn=10000;P().xp=0');R('buyGear(5)');T('нельзя купить вещь ниже уровня',!(R('P().gear')||[]).length,'')}
{const {R}=boot();R('P().vn=10');R('buyGear(0)');T('нельзя уйти в минус',R('P().vn')===10,'винилы '+R('P().vn'))}
// F: level cap, display
{const {R}=boot();R('P().xp=CUM[80]+999999');T('уровень не выше 80',R('lvl(P())')===80,'lvl '+R('lvl(P())')+', '+R('lvTxt(P())')+', титул '+R('titleOf(80)')+', зона '+R('zoneOf(80)[0]'))}
// G: achievements reward once, quiet init
{const {R}=boot();R(`for(let i=0;i<12;i++)P().tasks.push({id:'q'+i,title:'x',date:today(),type:'prep',done:false})`);for(let i=0;i<12;i++)R(`doneT('q${i}')`);const a=R('JSON.stringify(P().ach)');T('достижения выдаются один раз',new Set(JSON.parse(a)).size===JSON.parse(a).length,a)}
// H: delete done task / uncheck
{const {R}=boot();R(`P().tasks.push({id:'z',title:'x',date:today(),type:'prep',done:false})`);R(`doneT('z')`);const x=R('P().xp');R(`doneT('z')`);T('повторное выполнение уже сделанной задачи не даёт опыт',R('P().xp')===x,'опыт '+x+'→'+R('P().xp'))}

// NEW v133
{const {R}=boot();for(let i=0;i<6;i++){R(`P().tasks.push({id:'k${i}',cu:1,title:'Своя ${i}',date:today(),type:'prep',xp:500,done:false})`);R(`doneT('k${i}')`)}T('свои задачи: максимум 100 опыта и награда только за 3 в день',R('P().xp')<=3*110+20,'6 своих задач с xp=500 → опыт '+R('P().xp')+', винилы '+R('P().vn'))}
{const b=boot(),{R}=b;R('P().vn=1000');const i=R("GEAR.findIndex(g=>g[0]==='🎅')");R(`buyGear(${i})`);const own=R("(P().gear||[]).includes('🎅')"),ins=R("gSeas(GEAR["+i+"])");T('сезонная вещь вне сезона не продаётся',own===ins,'в сезоне: '+ins+', куплено: '+own);const j=R("GEAR.findIndex(g=>g[0]==='🎃')");R(`buyGear(${j})`);T('тыква (сезон 1 окт – 7 ноя) продаётся сейчас',R("(P().gear||[]).includes('🎃')")===R(`gSeas(GEAR[${j}])`),'')}
{const {R}=boot();R('P().xp=CUM[80];P().lvR=80;P().stR=0');const v=R('P().vn');R('P().xp+=STARXP*2+10;lvGain(P())');T('звёзды после 80 уровня: +100 💿 за каждую',R('stars(P())')===2&&R('P().vn')-v>=200,'звёзд '+R('stars(P())')+', винилы +'+(R('P().vn')-v)+', '+R('lvTxt(P())')+', титул '+R('lvName(P())'))}
{const {R}=boot();R('P().vn=25*60');const seen=new Set();for(let i=0;i<24;i++){R('openBox()');seen.add(R('P().boxS[P().boxS.length-1]'))}T('ящик идей: 24 открытия без повторов',seen.size===24,'уникальных '+seen.size)}
{const {R}=boot();R('P().vn=100000;P().xp=CUM[80]');R('for(let i=0;i<GEAR.length;i++)buyGear(i)');const n=R('(P().gear||[]).length'),sl=R('JSON.stringify(eqs(P()).map(gSlot))');T('на 80 ур. покупаются все несезонные вещи, по одной в слоте',n>=20&&new Set(JSON.parse(sl)).size===JSON.parse(sl).length,'куплено '+n+'/'+R('GEAR.length')+', надето по слотам '+sl)}
{const {R}=boot();T('сумма цен всех вещей',true,R('GEAR.reduce((a,g)=>a+g[2],0)')+' 💿')}
console.log(out.join('\n'));

if(out.some(x=>x.startsWith('BUG')))process.exitCode=1;
