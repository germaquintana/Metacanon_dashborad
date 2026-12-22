import assert from 'node:assert/strict';
import fs from 'node:fs';
import {graphLayout,owner} from '../graph.mjs';
import {init,page} from '../app.mjs';
import {parseRoute,allItems,routeURL,selectItems} from '../model.mjs';
const d=JSON.parse(fs.readFileSync(new URL('../snapshot.json',import.meta.url),'utf8'));
const original=JSON.stringify(d);
init(d);
const render=url=>{
 const html=page(parseRoute(url,d));
 assert.ok(!/undefined|NaN|No encontramos este nivel|Esta ficha no está|Enlace no disponible/.test(html),url);
 return html;
};
const links=(html,cl='')=>[...html.matchAll(/<a class="([^"]*)" href="([^"]+)"/g)].filter(m=>!cl||m[1]===cl).map(m=>m[2].replaceAll('&amp;','&'));
const follow=(url,re)=>{const next=links(render(url)).find(u=>re.test(u));assert.ok(next,url+' → '+re);return next};
const home='#/general',top=render(home);
assert.equal(links(top).length,9);
assert.doesNotMatch(top,/DIMAO|prioridades abiertas|metric=p0|area=gestion-ambiental/);
const daily=render(follow(home,/jornada/));
assert.equal(links(daily,'openScope').length,6);
for(const dest of links(daily).filter(x=>x.includes('origin=jornada'))){
 const r=parseRoute(dest,d),ts=selectItems(d,r);
 assert.ok(r.scope&&ts.length&&ts.every(t=>t.scope===r.scope));
 assert.equal(links(render(dest),'back')[0],'#/jornada');
 assert.equal(links(render(dest),'row').length,Math.min(ts.length,12));
}
const globalMap=graphLayout(d,{view:'mapa'});
assert.equal(globalMap.nodes.length,7);
assert.ok(top.replace(/<[^>]+>/g,'').includes('Memoria de trabajo de '+owner));
assert.equal(globalMap.nodes.find(n=>n.kind==='root').label,owner);
assert.equal(globalMap.nodes.filter(n=>n.label===owner).length,1);
assert.ok(!original.includes(owner));
assert.ok(globalMap.nodes.every(n=>['root','scope'].includes(n.kind)));
const workMap=graphLayout(d,{view:'mapa',scope:'laboral'});
assert.deepEqual(workMap.nodes.filter(n=>n.kind==='line').map(n=>n.id),['gestion-ambiental','congreso']);
assert.match(render(workMap.nodes.find(n=>n.id==='gestion-ambiental').href),/Gestión Hídrica/);
assert.equal(links(top).filter(x=>/scope=\w+$/.test(x)).length,6);
const rows=url=>links(render(url),'row').map(x=>parseRoute(x,d).task);
const job=follow(home,/scope=laboral$/),ga=follow(job,/area=gestion-ambiental$/);
const asistencia=render(follow(job,/^#\/asistencia$/));
assert.match(asistencia,/<h1>Asistencia<\/h1>/);
assert.match(asistencia,/Calendario de asistencia, diciembre de 2026/);
assert.match(asistencia,/2 de diciembre: dos marcas informadas/);
assert.match(asistencia,/17 de diciembre: antecedentes por revisar/);
assert.match(asistencia,/22 de diciembre: sin clasificación o por transcurrir/);
assert.equal((asistencia.match(/class="ac-dia /g)||[]).length,31);
assert.ok(asistencia.includes('no se actualiza automáticamente'));
assert.match(asistencia,/drive\.google\.com\/drive\/u\/0\/search/);
assert.match(asistencia,/mail\.google\.com\/mail\/u\/0\/#search/);
assert.doesNotMatch(asistencia,/1E2HlcNpAW_jpksqxaU3WD0hi4YAfeKIQlU4-juaAL5Q|09:08|22\/12\/2026/);
assert.equal(rows(follow(ga,/metric=p0/)).length,8);
assert.equal(rows(follow('#/jornada',/metric=p0/)).length,8);
assert.match(render('#/tareas?metric=p0'),/Gestión Ambiental/);
assert.equal(rows('#/tareas?q=GH-MRV-02&universe=all')[0],'GA-T-2026-0076');
assert.equal(rows('#/tareas?q=CERI&universe=all')[0],'GA-T-2026-0116');
assert.ok(!render('#/tareas?q=%3Cscript%3E').includes('<script>'));
let u=home;
for(const re of [/scope=laboral$/, /area=gestion-ambiental$/, /subline=03$/, /activity=Gesti/, /tarea\/GA-T-2026-0076/, /focus=paso-1/])u=follow(u,re);
assert.match(render(u),/Cruce documental verificado/);
assert.match(render(u),/Matriz de medidores/);
assert.match(render(u),/https:\/\/trello.com\/c\//);
const up=url=>links(render(url),'btn small')[0];
for(let n=0;n<6;n++){u=up(u);assert.ok(u)}
assert.equal(u,home);
function collect(first){
 const ids=[];let url=first;
 for(let i=0;url&&i<40;i++){
  const html=render(url);
  for(const link of links(html,'row')){
   const r=parseRoute(link,d);
   assert.equal(links(render(link),'back')[0],url);
   ids.push(r.task);
  }
  url=links(html,'btn small').find(url=>Number(parseRoute(url,d).page)===i+2);
 }
 assert.equal(new Set(ids).size,ids.length);
 return ids;
}
for(const [url,count] of [['#/tareas?metric=dimao',124],['#/tareas?status=closed&metric=dimao',38],['#/tareas',161],['#/tareas?universe=references',17],['#/tareas?universe=archive',19],['#/tareas?universe=all',197]])assert.equal(collect(url).length,count,url);
const seen=new Set();
function visit(url){
 const html=render(url);
 for(const row of links(html,'row'))seen.add(parseRoute(row,d).task);
 for(const level of links(html,'level'))visit(level);
 for(const more of links(html,'btn small'))if(+parseRoute(more,d).page===(+parseRoute(url,d).page||1)+1)visit(more);
}
for(const url of links(top).filter(x=>/scope=\w+$/.test(x)))visit(url);
assert.equal(seen.size,178);
let steps=0;
for(const t of allItems(d,true)){
 const url=routeURL({view:'tarea',task:t.id}),html=render(url);
 assert.ok(html.includes('Próxima acción')||html.includes('Alcance del cierre')||html.includes('Registro histórico'),url);
 assert.match(render(follow(url,/focus=docs/)),/Productos y evidencias/);
 if(t.url)assert.ok(html.includes(t.url.replaceAll('&','&amp;')),url);
 if(t.trello)assert.match(render('#tarjeta/'+t.trello),/Retomar en ChatGPT/);
 assert.ok(selectItems(d,parseRoute(up(url),d)).some(x=>x.id===t.id),url);
 for(const link of links(html,'level')){
  assert.equal(up(link),url);
  assert.match(render(link),/Tarea de origen/);
  steps++;
 }
}
assert.equal(steps,29);
for(let i=1;i<=d.lines.length;i++)assert.ok(rows('#linea-'+i).length);
for(const url of ['#/mapa','#cartera','#/fuentes','#/pedagogico','#/recorrido?line=ga-control','#/recorrido?task=GA-T-2026-0076'])render(url);
assert.equal(JSON.stringify(d),original);
console.log('Navegación verificada · 6 ámbitos, 197 fichas, 29 subtareas, filtros y retorno');
