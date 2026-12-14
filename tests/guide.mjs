import assert from 'node:assert/strict';
import fs from 'node:fs';
import {allItems,parseRoute,routeURL,selectItems} from '../model.mjs';
import {scopeGoals,lineGoals,activityGoals,taskGoal,objectiveChain} from '../goals.mjs';
import {environmentalSublines,primaryAssignments} from '../structure.mjs';
import {graphLayout} from '../graph.mjs';
import {guideContext,renderGuide,makeWorkBrief} from '../guide.mjs';
const d=JSON.parse(fs.readFileSync(new URL('../snapshot.json',import.meta.url))),before=JSON.stringify(d),all=allItems(d,true);
for(const s of d.scopes)assert.ok(scopeGoals[s.id],'Objetivo de ámbito '+s.id);
for(const l of d.lines){assert.ok(lineGoals[l.id]?.outcome);for(const t of l.items)assert.ok(activityGoals[t.activity],'Objetivo de actividad '+t.activity);}
for(const t of all){
 const r={view:'recorrido',scope:t.scope,line:t.line,activity:t.activity,task:t.id};
 const c=guideContext(d,r);assert.ok(!c.error,t.id);assert.equal(c.level,t.area?5:4);assert.equal(c.task.id,t.id);
 const ch=objectiveChain(d,c);assert.equal(ch.length,t.area?6:5);assert.equal(ch[1].title,d.scopes.find(s=>s.id===t.scope).title);assert.equal(ch.at(-1).title,t.id);assert.ok(ch.every(x=>x.text));
 assert.equal(taskGoal(t).formal,false,'No inventar aprobación de objetivos');
 const decoded=parseRoute(routeURL(r),d);for(const k of ['view','scope','line','activity','task'])assert.equal(decoded[k],r[k]);
 const brief=makeWorkBrief(d,c);assert.ok(brief.includes(t.id)&&brief.includes(t.url)&&brief.includes(d.snapshot));
 if(t.status==='closed'||t.mode==='na')assert.ok(brief.includes('no reabras'));
}
const r={view:'recorrido',scope:'laboral',line:'ga-residuos',activity:'Reciclaje municipal, establecimientos y comunidad',task:'GA-T-2026-0087',status:'waiting',mode:'condition',work:'1'};
const decoded=parseRoute(routeURL(r),d);for(const k of Object.keys(r))assert.equal(decoded[k],r[k]);
const c=guideContext(d,r);assert.equal(c.level,5);assert.equal(selectItems(d,{...r,task:''}).length,d.release==='1.1.0'?2:3,'El filtro de actividad conserva las tareas condicionadas en espera');
assert.equal(selectItems(d,{...r,activity:'',task:''}).length,['1.1.3','1.2.0'].includes(d.release)?7:d.release==='1.1.2'?6:d.release==='1.1.1'?5:4,'Intersección de espera, línea y modalidad');
assert.equal(guideContext(d,{view:'recorrido'}).level,0);
assert.equal(guideContext(d,{view:'recorrido',scope:'laboral'}).level,1);
assert.equal(guideContext(d,{view:'recorrido',line:'ga-clima'}).level,2);
assert.equal(guideContext(d,{view:'recorrido',line:'ga-clima',activity:'Fichas, alineamiento e indicadores'}).level,4);
assert.ok(guideContext(d,{view:'recorrido',scope:'formacion',line:'ga-clima'}).error);
assert.ok(guideContext(d,{view:'recorrido',line:'ga-control',task:'GA-T-2026-0033'}).error);
assert.ok(guideContext(d,{view:'recorrido',task:'NO-EXISTE'}).error);
const taskR={view:'recorrido',scope:'laboral',line:'ga-clima',activity:'Fichas, alineamiento e indicadores',task:'GA-T-2026-0033'};
const p06=all.find(t=>t.id===taskR.task),html=renderGuide(d,taskR);assert.ok(html.includes('44 fichas técnicas PAJC preparadas'));assert.ok(html.includes(p06.next));assert.equal(p06.mode,'human','Conservar el siguiente paso humano conciliado en el origen');assert.equal(p06.subtasks[0].done,true);assert.ok(html.includes('Completada documentalmente'));assert.ok(html.includes('0/44 validadas'));assert.ok(html.includes('Cómo se conecta tu trabajo'));assert.ok(html.includes('Preparar trabajo en otro chat'));assert.ok(html.includes('origen'));
assert.ok(renderGuide(d,{view:'recorrido'}).includes('Memoria de trabajo'));
assert.ok(renderGuide(d,{view:'recorrido',q:'<script>alert(1)</script>'}).includes('&lt;script&gt;'));
assert.equal(JSON.stringify(d),before,'La vista no modifica datos ni registra trabajo por navegar');
console.log(JSON.stringify({ok:true,scopeGoals:d.scopes.length,lineGoals:d.lines.length,activityGoals:new Set(all.map(t=>t.activity)).size,taskPaths:all.length,checks:'cadena de objetivos, cobertura, enlaces profundos, filtros, preparación, cierre, datos inmutables'}));

const ga=all.filter(t=>t.area==='gestion-ambiental');
assert.equal(ga.length,d.coverage?.sources.find(s=>s.id==='dimao').sourceCount||103);assert.deepEqual(Object.keys(primaryAssignments).sort(),ga.map(t=>t.id).sort(),'Un expediente, una ubicación principal explícita');
assert.deepEqual(environmentalSublines.map(s=>s.id),['01','02','03','04','05','06','07','08','09','10','11','GA01','GA02','GA03','GA04','GA05','GA06','GA07']);
assert.equal(environmentalSublines.reduce((n,s)=>n+ga.filter(t=>t.subline===s.id).length,0),ga.length,'La nueva jerarquía no duplica volumen');
assert.deepEqual(selectItems(d,{area:'gestion-ambiental',subline:'03'}).map(t=>t.id).sort(),['GA-T-2026-0040','GA-T-2026-0076','GA-T-2026-0077','GA-T-2026-0078']);
assert.deepEqual(selectItems(d,{area:'gestion-ambiental',subline:'04'}).map(t=>t.id).sort(),['GA-T-2026-0003','GA-T-2026-0008','GA-T-2026-0047']);
assert.equal(selectItems(d,{area:'gestion-ambiental',subline:'02',status:'waiting',mode:'condition'}).length,['1.1.3','1.2.0'].includes(d.release)?6:d.release==='1.1.0'?4:5);
 if(d.release!=='1.1.0') assert.ok(selectItems(d,{area:'gestion-ambiental',subline:'02',status:'waiting',mode:'condition'}).some(t=>t.id==='GA-T-2026-0120'));
assert.equal(graphLayout(d,{view:'mapa',line:'ga-energia-agua',subline:'03'}).nodes.filter(n=>n.kind==='task').length,3,'El mapa conserva el filtro hídrico');
const legacy=parseRoute('#/recorrido?line=ga-energia-agua&status=waiting',d);assert.equal(legacy.group,'ga-energia-agua');assert.equal(legacy.area,'gestion-ambiental');assert.equal(legacy.status,'waiting');
assert.equal(selectItems(d,{...legacy,status:''}).length,8,'La agrupación antigua conserva sus ocho expedientes');
assert.equal(parseRoute('#/pedagogico',d).view,'recorrido');
const water={view:'recorrido',scope:'laboral',area:'gestion-ambiental',subline:'03',activity:'Gestión hídrica y suministros',task:'GA-T-2026-0078',work:'1',mode:'human'};
const waterCtx=guideContext(d,water);assert.ok(!waterCtx.error);assert.equal(waterCtx.path.join('/'),'global/scope/area/subline/activity/task');
for(const [k,v] of Object.entries(water))assert.equal(parseRoute(routeURL(water),d)[k],v);
assert.ok(makeWorkBrief(d,waterCtx).includes('03 · Gestión Hídrica'));
assert.ok(guideContext(d,{...water,subline:'04'}).error,'Rechazar una tarea hídrica en energía');
assert.ok(renderGuide(d,{view:'recorrido',scope:'laboral',area:'gestion-ambiental',subline:'06'}).includes('Sin expedientes vinculados en este corte'));
assert.ok(!renderGuide(d,{view:'recorrido',scope:'laboral',area:'gestion-ambiental',subline:'11'}).includes('0/0'));
assert.ok(renderGuide(d,{view:'recorrido',scope:'laboral'}).includes('Explorar Gestión Ambiental'));
console.log(JSON.stringify({ok:true,mode:'pedagogico',environmentalTasks:ga.length,canonicalAreas:11,transversalSections:7,water:4,energy:3,closedWorldSnapshotUnchanged:JSON.stringify(d)===before}));

if(d.archive){
 assert.equal(d.archive.length,19);assert.equal(selectItems(d,{universe:'archive'}).length,19);
 assert.equal(selectItems(d,{}).filter(t=>t.archived).length,0,'Archivo fuera del volumen actual');
 assert.equal(selectItems(d,{universe:'all'}).length,['1.1.2','1.1.3','1.2.0'].includes(d.release)?197:d.release==='1.1.1'?192:191,'Cartera, punteros y archivo consultables');
 assert.equal(selectItems(d,{universe:'all',q:'CERI'})[0].id,'GA-T-2026-0116');
 assert.equal(selectItems(d,{universe:'all',q:'MT-W-2026-0004'})[0].reference,true);
 assert.equal(selectItems(d,{universe:'archive',q:'ISSUE-1'}).some(t=>t.id==='ISSUE-1'),true);
 const ar={view:'recorrido',line:'formacion',task:'ISSUE-1',activity:'Archivo de preparación del taller',universe:'archive'},ctx=guideContext(d,ar);
 assert.ok(!ctx.error);assert.ok(makeWorkBrief(d,ctx).startsWith('Consulta'));assert.ok(makeWorkBrief(d,ctx).includes('no reabras'));
 const html=renderGuide(d,ar);assert.ok(html.includes('Este registro está en el archivo histórico.'));assert.ok(!html.includes('Esta tarea tiene un cierre registrado.'));
 assert.ok(renderGuide(d,{view:'recorrido',universe:'all'}).includes('GA-T-2026-0119'));
 console.log(JSON.stringify({ok:true,consultable:all.length,archives:d.archive.length,sourceCoverage:ga.length,checks:'cobertura, búsqueda global, archivo, no reapertura, contexto'}));
}
