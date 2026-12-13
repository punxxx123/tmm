#!/usr/bin/env python3
"""ТММ v331 — кнопка «🎬 Сделать в ТММ» вставлялась сразу после </h2> внутрь строки-флекса (маскот + заголовок) —
заголовок сжимался в столбик по букве. Теперь — после закрытия этой строки (</h2></div>), отдельной кнопкой на всю ширину. Маркер /*TMM-W331*/."""
import sys
src,dst=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
if '/*TMM-W331*/' in s: sys.exit('v331 уже накатан')
a="const i=mod.indexOf('</h2>');if(i>0){mod=mod.slice(0,i+5)+`<button class=\"btn\" style=\"background:#ffd23f;color:#111;margin:6px 0 10px\" onclick=\"vkOpen('${id}')\">🎬 Сделать в ТММ</button>`+mod.slice(i+5);render()}"
b="let i=mod.indexOf('</h2></div>');i=i>0?i+11:mod.indexOf('</h2>')+5;if(i>5){mod=mod.slice(0,i)+`<button class=\"btn\" style=\"background:#ffd23f;color:#111;margin:6px 0 10px;display:block;width:100%\" onclick=\"vkOpen('${id}')\">🎬 Сделать в ТММ</button>`+mod.slice(i);render()}/*TMM-W331*/"
if s.count(a)!=1: sys.exit('якорь')
s=s.replace(a,b);open(dst,'w',encoding='utf-8').write(s);print('OK',dst)
