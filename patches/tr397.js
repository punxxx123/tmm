/*TMM-W397*/
/* праздники 20.12–10.01: день для «Замри на дропе» в окне 1–21 день после выхода; лучше 30.12–03.01 */
function hol397(D){try{if(!vd(D))return '';const t0=today(),L=[];for(let k=1;k<=21;k++){const d=add(D,k),m=d.slice(5);if(d>=t0&&(m>='12-20'||m<='01-10'))L.push(d)}if(!L.length)return '';return L.find(d=>{const m=d.slice(5);return m>='12-30'||m<='01-03'})||L[0]}catch(e){return ''}}
try{Object.assign(VFT,{nost:'Минус для чужих воспоминаний',frz:'Замри на дропе: игра под трек',ride:'Поездка одним дублем'});Object.assign(VFN,{nost:'🎬 минус для воспоминаний',frz:'🎬 замри на дропе',ride:'🎬 поездка одним дублем'});SH388.push('nost','frz','ride')}catch(e){}
/* строчка для поиска — в сниппеты и «Поездку» (UpSound 05.12.2026) */
var ANC397='Строчка для поиска: в первые 12–15 секунд должна чётко звучать одна цепкая фраза. Напиши её крупно на экране и первой строкой подписи: «Найди по строчке: «…»» — трек чаще ищут по строчке в Яндекс Музыке, чем через профиль.';
/* факты площадок (фактчек 16.12.2026) */
var VKP397='\nВ VK Музыке свой пресейв: его открывает дистрибьютор при отгрузке. Сохранения из BandLink в счётчик карточки ВК не идут — ссылку BandLink оставь для остальных площадок.';
var SHP397=' Спроси дистрибьютора, может ли он открыть пресейв в VK Музыке за 1–2 недели до выхода: будущий релиз появится в твоей карточке ВК со счётчиком сохранений, а ВК учитывает их для VK Микс.';
var YR397='\nВК Студия: открой «Итоги года» — топ городов, лучшие месяцы, время прослушивания. Скриншот карточки — в сторис, со спасибо слушателям из твоего топ-города.';
var D7397=' Яндекс Музыка: открой в BandLink раздел «Сканер» — он покажет, попал ли трек в редакционные плейлисты.';
function fx397(t){try{if(!t||t.done||t.cu||t.ed||typeof t.hint!=='string')return 0;const x=t.title||'',h=t.hint;let n=h;
 if((t.vf==='snip'||t.vf==='ride'||/^Сниппет/.test(x))&&n.indexOf('Найди по строчке')<0)n=n+'\n'+ANC397;
 if(/^Создай пресейв/.test(x)&&n.indexOf('свой пресейв')<0)n=n+VKP397;
 if(/^Отгрузка дистрибьютору/.test(x)&&n.indexOf('пресейв в VK Музыке')<0)n=n+SHP397;
 if(/^Итоги года/.test(x)&&n.indexOf('ВК Студия: открой')<0)n=n+YR397;
 if(/^Итоги через 7 дней/.test(x)&&n.indexOf('«Сканер»')<0)n=n+D7397;
 if(n!==h){t.hint=n;return 1}return 0}catch(e){return 0}}
{const _mk397=mkTasks;mkTasks=function(f){const out=_mk397.apply(this,arguments);try{if(Array.isArray(out))out.forEach(fx397)}catch(e){}return out}}
function mig397(){try{if(!S||!Array.isArray(S.p))return 0;let n=0;S.p.forEach(p=>(p.tasks||[]).forEach(t=>{n+=fx397(t)}));return n}catch(e){return 0}}
{const _r397=render;render=function(){try{if(mig397())save()}catch(e){}return _r397.apply(this,arguments)}}
