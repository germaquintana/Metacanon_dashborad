import assert from 'node:assert/strict';
import fs from 'node:fs';
import {allItems,parseRoute,routeURL,selectItems} from '../model.mjs';
import {scopeGoals,lineGoals,activityGoals,taskGoal,objectiveChain} from '../goals.mjs';
import {guideContext,renderGuide,makeWorkBrief} from '../guide.mjs';
const d=JSON.parse(fs.readFileSync(new URL('../snapshot.json',import.meta.url))),before=JSON.stringify(d),all=allItems(d);
for(const s of d.scopes)assert.ok(scopeGoals[s.id],'Objetivo de ámbito '+s.id);
for(const l of d.lines){assert.ok(lineGoals[l.id]?.outcome);for(const t of l.items)assert.ok(activityGoals[t.activity],'Objetivo de actividad '+t.activity);}
for(const t of all){
 const r={view:'recorrido',scope:t.scope,line:t.line,activity:t.activity,task:t.id};
 const c=guideContext(d,r);assert.ok(!c.error,t.id);assert.equal(c.level,4);assert.equal(c.task.id,t.id);
 const ch=objectiveChain(d,c);assert.equal(ch.length,5);assert.equal(ch[1].title,d.scopes.find(s=>s.id===t.scope).title);assert.equal(ch.at(-1).title,t.id);assert.ok(ch.every(x=>x.text));
 assert.equal(taskGoal(t).formal,false,'No inventar aprobación de objetivos');
 const decoded=parseRoute(routeURL(r),d);for(const k of ['view','scope','line','activity','task'])assert.equal(decoded[k],r[k]);
 const brief=makeWorkBrief(d,c);assert.ok(brief.includes(t.id)&&brief.includes(t.url)&&brief.includes(d.snapshot));
 if(t.status==='closed'||t.mode==='na')assert.ok(brief.includes('no reabras'));
}
const r={view:'recorrido',scope:'laboral',line:'ga-residuos',activity:'Reciclaje municipal, establecimientos y comunidad',task:'GA-T-2026-0087',status:'waiting',mode:'condition',work:'1'};
const decoded=parseRoute(routeURL(r),d);for(const k of Object.keys(r))assert.equal(decoded[k],r[k]);
const c=guideContext(d,r);assert.equal(c.level,4);assert.equal(selectItems(d,{...r,task:''}).length,2,'El filtro de actividad conserva sus dos tareas condicionadas en espera');
assert.equal(selectItems(d,{...r,activity:'',task:''}).length,4,'Intersección de espera, línea y modalidad');
assert.equal(guideContext(d,{view:'recorrido'}).level,0);
assert.equal(guideContext(d,{view:'recorrido',scope:'laboral'}).level,1);
assert.equal(guideContext(d,{view:'recorrido',line:'ga-clima'}).level,2);
assert.equal(guideContext(d,{view:'recorrido',line:'ga-clima',activity:'Fichas, alineamiento e indicadores'}).level,3);
assert.ok(guideContext(d,{view:'recorrido',scope:'formacion',line:'ga-clima'}).error);
assert.ok(guideContext(d,{view:'recorrido',line:'ga-control',task:'GA-T-2026-0033'}).error);
assert.ok(guideContext(d,{view:'recorrido',task:'NO-EXISTE'}).error);
const taskR={view:'recorrido',scope:'laboral',line:'ga-clima',activity:'Fichas, alineamiento e indicadores',task:'GA-T-2026-0033'};
const p06=all.find(t=>t.id===taskR.task),html=renderGuide(d,taskR);assert.ok(html.includes('44 fichas técnicas PAJC preparadas'));assert.ok(html.includes(p06.next));assert.equal(p06.mode,'human','Conservar el siguiente paso humano conciliado en el origen');assert.equal(p06.subtasks[0].done,true);assert.ok(html.includes('Completada documentalmente'));assert.ok(html.includes('0/44 validadas'));assert.ok(html.includes('Cómo se conecta tu trabajo'));assert.ok(html.includes('Preparar trabajo en otro chat'));assert.ok(html.includes('origen'));
assert.ok(renderGuide(d,{view:'recorrido'}).includes('Hola, Germain.'));
assert.ok(renderGuide(d,{view:'recorrido',q:'<script>alert(1)</script>'}).includes('&lt;script&gt;'));
assert.equal(JSON.stringify(d),before,'La vista no modifica datos ni registra trabajo por navegar');
console.log(JSON.stringify({ok:true,scopeGoals:d.scopes.length,lineGoals:d.lines.length,activityGoals:new Set(all.map(t=>t.activity)).size,taskPaths:all.length,checks:'cadena de objetivos, cobertura, enlaces profundos, filtros, preparación, cierre, datos inmutables'}));
