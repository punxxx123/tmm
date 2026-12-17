/*TMM-W394 — статистика: ввод просмотров отдельным листом, а не формами в ленте; «Вышло за 30 дней» — топ-5.*/
function msL394(p){return stPend(p).slice(0,8)}
function msSheet394(){const p=P(),L=msL394(p);if(!L.length){mod='';render();return}
 mod=`<div class="mod" onclick="if(event.target===this){mod='';render()}"><div id="ms394"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><h2 style="margin:0">Внеси просмотры</h2><button class="ghost" aria-label="Закрыть" onclick="mod='';render()" style="flex:0 0 40px;width:40px;height:40px;padding:0;margin:0;border-radius:50%">✕</button></div><p class="mut" style="font-size:14px;margin:6px 0 10px">Цифра на 3-й день после публикации. Лайки и комментарии — по желанию.</p>${L.map(t=>msItem(t,0)).join('')}</div></div>`;render()}
{const _ss394=stSave;stSave=function(id){const r=_ss394.apply(this,arguments);try{if(typeof mod==='string'&&mod.indexOf('id="ms394"')>=0)setTimeout(msSheet394,0)}catch(e){}return r}}
{const _sk394=stSkip;stSkip=function(id){const r=_sk394.apply(this,arguments);try{if(typeof mod==='string'&&mod.indexOf('id="ms394"')>=0)setTimeout(msSheet394,0)}catch(e){}return r}}
{const _mc394=msCard;msCard=function(p){let h=_mc394.apply(this,arguments);try{const n=stPend(p).length;if(!n)return h;const k=vkCard(h,'<b>Внеси просмотры</b>');const c=`<div class="c" id="mc394" style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div><b>Внеси просмотры</b><div class="mut" style="font-size:14px;margin-top:2px">${n} ${n%10===1&&n%100!==11?'публикация ждёт':n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?'публикации ждут':'публикаций ждут'} цифр</div></div><button class="btn" style="width:auto;margin:0;padding:10px 18px;flex:none" onclick="msSheet394()">Внести</button></div>`;h=k?h.slice(0,k[0])+c+h.slice(k[1]):c+h}catch(e){}return h}}
{const _sv394=statsV;statsV=function(p){let h=_sv394.apply(this,arguments);try{
 // формы внутри «Последних публикаций» — вместо них одна кнопка
 stPend(p).forEach(t=>{const f=msItem(t,0);if(h.indexOf(f)>=0)h=h.split(f).join('')});
 h=h.replace('нет цифр — внеси прямо здесь.','нет цифр — их можно внести кнопкой «Внести» выше.');
 // «Вышло за 30 дней» — первые 5, остальное по кнопке
 const k=vkCard(h,'<b>Вышло за 30 дней</b>');if(k){let c=h.slice(k[0],k[1]);const rows=c.match(/<div class="sr">[\s\S]*?<\/b><\/div>/g)||[];if(rows.length>5){const rest=rows.slice(5);rest.forEach(r=>{c=c.replace(r,'')});c=c.replace(/<\/div>$/,`<details style="margin-top:6px"><summary class="mut" style="cursor:pointer;font-size:14px">Ещё ${rest.length}</summary>${rest.join('')}</details></div>`);h=h.slice(0,k[0])+c+h.slice(k[1])}}
}catch(e){}return h}}
// v386-исправление: ступень «Старт с нуля» — без даты и пресейва в подписи сниппета (правило v312); строка подписи берётся из самой подсказки
{const _sh394=sh386;sh386=function(p,x,r){const L=_sh394.apply(this,arguments);try{if(L&&x&&!/пресейв в шапке/.test(String(x.hint||''))){return L.map(([i,t])=>/пресейв в шапке/.test(t)?[i,(()=>{const c=hl386(x,'Подпись');return c?'Подпись: '+cut388(c,150):'Подпись: строчка из трека.'})()]:[i,t])}}catch(e){}return L}}
