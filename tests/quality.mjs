import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const h=read('calidad.html'),i=read('index.html'),m=read('manual.html');
assert.ok(i.includes('href="calidad.html">Calidad</a>'));
assert.ok(m.includes('href="calidad.html"'));
for(const r of ['general','recorrido','mapa','tareas','fuentes'])assert.ok(h.includes('./#/'+r));
assert.ok(h.includes('aria-current="page"')&&h.includes('2026-12-14T15:18:00-03:00'));
assert.equal([...h.matchAll(/<strong>([0-9]+)<\/strong>\s*<\/div>/g)].reduce((n,x)=>n+Number(x[1]),0),135);
assert.ok(h.includes('135 de 137 operaciones')&&h.includes('2 diferidas')&&h.includes('no es telemetría en tiempo real'));
for(let n=1;n<=5;n++)assert.ok(h.includes('Q'+n+' ·'));
assert.ok(!/GA-T-\d|@recoleta\.cl|message_id|metacanon_germainquintana|Gestionambientaltrabajo_recoleta/.test(h));
assert.ok(h.includes('Sin medición consolidada'));

import {parseRoute,selectItems} from '../model.mjs';
const data=JSON.parse(read('snapshot.json'));
for (const [metric,n] of [['p0',8],['dimao',124]]) assert.equal(selectItems(data,parseRoute('#/tareas?metric='+metric,data)).length,n);
for (const [,id] of h.matchAll(/href="\.\/#\/tareas\?q=(\d+)"/g)) {
 const task='GA-T-2026-'+id;
 const rr=parseRoute('#/tarea/'+task,data);
 assert.ok(!rr.line&&rr.task===task);
 assert.ok(selectItems(data,parseRoute('#/tareas?q='+id,data)).some(t=>t.id===task&&t.url.endsWith('/'+task+'.md')));
}
for (const [,anchor] of h.matchAll(/href="#([^"]+)"/g)) assert.ok(h.includes('id="'+anchor+'"'));

for (const segment of ['active','closed','unaddressed','addressed']) {
 const page=parseRoute('#/linea/ga-control?metric=p0&segment='+segment,data);
 assert.equal(page.segment,segment);
 const base=selectItems(data,{line:page.line,metric:'p0'});
 const subset=base.filter(t=>segment==='active'?['active','review'].includes(t.status):segment==='closed'?t.status==='closed':['active','review','closed'].includes(t.status)===(segment==='addressed'));
 assert.deepEqual(selectItems(data,page),subset);
}
assert.ok(h.includes('695 registros únicos')&&h.includes('4/4')&&h.includes('verificación independiente'));
console.log('QA calidad y segmentos: PASS');
