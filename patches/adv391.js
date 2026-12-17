/*TMM-W391 — ночная проверка 17.12, решения владельца «по рекомендациям»: совет «Держи темп» чередуется с новым действием; «Плато» при −10% и ниже называется снижением.*/
{const _st391=stTips;stTips=function(p){let b=_st391.apply(this,arguments);try{if(!Array.isArray(b))return b;const w=Math.floor(Date.parse(today()+'T12:00:00Z')/864e5/7);
 b=b.map(x=>{let t=String(x.txt||'');
  if(/^🔥 \d+% задач за месяц сделано вовремя/.test(t)&&Math.floor(w/2)%2){const n=(t.match(/^🔥 (\d+)%/)||[])[1];t=`🔥 ${n}% задач вовремя — ритм есть. Следующий шаг: на этой неделе сними один формат, которого ещё не было в твоём плане, и сравни его просмотры с обычными.`}
  const m=t.match(/^➡ Плато: (.*?)С начала замеров −(\d+)%/);if(m&&+m[2]>=10)t=t.replace(/^➡ Плато:/,'↘ Слушатели понемногу уходят:');
  return t===x.txt?x:Object.assign({},x,{txt:t})})}catch(e){}return b}}
