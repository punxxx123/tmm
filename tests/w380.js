// v380: эдиты делает и сам артист. node w380.js tmm.html
const {boot,newUser}=require('./harness');const file=process.argv[2];let bugs=0;const T=(m,c,d)=>{if(c)console.log('OK  '+m);else{bugs++;console.log('BUG '+m+' — '+String(d).slice(-300))}};
const h=boot(file);newUser(h,'А');
T('название: «Эдиты: нарезки под твой трек»',h.R('VFT.edits')==='Эдиты: нарезки под твой трек','');
const vh=h.R('VFH.edits');T('задача: делаешь сам в студии, часть стратегии, текст на дропе по желанию',/Сделать в ТММ/.test(vh)&&/часть твоей стратегии/.test(vh)&&/по желанию/.test(vh)&&!/фан-сообществ —/.test(vh),vh);
const m=JSON.parse(h.R(`JSON.stringify((()=>{const p=P();p.tasks.push({id:'e1',vf:'edits',title:'Эдиты: звук для чужих роликов',hint:EO380+'\\nПод жанр: ниша — машины',date:add(today(),3),type:'video'},{id:'e2',vf:'edits',title:'Эдиты: нарезки фанатов под твой трек',hint:'x',date:add(today(),4),type:'video'},{id:'e3',vf:'edits',title:'Эдиты: звук для чужих роликов',hint:EO380,date:add(today(),4),type:'video',done:true});delete S.m380;render();const g=id=>p.tasks.find(t=>t.id===id);return {a:g('e1').title,ah:g('e1').hint,b:g('e2').title,c:g('e3').title}})())`));
T('стоящие задачи: новое название и текст, «Под жанр» сохранён',m.a==='Эдиты: нарезки под твой трек'&&/Сделать в ТММ/.test(m.ah)&&/\nПод жанр: /.test(m.ah)&&m.b==='Эдиты: нарезки под твой трек',JSON.stringify(m));
T('выполненная не тронута',m.c==='Эдиты: звук для чужих роликов','');
h.R(`P().genre='Поп';P().pos={arch:['creator'],face:1,opn:1}`);const st=JSON.parse(h.R('JSON.stringify(stratData(P()))'));const i=st.findIndex(x=>x[0]==='Ролики в «Студии видео»'),j=st.findIndex(x=>x[0]==='Что снимать');
T('в стратегии — «Ролики в «Студии видео»» сразу после «Что снимать»',i>=0&&(j<0||i===j+1)&&st[i][1].some(x=>/^Эдиты/.test(x))&&st[i][1].some(x=>/^Лирик-видео/.test(x)),JSON.stringify(st.map(x=>x[0])));
T('в тексте стратегии тоже есть',/Ролики в «Студии видео»/.test(h.R('stratText(P())')),'');
const h2=boot(file);newUser(h2,'Б');h2.R(`P().genre='Рэп';P().role='voc';P().pos={arch:['buddy'],face:1,opn:1};flow={name:'Свет',date:add(today(),45),type:'Сингл',rh:'x',lv:'p',pitch:true,ht:true,vp:['TikTok','Instagram','ВК'],rd:{trk:1}};mkRel()`);
const ed=JSON.parse(h2.R(`JSON.stringify(P().tasks.filter(t=>t.vf==='edits').map(t=>t.title))`));T('в новом плане эдиты с новым названием',ed.length&&ed.every(t=>t==='Эдиты: нарезки под твой трек'),ed);
console.log(bugs?'BUGS '+bugs:'ALL OK');process.exit(bugs?1:0);
