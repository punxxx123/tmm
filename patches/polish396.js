/*TMM-W396 — полировка: полупрозрачная нижняя панель (телефон), отметка выполнения с анимацией, новая главная на компьютере (две колонки + обзор недели).*/
try{(function(){if(document.getElementById('st396'))return;const s=document.createElement('style');s.id='st396';s.textContent=`@media (max-width:1023px){.tabs{background:rgba(13,14,24,.78)!important;-webkit-backdrop-filter:saturate(160%) blur(18px);backdrop-filter:saturate(160%) blur(18px)}
.tabs button.on svg{filter:drop-shadow(0 0 6px rgba(245,200,66,.35))}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.tabs{background:#0d0e18!important}}
#dn396{position:fixed;left:50%;top:42%;width:88px;height:88px;margin:-44px 0 0 -44px;border-radius:50%;background:var(--y,#f5c842);display:flex;align-items:center;justify-content:center;z-index:30;pointer-events:none;animation:dn396 .75s ease-out forwards;box-shadow:0 10px 40px rgba(245,200,66,.35)}
#dn396 svg{width:44px;height:44px;stroke:#111;stroke-width:3.2;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40;stroke-dashoffset:40;animation:dc396 .35s .08s ease-out forwards}
@keyframes dn396{0%{transform:scale(.4);opacity:0}25%{transform:scale(1.05);opacity:1}70%{transform:scale(1);opacity:1}100%{transform:scale(.92);opacity:0}}
@keyframes dc396{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){#dn396{animation:none;opacity:0}}`;document.head.appendChild(s)})()}catch(e){}
function dnFx396(){try{if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;const o=document.getElementById('dn396');if(o)o.remove();const d=document.createElement('div');d.id='dn396';d.innerHTML='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';document.body.appendChild(d);setTimeout(()=>{try{d.remove()}catch(e){}},900)}catch(e){}}
var DC396=null,DP396=null;{const _rn396=render;render=function(){const r=_rn396.apply(this,arguments);try{const p=P();if(p){const n=p.tasks.filter(t=>t.done).length;if(DP396===p.id&&DC396!=null&&n===DC396+1&&!ob)dnFx396();DC396=n;DP396=p.id}}catch(e){}return r}}
// компьютер: новая главная в две колонки — слева «Сегодня», справа обзор недели, релиз, цифры, «Настроить»
{const _hn396=homeN390;homeN390=function(p,v){if(!DK())return _hn396.apply(this,arguments);const old=_hm390o.apply(this,[p]);if(flow||relV)return old;
 const top=cut391(old,'class="c dtop"'),wk=cut391(old,'<b>Неделя</b>'),pv=cut391(old,'data-tour="pv"'),todo=cut391(old,'Что сделать сегодня'),vg=cut391(old,'Как к тебе обращаться'),model=cut391(old,'Как ты выпускаешь музыку'),lab=cut391(old,'Лаборатория хуков');
 const nags=pv+todo.replace(/<div class="nbh">[\s\S]*?<\/div>/,'')+vg,n=(nags.match(/(Похоже, ты|Пора внести просмотры|С какой точки|Соцсети оформлены|Сохрани копию|Новости ТММ|Как к тебе обращаться)/g)||[]).length;
 const set=n?`<details class="c" style="padding:14px 16px"><summary style="cursor:pointer;font-weight:700;display:flex;justify-content:space-between"><span>Настроить</span><span class="mut">${n}</span></summary><div style="margin-top:10px">${nags.replace(/<div class="c( nb)?"( style="[^"]*")?/g,'<div class="c$1" style="margin:0 0 8px;background:transparent;border:0;padding:0;box-shadow:none"')}</div></details>`:'';
 const head=top||`<div class="top" style="margin-bottom:14px"><div><small>Привет,</small><b>${esc(p.name)}</b></div><button class="pill" onclick="flow=1;render()">+ Релиз</button></div>`;
 return head+`<div class="dg2"><div class="dgm">`+hHero390(p)+lab+hRelCard390(p)+model+`</div><div>`+wk+hNumCard390(p)+set+`</div></div>`}}
{const _hm396=home;home=function(p){try{if(DK()&&window.HV!=='old'&&S.tut&&p&&(p.releases||[]).length&&!flow&&!relV)return homeN390(p,'a')}catch(e){}return _hm396.apply(this,arguments)}}
