/*TMM-W393 — список задач компактнее: площадки коротко («TikTok · ВК»), без «📍», «кросспостинга» и повтора формата; вместо двух строк начала подсказки — одна строка «что сделать».*/
{const _tc393=tCard;tCard=function(x,p){let h=_tc393.apply(this,arguments);try{const pl=(x.pl||[]).filter(Boolean),meta=pl.length||x.acc?`<div class="mut" style="font-size:13px">${esc(pl.join(' · '))}${x.acc?(pl.length?' · ':'')+'второй аккаунт':''}</div>`:'';
 h=h.replace(/<div class="mut" style="font-size:13px">(?:📍 )?[\s\S]*?<\/div>/,meta);
 h=h.replace(/<div class="mut" style="font-size:13px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">[\s\S]*?<\/div>/,()=>x.done?'':`<div style="font-size:14px;margin-top:4px;color:var(--ink);opacity:.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(hLine390(p||P(),x))}</div>`)}catch(e){}return h}}
// экран «Задачи»: меньше служебного над первой задачей
try{(function(){if(document.getElementById('st393'))return;const s=document.createElement('style');s.id='st393';s.textContent=`.chips .chip{padding:8px 14px!important;font-size:15px!important;min-height:36px}
.chips{margin-bottom:10px}
.cw>button.ghost{border:0;background:none;padding:6px;margin:2px 0 0;color:var(--mut);font-weight:600}
#tql>h2:first-child{font-size:20px!important;margin:6px 0 10px!important}
.cw .cal b{min-height:0}
.cw>button.ghost{min-height:0!important}
#tql>button.ghost:first-of-type{border:0;background:none;padding:6px 0;margin:0 0 8px;font-size:14px;color:var(--mut);text-align:left;width:auto}`;document.head.appendChild(s)})()}catch(e){}
// треки — одним выпадающим списком вместо ряда кнопок
{const _rc393=relChips;relChips=function(p){try{if(!p||p.releases.length<2)return _rc393.apply(this,arguments);const act=new Set(p.tasks.filter(x=>!x.done).map(x=>x.rid)),L=[...p.releases].sort((a,b)=>(act.has(b.id)?1:0)-(act.has(a.id)?1:0)||(a.date<b.date?1:-1));
 return `<select aria-label="Трек" onchange="trl=this.value;render()" style="width:auto;max-width:100%;margin:0 0 10px;padding:8px 40px 8px 16px;border-radius:99px;font-size:15px;font-weight:700"><option value="all"${trl==='all'?' selected':''}>Все треки</option>${L.map(r=>`<option value="${r.id}"${trl===r.id?' selected':''}>${esc(r.name)}${act.has(r.id)?'':' · всё сделано'}</option>`).join('')}</select>`}catch(e){return _rc393.apply(this,arguments)}}}
