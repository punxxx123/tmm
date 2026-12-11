// Общий модуль для автотестов ТММ: запускает скрипт приложения в Node с управляемыми часами.
// boot(file) -> {R, setDay(n), al, ctx}. R(code) выполняет код внутри приложения.
const fs=require('fs'),vm=require('vm');
function boot(file,opt={}){
 const html=fs.readFileSync(file,'utf8');const code=html.split('<script>')[1].split('</script>')[0];
 let OFF=opt.offsetMs||0;const RD=Date;class FD extends RD{constructor(...a){if(a.length)super(...a);else super(RD.now()+OFF)}static now(){return RD.now()+OFF}}
 const els={};let ml=[];const store={};let quota=opt.quota||Infinity,saveErr=0;
 const mk=()=>({value:'',checked:false,style:{setProperty(){}},innerHTML:'',textContent:'',className:'',files:[],classList:{add(){},remove(){},toggle(){}},addEventListener(){},appendChild(){},remove(){},querySelector(){return null},querySelectorAll(){return[]},setAttribute(){},closest(){return null}});
 const ls={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{const tot=Object.entries(store).reduce((a,[kk,vv])=>a+(kk===k?0:vv.length),0)+String(v).length;if(tot>quota){saveErr++;const e=new Error('QuotaExceededError');e.name='QuotaExceededError';throw e}store[k]=String(v)},removeItem:k=>{delete store[k]}};
 const ctx={Date:FD,document:{querySelector:q=>els[q]||(els[q]=mk()),querySelectorAll:q=>q==='.ml'?ml.map(v=>({value:v})):[],getElementById:id=>els['#'+id]||(els['#'+id]=mk()),createElement:()=>mk(),addEventListener(){},body:mk()},localStorage:ls,navigator:{vibrate(){}},setInterval(){},setTimeout:f=>{try{f()}catch(e){}return 0},clearTimeout(){},console:{log(){},warn(){},error(){}},Math,JSON,confirm:()=>true};
 ctx.window=ctx;ctx.window.scrollTo=()=>{};vm.createContext(ctx);vm.runInContext(code,ctx);
 const R=s=>vm.runInContext(s,ctx);const al=[];ctx.__al=m=>al.push(String(m));R('window.alert=m=>__al(m)');
 try{R('syncF=()=>{}')}catch(e){}try{R('askNotif=()=>{}')}catch(e){}
 return{R,al,ctx,els,store,setDay:d=>{OFF=(opt.offsetMs||0)+d*864e5},setLinks:a=>{ml=a},saveErrors:()=>saveErr};
}
function newUser(h,name){h.R(`AU.cur='t@t.ru';AU.acc['t@t.ru']={pv:['email']};S={p:[{id:'a',name:${JSON.stringify(name||'Тест')},genre:'Поп',xp:0,vn:20,tasks:[],releases:[],stats:[],src:'Яндекс Музыка',pnag:1,tour:1}],cur:'a',goal:2};ob=0;`)}
function doToday(h,rate,rnd){const ids=JSON.parse(h.R(`JSON.stringify(P().tasks.filter(x=>!x.done&&x.date<=today()).map(x=>[x.id,(x.pl||[]).length||1]))`));for(const [id,n] of ids){if(rnd&&rnd()>rate)continue;h.setLinks(Array.from({length:Math.min(2,n)},(_,i)=>'https://ex.com/'+id+'/'+i));h.els['#mn']={value:'сделал задачу'};try{h.R(`doneT('${id}')`)}catch(e){}}}
function mkRel(h,name,lead,vp){h.R(`flow={name:${JSON.stringify(name)},date:add(today(),${lead}),type:'Сингл',rh:'w',lv:'p',pitch:true,ht:true,vp:${JSON.stringify(vp||['TikTok','ВК'])},rd:{}};mkRel();relV=null;tab='home'`)}
function rng(seed){let s=seed||1;return()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648}}
module.exports={boot,newUser,doToday,mkRel,rng};
