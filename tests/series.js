const {boot,newUser,mkRel}=require('./harness');
let bad=0,runs=0,ex=[];
for(const [a,b] of [[40,49],[30,37],[40,40],[45,52],[60,66],[40,70]])for(const vp of [['ВК','TikTok','Telegram'],['ВК'],['TikTok','Instagram']]){const h=boot(process.argv[2]||'tmm.html');newUser(h,'S');h.R('render()');mkRel(h,'A',a,vp);mkRel(h,'B',b,vp);
 for(const i of [0,1]){runs++;const ts=JSON.parse(h.R(`JSON.stringify(P().tasks.filter(t=>t.rid===P().releases[${i}].id).map(t=>[t.date,t.title]))`));
  const g=re=>ts.filter(t=>re.test(t[1])).sort((x,y)=>x[1]<y[1]?-1:1).map(t=>t[0]);const ht=g(/^Тест хука \d/),sn=g(/^Сниппет \d/),pick=(ts.find(t=>/^Выбери кусок/.test(t[1]))||[])[0];
  const okOrd=arr=>arr.every((d,k)=>!k||arr[k-1]<=d);let m=[];if(!okOrd(ht))m.push('хук '+ht);if(!okOrd(sn))m.push('сниппет '+sn);if(pick&&ht.length&&pick>ht[0])m.push('кусок '+pick+' после теста '+ht[0]);
  if(m.length){bad++;ex.push(a+'/'+b+' '+vp+' рел'+i+': '+m.join('; '))}}}
console.log('проверено',runs,'нарушений',bad);console.log(ex.slice(0,12).join('\n'));
