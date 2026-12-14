import fs from 'node:fs';
import assert from 'node:assert/strict';
import {allItems,selectItems,counts,parseRoute,routeURL, addressed} from '../model.mjs';
import {graphLayout} from '../graph.mjs';
const d=JSON.parse(fs.readFileSync(process.argv[2]||new URL('../snapshot.json',import.meta.url),'utf8'));
const all=allItems(d),work=all.filter(t=>!t.reference),refs=all.filter(t=>t.reference);
assert.equal(new Set(all.map(t=>t.id)).size,all.length,'IDs únicos: sin duplicar volumen');
assert.equal(d.scopes.length,6);assert.equal(d.lines.length,13);
for(const l of d.lines){for(const t of l.items){assert.ok(t.id&&t.title&&t.status&&t.mode&&t.next,'Ficha accionable completa');assert.ok(t.activity,'Actividad explícita');for(const dep of t.depends||[])assert.ok(all.some(x=>x.id===dep),'Dependencia con destino acreditado');}assert.equal(Object.values(counts(l.items).modes).reduce((a,b)=>a+b,0),l.items.length,'Una modalidad principal por registro');}
if(!d.coverage&&['d7f41e9594e2793811aa353e6c53e6b56f2f2388','90d71de7b5ca4df612d38b39b7c9e9aed7b80bdc'].includes(d.source.sha)){
 assert.deepEqual([work.length,refs.length,counts(work).addressed,counts(work).closed,counts(work).waiting],[140,16,95,10,22]);
 assert.equal(counts(refs).waiting,1);assert.equal(counts(refs).addressed,8);
 assert.equal(work.filter(t=>t.id.startsWith('GA-T-')).length,103);
 assert.equal(all.reduce((n,t)=>n+t.subtasks.length,0),23);
 assert.equal(selectItems(d,{status:'waiting',line:'ga-residuos'}).length,5);
 assert.equal(selectItems(d,{status:'waiting',line:'ga-residuos',mode:'condition'}).length,4);
 assert.equal(selectItems(d,{status:'waiting',line:'ga-residuos',mode:'human'})[0].id,'GA-T-2026-0103');
 assert.equal(selectItems(d,{status:'waiting',metric:'addressed'}).length,0,'La espera no se convierte en abordado');
 assert.equal(selectItems(d,{line:'cola'}).length,16);
 assert.equal(selectItems(d,{scope:'transversal'}).length,16,'El ámbito de coordinación conserva su universo de punteros');
 assert.equal(selectItems(d,{scope:'transversal',status:'waiting'}).length,1);
 assert.equal(selectItems(d,{universe:'references',status:'waiting'}).length,1);
 assert.equal(all.find(t=>t.id==='GA-T-2026-0087').trello,'T1VGPMbM');
 assert.equal(all.find(t=>t.id==='GA-T-2026-0008').mode,'human','Energía conserva modalidad manual');
 assert.ok(selectItems(d,{metric:'deadline'}).every(t=>t.deadlineKind==='official'&&t.status!=='closed'));
}
const r={view:'tarea',task:'GA-T-2026-0087',line:'ga-residuos',status:'waiting',mode:'condition',origin:'mapa',activity:'Reciclaje municipal, establecimientos y comunidad',q:'reciclaje'};
const decoded=parseRoute(routeURL(r),d);for(const [k,v] of Object.entries(r))assert.equal(decoded[k],v,'Restauración de '+k);
for(let i=1;i<=13;i++)assert.equal(parseRoute('#linea-'+i,d).line,d.lines[i-1].id);
for(const alias of ['mapa','estrategia','ambitos'])assert.equal(parseRoute('#'+alias,d).view,'mapa');
assert.equal(parseRoute('#cartera',d).view,'general');assert.equal(parseRoute('#aprendizaje',d).view,'fuentes');
assert.equal(parseRoute('#tarjeta/T1VGPMbM',d).task,'T1VGPMbM');
const graph=graphLayout(d,{view:'mapa',line:'ga-residuos',status:'waiting'});
assert.equal(graph.nodes.filter(x=>x.kind==='task').length,selectItems(d,{status:'waiting',line:'ga-residuos'}).length,'El mapa respeta el filtro');
assert.ok(graph.nodes.every(n=>n.href.startsWith('#/')),'Nodos navegables');
const deps=graphLayout(d,{view:'mapa',line:'ical'}).edges.filter(e=>e.dependency);
assert.ok(deps.length>0);assert.ok(deps.some(e=>e.from==='ICAL-T-002'&&e.to==='ICAL-T-004'),'Dependencia orientada de prerrequisito a tarea');
const serialized=JSON.stringify(d);
assert.ok(!/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(serialized),'Sin correos');
assert.ok(!/mail\.google|drive\.google|docs\.google|api[_-]?token|access[_-]?token|download_url|\?token=/i.test(serialized),'Sin comunicaciones, documentos privados ni secretos');
assert.ok(!/\b\d{1,2}\.\d{3}\.\d{3}-[0-9kK]\b/.test(serialized),'Sin RUT');
assert.ok(!/Alejandro Martínez|Germain Quintana|Patricio Hevia|Teresa Flores|Javier Insunza|Zapadores 407|Dorsal 1099/.test(serialized),'Sin nombres individuales ni domicilios excluidos');
assert.equal(d.detailApproved,true);assert.ok(d.publication.authorized);
console.log(JSON.stringify({ok:true,snapshot:d.snapshot,origin:counts(work),references:counts(refs),subtasks:all.reduce((n,t)=>n+t.subtasks.length,0),trelloMappings:all.filter(t=>t.trello).length,documentedDependencies:deps.length,checks:'conteos, intersecciones, URLs, aliases, grafo, privacidad'}));

if(d.coverage){
 const source=d.coverage.sources.find(s=>s.id==='dimao'),ga=all.filter(t=>t.id.startsWith('GA-T-'));
 assert.deepEqual(ga.map(t=>t.id).sort(),source.expectedIds,'Cobertura exacta contra inventario del origen');
 assert.equal(source.sourceCount,ga.length);assert.ok(ga.every(t=>t.sourceVersion&&t.sourceRef&&t.checkedAt),'Versión individual consultada');
 for(const s of d.coverage.sources.filter(s=>s.status==='complete')){const actual=s.id==='dimao'?ga:s.id==='cola'?refs:all.filter(t=>t.line===s.id);assert.deepEqual(actual.map(t=>t.id).sort(),s.expectedIds,'Inventario '+s.id);}
 assert.equal(d.coverage.sources.find(s=>s.id==='tienda').sourceCount,null,'No transformar falta de base en cero');
 assert.equal(d.coverage.sources.find(s=>s.id==='celula').status,'complete','Borrador contrastado sin publicar datos individuales');
 if(d.release==='1.1.0')assert.deepEqual([work.length,refs.length,counts(work).addressed,counts(work).closed,counts(work).waiting],[156,16,108,12,25]);
 assert.equal(all.find(t=>t.id==='GA-T-2026-0104').mode,'na','Memo rectificado conserva cierre');
 assert.equal(all.find(t=>t.id==='GA-T-2026-0090').status,'closed');
 assert.ok(all.find(t=>t.id==='GA-T-2026-0016').deadline.includes('04-12'));
 assert.ok(all.find(t=>t.id==='GA-T-2026-0075').deadline.includes('28-12'));
}
// Optional reconciliation mode. The private index and tree stay local to the release operator.
const [sourceIndexPath, sourceTreePath] = process.argv.slice(3);
if (sourceIndexPath || sourceTreePath) {
  assert.ok(sourceIndexPath && sourceTreePath, 'Provide the authoritative DIMAO index and Git tree together');
  const sourceIndex = fs.readFileSync(sourceIndexPath, 'utf8');
  const sourceTree = JSON.parse(fs.readFileSync(sourceTreePath, 'utf8'));
  assert.equal(sourceTree.truncated, false, 'The authoritative tree must be complete');
  const indexIds = new Set([...sourceIndex.matchAll(/GA-T-\d{4}-\d{4}/g)].map(match => match[0]));
  const entries = sourceTree.tree.flatMap(entry => {
    const id = entry.path.match(/^01_TAREAS\/registros\/(GA-T-\d{4}-\d{4})\.md$/)?.[1];
    return id && entry.type === 'blob' ? [[id, entry.sha]] : [];
  });
  const sourceVersions = new Map(entries);
  assert.ok(indexIds.size && sourceVersions.size === entries.length, 'The index and origin tree must identify unique DIMAO records');
  const projected = new Map(all.filter(entry => entry.id.startsWith('GA-T-')).map(entry => [entry.id, entry.sourceVersion]));
  const missing = [...indexIds].filter(id => !projected.has(id));
  const removed = [...projected.keys()].filter(id => !indexIds.has(id));
  const changed = [...indexIds].filter(id => projected.has(id) && sourceVersions.has(id) && projected.get(id) !== sourceVersions.get(id));
  const withoutFile = [...indexIds].filter(id => !sourceVersions.has(id));
  const outsideIndex = [...sourceVersions.keys()].filter(id => !indexIds.has(id));
  const ok = ![missing, removed, changed, withoutFile, outsideIndex].some(group => group.length);
  console.log(JSON.stringify({ ok, indexed: indexIds.size, projected: projected.size, missing, removed, changed, withoutFile, outsideIndex }));
  if (!ok) process.exitCode = 1;
}
if(['1.1.2','1.1.3','1.2.0'].includes(d.release)){
 const ga=selectItems(d,{metric:'dimao'}),p0=selectItems(d,{metric:'p0'});
 assert.equal(ga.length,124);
 assert.equal(ga.filter(t=>t.status==='closed').length,d.release==='1.2.0'?38:d.release==='1.1.3'?34:16);
 assert.equal(p0.length,d.release==='1.1.2'?12:8);
 assert.ok(p0.every(x=>x.priority==='P0'&&x.status!=='closed'&&ga.some(t=>t.id===x.id)));
 assert.equal(refs.length,17);
 assert.equal(work.length,161);
 assert.equal(work.find(t=>t.id.endsWith('0124')).deadlineKind,'official');
 for(const k of ['0118','0124','0055','0054']) assert.equal(selectItems(d,{q:k}).length,1);
}
