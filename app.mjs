import {relevance,statuses,modes,allItems,selectItems,parseRoute,routeURL,inventory} from './model.mjs?v=2';
import {environmentalArea as GA,environmentalSublines as subs,findSubline} from './structure.mjs?v=1.4.0';
import {scopeGoals,lineGoals,activityGoals,taskGoal} from './goals.mjs?v=1.4.0';
import {makeWorkBrief,guideContext} from './guide.mjs?v=2.0.1';
import {mountGraph,owner,scopeOrder as order} from './graph.mjs?v=2.1.1';

const el=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 laboral:'M3 21h18M5 21V9m14 12V9M3 9h18L12 3 3 9Zm7 4v5m4-5v5',
 personal:'M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Zm2 3v7h14v-7m-9 7v-4h4v4',
 politico:'M3 5h13v10H9l-4 4v-4H3ZM8 10h3m8-1h2v10h-2v3l-4-3h-4',
 investigacion:'M9 3h6m-5 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M8 14q2-1 4 0t4 0',
 formacion:'M2 5q6-2 10 1 4-3 10-1v14q-6-2-10 1-4-3-10-1V5Zm10 1v14',
 transversal:'M9 3h6v6H9zM3 15h6v6H3zm12 0h6v6h-6zm-3-6v3m-6 3v-3h12v3',
 right:'M5 12h14m-6-6 6 6-6 6',up:'M12 20V4m-6 6 6-6 6 6',chev:'m9 6 6 6-6 6',external:'M8 5H4v15h15v-4M12 4h8v8m0-8L9 15',
 copy:'M9 8h11v13H9zM5 16H3V3h12v2',folder:'M2 6V4h7l3 3h10v13H2V6Z',
 check:'M3 12l6 6 12-12',list:'M8 6h13M8 12h13M8 18h13M3 6h.3M3 12h.3M3 18h.3',
 link:'m9 15 6-6m-5-2 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 0 1-7-7l3-3',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',clock:'M12 7v5l4 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 flag:'M5 21V4q4-2 8 0t7 0v10q-3 2-7 0t-8 0'
};
const icon=(id,size=19)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${paths[id]}"/></svg>`;
const link=(r,label,cl='')=>`<a class="${cl}" href="${esc(typeof r==='string'?r:routeURL(r))}">${label}</a>`;
const outside=(url,label,cl='ext')=>/^https:\/\//.test(url||'')?`<a class="${cl}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ${icon('external',16)}</a>`:'';
const plural=(n,one,many=one+'s')=>n+' '+(n===1?one:many);
const fmt=v=>v?new Date(v.length===10?v+'T12:00:00-03:00':v).toLocaleDateString('es-CL',{day:'numeric',month:'short',year:'numeric',timeZone:'America/Santiago'}):'Sin corte';
const metric={p0:'Prioridad máxima · DIMAO',dimao:'Expedientes DIMAO',active:'En curso o revisión',deadline:'Plazo oficial documentado',addressed:'Trabajo abordado',unaddressed:'Otros estados',uncertain:'Fecha por verificar',closed:'Cierre registrado',steps:'Con subtareas'};
const scText={laboral:'Gestión Ambiental y Congreso Barrial',personal:'Proyectos y actividad comercial',politico:'Acuerdos y seguimiento de iniciativas',investigacion:'Investigación aplicada y tecnológica',formacion:'Aprendizaje y desarrollo de capacidades',transversal:'Coordinación de los ejecutores'};
const home={view:'general'},nav={view:'recorrido'},tasks={view:'tareas'};
const splitKey=['status','metric','segment','mode','q','universe','group'];
const pick=(r,keys)=>Object.fromEntries(keys.filter(k=>r[k]).map(k=>[k,r[k]]));
const keep=r=>pick(r,splitKey);
let data,items,inv;
const scope=id=>data.scopes.find(x=>x.id===id),line=id=>data.lines.find(x=>x.id===id),find=id=>items.find(t=>t.id===id);
const status=t=>`<span class="tag ${t.archived?'archive':esc(t.status)}">${t.archived?'Archivo':esc(statuses[t.status]||'Sin verificar')}</span>`;
const nothing=msg=>`<div class="empty"><h2>${esc(msg)}</h2>${link(home,'Volver a los ámbitos','btn')}</div>`;
function landing(){
 return `<section class="hero"><div><h1><span class="byline">Memoria de trabajo de </span>${esc(owner)}</h1><p>Seis ámbitos para organizar mis proyectos y compromisos.</p>
 <div class="actions">${link('#/jornada','Empezar mi jornada '+icon('right'),'btn primary')}${link('#/mapa',icon('transversal',17)+' Ver mapa','plain')}</div></div></section>
 <div class="heading"><div><h2>Mis ámbitos</h2><p>Elige dónde trabajar o busca una tarea por su nombre o código.</p></div>${link(tasks,'Ver toda la cartera '+icon('right'),'plain')}</div>
 <div class="scopes">${order.map(id=>{
 const s=scope(id),ts=selectItems(data,{scope:id}),unit=id==='transversal'?'punteros':'registros';
 return link({...nav,scope:id},`<span class="emblem">${icon(id,25)}</span><span class="arrow">${icon('right')}</span><h3>${esc(s.title)}</h3><span class="subtitle">${scText[id]}</span><span class="scopefoot">${id==='personal'?'Inventario por verificar':ts.length+' '+unit}${id==='formacion'?' · '+inv.archive.length+' en archivo':''}</span>`,'scope '+id)
 }).join('')}</div>`;
}
function day(){
 return trail([['Ámbitos',home],['Mi jornada']])+`<div class="heading"><div><h1>Mi jornada</h1><p>Elige un estado para ver sus tareas. Las prioridades P0 también se incluyen en su estado.</p></div>${link('#/fuentes','Ver fechas de revisión','plain')}</div>
 <section class="day">${order.map(id=>{
 const sc=scope(id),to={...nav,scope:id},list={...tasks,scope:id,origin:'jornada'};
 const facets=[['En curso o revisión',{metric:'active'}],['En espera',{status:'waiting'}],['Planificadas',{status:'planned'}],['Propuestas',{status:'proposal'}],['Recurrentes',{status:'recurring'}]];
 const choices=facets.map(([label,filter])=>{
  const dest={...list,...filter},n=selectItems(data,dest).length;
  return n?link(dest,label+' · '+n,'chip'):'';
 }).join('');
 const urgent={...list,area:GA.id,metric:'p0'};
 return `<article class="dayline ${id}">${link(to,`<span class="emblem">${icon(id,23)}</span><span>${esc(sc.title)}${id==='transversal'?'<small>Coordinación de los ejecutores</small>':''}</span>${icon('chev',16)}`,'openScope')}<div class="chips">${id==='personal'?link(to,'Inventario por verificar →','plain'):choices||link(to,'Consultar ámbito','plain')}${id==='laboral'?link(urgent,'Gestión Ambiental · P0 · '+selectItems(data,urgent).length,'chip priorityLink'):''}</div></article>`;
 }).join('')}</section>`;
}
function pathFor(r,t){
 const l=line(t?.line||r.line),s=scope(t?.scope||r.scope||l?.scope||(r.area||r.subline?'laboral':'')),sub=findSubline(t?.subline||r.subline);
 const ga=t?.area||r.area||sub;
 const path=[['Ámbitos',home]];
 let loc={...nav,...keep(r)};
 if(t?.archived)loc.universe='archive';
 if(s){
   loc.scope=s.id;
   path.push([s.id==='laboral'?'Laboral':s.title,{...loc,group:''}]);
 }
 if(ga){
   loc.area=GA.id;path.push(['Gestión Ambiental',{...loc}]);
   if(sub){loc.subline=sub.id;path.push([sub.title,{...loc}])}
 }else if(l){loc.line=l.id;path.push([l.title,{...loc}])}
 if(t?.activity||r.activity){loc.activity=t?.activity||r.activity;path.push([loc.activity,{...loc}])}
 if(t)path.push([t.id,{...r,view:'tarea',task:t.id,focus:'',work:''}]);
 return path;
}
function trail(path,back=''){
 const parent=path.at(-2)?.[1]||home;
 return `<div class="zoom"><nav class="crumbs" aria-label="Ruta">${path.map(([label,url],i)=> (i?icon('chev',15):'')+(i===path.length-1?`<span aria-current="page">${esc(label)}</span>`:link(url,esc(label)))).join('')}</nav>
 <div class="actions">${back?link(back,back==='#/jornada'?'Volver a mi jornada':'Volver a la selección','back'):''}${link(parent,icon('minus',16)+' Subir un nivel','btn small')}</div></div>`;
}
function filterTags(r){
 const a=[['q',r.q?'“'+r.q+'”':''],['status',statuses[r.status]],['mode',modes[r.mode]],['metric',metric[r.metric]],['segment',metric[r.segment]],['group',line(r.group)?.title],['universe',({archive:'Archivo',references:'Coordinación',all:'Todos los registros'})[r.universe]]];
 return a.some(([,v])=>v)?`<div class="chips">${a.filter(([,v])=>v).map(([k,v])=>link({...r,[k]:'',page:''},esc(v)+' ×','chip')).join('')}${link({...r,...Object.fromEntries(splitKey.map(k=>[k,''])),page:''},'Limpiar filtros','plain')}</div>`:'';
}
function levelCard(to,name,ts,code='',kind='registros'){
 const n=ts.length,waiting=ts.filter(t=>t.status==='waiting').length;
 return link(to,`<span class="number">${esc(code)||icon('folder')}</span><span><b>${esc(name)}</b><small>${n?plural(n,kind.slice(0,-1),kind):'Sin registros en el corte'}${waiting?' · '+waiting+' en espera':''}</small></span>${icon('plus',17)}`,'level');
}
function explore(r){
 if(r.task)return detail(r);
 const sc=scope(r.scope||(r.area||r.subline?'laboral':line(r.line)?.scope)),sub=findSubline(r.subline),l=line(r.line);
 if(!sc&&!r.scope&&!r.area&&!r.line&&!r.subline)return Object.keys(keep(r)).length?listing({...r,view:'tareas'}):landing();
 if(!sc||r.subline&&!sub||r.line&&!l||r.area&&r.area!==GA.id)return nothing('No encontramos este nivel');
 r={...r,scope:sc.id};if(sub)r.area=GA.id;
 const path=pathFor(r),ts=selectItems(data,r);
 if(r.activity)return listing(r);
 const top=!r.area&&!l,area=!!r.area&&!sub;
 const title=sub?.title||l?.title||(area?GA.title:sc.title);
 const goal=sub?.goal||lineGoals[l?.id]?.outcome||(area?GA.goal:scopeGoals[sc.id]);
 let body='';
 if(top){
  let choices=data.lines.filter(x=>x.scope===sc.id&&x.set!=='dimao').map(x=>[x.title,{line:x.id}]);
  if(sc.id==='laboral')choices.unshift([GA.title,{area:GA.id}]);
  body=choices.map(([name,p])=>levelCard({...r,...p},name,selectItems(data,{...r,...p}),'',sc.id==='transversal'?'punteros':'registros')).join('');
  if(sc.id==='laboral')body+=link('#/equipos',`<span class="number">${icon('folder')}</span><span><b>Equipos y mapa de actores</b><small>Personas, instituciones y áreas de relación</small></span>${icon('plus',17)}`,'level');
  if(sc.id==='laboral')body+=link('#/asistencia',`<span class="number">${icon('folder')}</span><span><b>Asistencia</b><small>Registro y documentación privada</small></span>${icon('plus',17)}`,'level');
 }else if(area){
  body=[false,true].map(b=>`<h2 class="group">${b?'Gestiones transversales':'Áreas temáticas'}</h2>`+subs.filter(a=>a.transversal===b).map(a=>levelCard({...r,subline:a.id},a.title,ts.filter(t=>t.subline===a.id),a.id,'expedientes')).join('')).join('');
 }else{
  body=[...new Set(ts.map(t=>t.activity))].map(name=>levelCard({...r,activity:name},name,ts.filter(t=>t.activity===name))).join('');
 }
 return trail(path)+`<div class="heading"><div><div class="over">${top?'Ámbito':area?'Línea de trabajo':sub?'Sublínea':'Línea'}</div><h1>${esc(title)}</h1><p>${esc(goal)}</p></div>${ts.length?link({...r,view:l?'linea':'tareas',task:''},icon('list')+' Ver '+ts.length+' '+(sc.id==='transversal'?'punteros':'registros'),'btn'):''}</div>
 ${filterTags(r)}${area&&!Object.keys(keep(r)).length?`<div class="chips">${link({...tasks,scope:'laboral',area:GA.id,metric:'p0'},'Revisar '+selectItems(data,{metric:'p0'}).length+' prioridades P0 '+icon('right',16),'btn primary')}${link({...tasks,scope:'laboral',area:GA.id,status:'closed'},ts.filter(t=>t.status==='closed').length+' con cierre registrado','chip')}${link({...tasks,area:GA.id,scope:'laboral',metric:'active'},'En curso o revisión · '+selectItems(data,{area:GA.id,metric:'active'}).length,'chip')}${link({...tasks,area:GA.id,scope:'laboral',metric:'deadline'},'Plazo oficial · '+selectItems(data,{area:GA.id,metric:'deadline'}).length,'chip')}<small>Corte DIMAO · ${fmt(data.coverage.sources.find(x=>x.id==='dimao')?.checkedAt)}</small></div>`:''}
 ${sc.id==='personal'?'<p class="notice">Solo hay una referencia de orientación. El inventario personal sigue sin verificar.</p>':''}
 ${sc.id==='formacion'?link({...tasks,universe:'archive'},'Consultar el archivo histórico de Formación →','plain'):''}
 ${!top&&!area?'<h2 class="group">Actividades</h2>':''}<div class="levels">${body||'<p>Sin expedientes vinculados en este corte.</p>'}</div>
 ${sub?outside(sub.url,'Consultar marco documental de la sublínea','plain'):''}`;
}

function options(entries,current){return Object.entries(entries).map(([id,s])=>`<option value="${esc(id)}" ${id===current?'selected':''}>${esc(s)}</option>`).join('')}
function filters(r){
 const facets={status:['Estado','Todos los estados',statuses],mode:['Acción','Todas las acciones',modes]};
 if(!r.line&&!r.area&&!r.activity&&!['p0','dimao'].includes(r.metric)&&r.origin!=='jornada')facets.scope=['Ámbito','Todos los ámbitos',Object.fromEntries(data.scopes.map(s=>[s.id,s.title]))];
 return `<form id="filters" class="filters">${Object.entries(facets).map(([id,[label,prompt,values]])=>`<label>${label}<select name="${id}"><option value="">${prompt}</option>${options(values,r[id])}</select></label>`).join('')}
 <button class="btn small">Aplicar</button>${link(tasks,'Ver todo','plain')}</form>`+filterTags(r);
}
const rowLink=(t,r)=>({view:'tarea',task:t.id,origin:routeURL(r)});
function row(t,r){
 const label=t.archived?'Archivo':t.reference?'Coordinación':scope(t.scope)?.title;
 return link(rowLink(t,r),`<span class="priority ${t.priority==='P0'&&t.status!=='closed'?'urgent':''}">${esc(t.priority||'·')}</span><span class="cell"><small>${esc(t.id)} · ${esc(label)}</small><b>${esc(t.title)}</b><span class="excerpt">${esc(t.next)}</span></span>${status(t)}${icon('chev')}`,'row')
}
function listing(r){
 let ts=selectItems(data,r).sort((a,b)=>relevance(b,r.q)-relevance(a,r.q)||Number(a.status==='closed')-Number(b.status==='closed')||(a.priority||'P9').localeCompare(b.priority||'P9')||a.id.localeCompare(b.id,'es',{numeric:true}));
 const n=ts.length, pages=Math.ceil(n/12),page=Math.max(1,Math.min(pages,Math.floor(Number(r.page)||1)));
 const l=line(r.line),title=r.activity||metric[r.metric]||findSubline(r.subline)?.title||(r.area===GA.id?GA.title:'')||(r.q?'Resultados de búsqueda':l?.title||statuses[r.status]||scope(r.scope)?.title||({archive:'Archivo histórico',references:'Coordinación',all:'Búsqueda global'})[r.universe]||'Tareas');
 const path=pathFor(['p0','dimao'].includes(r.metric)&&!r.line?{...r,metric:'',scope:'laboral',area:GA.id}:r);if(!r.activity)path.push([path.at(-1)[0]===title?'Registros':title,r]);
 let counts=[ts.filter(x=>!x.archived&&!x.reference).length+' de cartera',ts.filter(x=>x.reference).length+' de coordinación',ts.filter(x=>x.archived).length+' de archivo'];
 const quick=!r.area&&!r.line&&!r.activity&&!r.scope&&!r.q&&!r.status&&!r.mode&&!r.metric&&!r.universe;
 return trail(path,r.origin==='jornada'?'#/jornada':'')+`<div class="heading"><div><div class="over">${r.activity?'Actividad':scope(r.scope)?.title||'Selección'}</div><h1>${esc(title)}</h1>${r.activity?`<p>${esc(activityGoals[r.activity])}</p>`:''}
 <p>${plural(n,'resultado')} · ${counts.filter(x=>!x.startsWith('0 ')).join(' · ')||'Revisa los filtros'}</p></div></div>
 ${r.metric==='p0'?'<p class="notice">P0 indica prioridad máxima. Revisa la próxima acción y el plazo de cada expediente. Algunas tareas esperan respuesta de terceros.</p>':''}
 ${quick?`<div class="chips">${[[{metric:'active'},'En curso o revisión'],[{status:'waiting'},'En espera'],[{metric:'steps'},'Con subtareas'],[{universe:'references'},'Coordinación'],[{universe:'archive'},'Archivo']].map(([p,name])=>link({...tasks,...p},name+' · '+selectItems(data,p).length,'chip')).join('')}</div>`:''}
 ${filters(r)}
 <section class="rows">${ts.slice((page-1)*12,page*12).map(t=>row(t,r)).join('')||'<p class="empty">No hay coincidencias. Prueba con menos filtros o busca otro código.</p>'}</section>
 ${pages>1?`<nav class="pager" aria-label="Páginas">${page>1?link({...r,page:page-1},'← Anterior','btn small'):'<span></span>'}<span>${page} de ${pages}</span>${page<pages?link({...r,page:page+1},'Siguiente →','btn small'):''}</nav>`:''}`;
}
const privateBase='https://github.com/germaquintana/metacanon_germainquintana/blob/main/';
const library=privateBase+'MEMORIA_DE_TRABAJO/panorama/CARTERA.md#productos-por-expediente';
const outputs={'0118':['H','Minuta de custodia de versiones'],'0124':['A','Hoja de revisión de antecedentes'],'0055':['D','Comparación de costos de disposición'],'0054':['F','Recuento de actividades educativas']};
function filesFor(t){
 const ga=t.id.startsWith('GA-T-'),id=t.id.slice(-4),result=ga&&outputs[id];
 const docs=[],proof=[];
 if(result)docs.push([privateBase+'MEMORIA_DE_TRABAJO/BORRADOR_OPERACIONES_DIMAO_'+result[0]+'.md#salida-int-'+id,result[1]+' · preparación privada']);
 if(ga&&id==='0076')docs.push([t.url+'#ejecución-gh-mrv-01--conciliación-documental-14-12-2026','Matriz de medidores · cruce documental'],[t.url+'#pmv-mrv-hídrico--áreas-verdes-14-12-2026','Informe de gestión hídrica']);
 if(ga&&['0034','0088'].includes(id))docs.push([GAurl('0034')+'#borrador-definitivo-para-revisión-y-remisión-a-compras--14-12-2026','Consolidado PAC V4 · documentos del expediente']);
 if(ga)docs.push([library,'Buscar por código en el índice privado']);
 if(t.url)proof.push([t.url,ga?'Expediente · antecedentes y evidencias':'Consultar registro de origen']);
 if(t.trello)proof.push(['https://trello.com/c/'+t.trello,'Seguimiento en Trello']);
 return {docs,proof};
}
const GAurl=n=>'https://github.com/germaquintana/Gestionambientaltrabajo_recoleta/blob/main/01_TAREAS/registros/GA-T-2026-'+n+'.md';
function detail(r){
 const t=r.view==='tarjeta'?items.find(x=>x.trello===r.task):find(r.task);
 if(!t)return nothing('Esta ficha no está en el corte');
 const ctx=guideContext(data,{view:'recorrido',line:t.line,scope:t.scope,task:t.id}),brief=makeWorkBrief(data,ctx);
 const base={view:'tarea',task:t.id,origin:r.origin,...keep(r)},path=pathFor(base,t);
 const back=r.origin?.startsWith('#/')?r.origin:r.origin==='mapa'?{...r,view:'mapa',line:t.line}:r.origin==='tareas'?{...tasks,...keep(r)}:'';
 const focus=r.focus||'',sub=/^paso-\d+$/.test(focus)?t.subtasks?.[Number(focus.slice(5))-1]:null;
 const zoom=(focus,label,cl)=>link({...base,focus},label,cl);
 const {docs,proof}=filesFor(t),action=t.status==='closed'?'Alcance del cierre':t.archived?'Registro histórico':'Próxima acción';
 const card=t.trello?`<details id="reader"><summary>Ver tarjeta integrada</summary><p id="trello-status">Trello comprobará los permisos de tu sesión.</p><div id="trello-reader" data-card="${esc(t.trello)}"></div><button id="retry-trello" class="btn small">Reintentar</button></details>`:'';
 const buttons=links=>links.map(([url,title])=>outside(url,title)).join('');
 const facts=`<div class="facts"><div><small>Estado</small>${status(t)}</div><div><small>Tipo de acción</small>${esc(modes[t.mode])}</div><div><small>${t.deadlineKind==='official'?'Plazo oficial registrado':t.deadlineKind==='internal'?'Control interno':t.deadlineKind==='historical'?'Fecha histórica':'Fecha por verificar'}</small>${esc(t.deadline&&t.deadline!=='—'?t.deadline:'Sin fecha confirmada')}</div></div>`;
 const workspace=`<details id="brief" ${r.work==='1'?'open':''}><summary>Retomar en ChatGPT</summary><p>Copia esta instrucción en un chat. El tablero no ejecuta acciones.</p><textarea readonly aria-label="Instrucción para retomar">${esc(brief+(sub?'\nUnidad seleccionada: '+sub.title:''))}</textarea><button id="copy" class="btn primary">${icon('copy')} Copiar instrucción</button> <span role="status" id="feedback"></span></details>`;
 const subs=t.subtasks||[],steps=subs.map((s,i)=>zoom('paso-'+(i+1),`<span class="number">${s.done?icon('check'):i+1}</span><span><b>${esc(s.title)}</b><small>${esc(s.status)} · ${esc(modes[s.mode])}</small></span>${icon('chev')}`,'level')).join('');
 const group=t.archived?'Archivo histórico':t.reference?'Coordinación':t.id;
 const related=(t.depends||[]).map(id=>find(id)).filter(Boolean);
 if(t.id==='GA-T-2026-0088'&&!related.some(z=>z.id==='GA-T-2026-0034'))related.push(find('GA-T-2026-0034'));
 const more=related.length?`<h3>Registros relacionados</h3>${related.map(x=>link(rowLink(x,base),esc(x.title)+' →','ext')).join('')}`:'';
 const attachments=`<h2>Productos</h2>${docs.length?buttons(docs):'<p>Sin producto enlazado en este corte. Consulta el registro de origen.</p>'}<h2>Evidencias</h2>${buttons(proof)}<p class="quiet">Los originales conservan sus permisos. Una preparación privada requiere validación antes de incorporarse.</p>${card}`;
 const date=t.checkedAt||data.coverage.sources.find(s=>s.id===(t.archived?'archivo':t.area?'dimao':t.line))?.checkedAt;
 const head=`<div class="heading"><div><div class="over">${esc(group)} · ${esc(t.priority||'Sin prioridad consignada')} · ${fmt(date)}</div><h1>${esc(t.title)}</h1></div></div>`;
 if(sub||focus==='docs'){
  path.push([sub?'Subtarea '+focus.slice(5):'Productos y evidencias',r]);
  return trail(path,back)+`<div class="heading"><div><div class="over">${esc(t.id)} · ${sub?'Subtarea '+focus.slice(5):'Detalle de tarea'}</div><h1>${esc(sub?.title||t.title)}</h1></div></div><section class="split"><div class="panel">${sub?`<h2>${esc(sub.status)}</h2><p>${esc(modes[sub.mode])}</p><h3>Tarea de origen</h3>${link(base,esc(t.title),'plain')}<p>Los enlaces de productos y evidencias corresponden a la tarea completa.</p>`:`<h2>${action}</h2><p>${esc(t.next)}</p>`}${workspace}</div><aside class="panel">${attachments}</aside></section>`;
 }
 return trail(path,back)+head+`<section class="split"><div>
 <section class="panel"><h2>${action}</h2><p class="next">${esc(t.next)}</p>${facts}${workspace}</section>
 <div class="panel"><h2>Subtareas · ${subs.length||'sin detalle público'}</h2>${steps||'<p>Consulta el expediente y la tarjeta para comprobar si hay más pasos documentados.</p>'}${more}</div></div>
 <aside><section class="panel">${attachments}${zoom('docs','Ampliar productos y evidencias '+icon('plus',15),'plain')}</section>
 <details class="panel"><summary>Objetivo y contexto</summary><p>${esc(taskGoal(t).text)}</p><p>${esc(activityGoals[t.activity])}</p><p>${esc(ctx.subline?.goal||lineGoals[t.line]?.outcome)}</p><small>Orientación de lectura · comprobar en origen.</small></details></aside></section>`;
}

function sources(){
 return trail([['Ámbitos',home],['Fuentes y cortes']])+`<div class="heading"><div><h1>Fuentes y cortes</h1><p>Este tablero muestra una selección pública revisada. Consulta el expediente para validar cambios posteriores.</p></div></div>
 <div class="chips">${link(tasks,inv.current.length+' registros de cartera','chip')}${link({...tasks,universe:'references'},inv.references.length+' punteros','chip')}${link({...tasks,universe:'archive'},inv.archive.length+' en archivo','chip')}</div>
 <section class="panel"><h2>Última revisión por origen</h2>${data.coverage.sources.map(x=>`<div class="source"><b>${esc(x.label)}</b><span>${fmt(x.checkedAt)}</span><span>${x.sourceCount==null?'Sin inventario':x.projectedCount+' / '+x.sourceCount}</span>${outside(x.url,'Consultar','plain')}</div>`).join('')}</section>
 <details class="panel"><summary>Qué cuentan las cifras</summary><p>Las tarjetas agrupan registros de distinta naturaleza. El cierre describe el alcance de la ficha. Los punteros de coordinación y el archivo se consultan por separado. Una fecha vencida o una prioridad P0 requieren revisar el contexto antes de concluir que existe incumplimiento.</p><p>Los objetivos y las sublíneas sirven para orientarte. Las decisiones se registran en cada origen. El acceso a GitHub, Trello y a los archivos depende de tu sesión en esos servicios.</p></details>`
}
function mapView(r){
 return trail([['Ámbitos',home],['Mapa']])+`<div class="heading"><div><h1>Mapa de mis ámbitos</h1><p>Abre un ámbito y después una línea. Usa + y − para ajustar la vista.</p></div>${link({...r,view:r.line?'linea':'tareas'},'Ver selección en lista','btn')}</div>${filterTags(r)}<div class="panel">${r.line?'<label><input type="checkbox" id="show-dependencies" checked> Mostrar dependencias</label>':''}<div id="graph"></div></div>`
}
let actoresDatos=null,actoresGrupo='',actoresBusqueda='',actoresPagina=0,actorId='';
const acNormal=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function equipos(){
 return trail([['Ámbitos',home],['Laboral e institucional',{view:'recorrido',scope:'laboral'}],['Equipos']])+`<div class="heading"><div><div class="over">Laboral e institucional</div><h1>Mapa de actores</h1><p>Explora personas e instituciones relacionadas con el trabajo ambiental.</p></div></div>
 <section class="panel"><p>Selecciona una institución y luego una persona. La cercanía visual agrupa por institución y no mide frecuencia, jerarquía ni intensidad de la relación.</p>
 <div id="actores"><p>Cargando mapa…</p></div>
 <p><small>Base de trabajo con corte al 21 de diciembre de 2026. Las funciones y adscripciones que indican revisión deben confirmarse. Las actualizaciones de la planilla no son automáticas.</small></p></section>`;
}
function montarActores(){
 const host=el('actores');if(!host)return;
 if(!actoresDatos){fetch('./actores.json?v=1',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(x=>{actoresDatos=x.personas;montarActores()}).catch(()=>{if(el('actores'))el('actores').innerHTML='<p>No fue posible cargar la base de actores.</p>'});return}
 let arr=actoresDatos.filter(p=>!actoresBusqueda||acNormal([p.nombre,p.institucion,p.unidad,p.funcion,p.area_relacion].join(' ')).includes(acNormal(actoresBusqueda)));
 const grupos=[...new Set(actoresDatos.map(p=>p.institucion||'Por confirmar'))].sort((a,b)=>a.localeCompare(b,'es'));
 if(actoresGrupo)arr=arr.filter(p=>(p.institucion||'Por confirmar')===actoresGrupo);
 let totalPages=Math.max(1,Math.ceil(arr.length/24));actoresPagina=Math.min(actoresPagina,totalPages-1);
 let shown=arr.slice(actoresPagina*24,(actoresPagina+1)*24), selected=arr.find(p=>p.id===actorId);
 const nodes=shown.map((p,i)=>{let ring=i<8?1:i<24?2:3, n=ring===1?8:16, pos=ring===1?i:i-8, angle=2*Math.PI*pos/n-Math.PI/2, x=430+Math.cos(angle)*(ring===1?140:280),y=330+Math.sin(angle)*(ring===1?105:230);
 return `<g class="actor-node" role="button" tabindex="0" data-actor="${esc(p.id)}" aria-label="Ver ${esc(p.nombre)}"><circle cx="${x}" cy="${y}" r="14" fill="${p.id===actorId?'#dc8b34':'#4b8b79'}"/><text x="${x}" y="${y+28}" text-anchor="middle" font-size="12" fill="#173d39">${esc(p.nombre.split(' ').slice(0,2).join(' '))}</text></g>`}).join('');
 const links=shown.map((p,i)=>{let ring=i<8?1:2,n=ring===1?8:16,pos=ring===1?i:i-8,angle=2*Math.PI*pos/n-Math.PI/2,x=430+Math.cos(angle)*(ring===1?140:280),y=330+Math.sin(angle)*(ring===1?105:230);return `<line x1="430" y1="330" x2="${x}" y2="${y}" stroke="#c9ddd5" stroke-width="1.5"/>`}).join('');
 host.innerHTML=`<div class="chips"><label>Institución <select id="actor-grupo"><option value="">Todas las instituciones</option>${grupos.map(g=>`<option value="${esc(g)}" ${actoresGrupo===g?'selected':''}>${esc(g)}</option>`).join('')}</select></label> <label>Buscar <input id="actor-buscar" type="search" value="${esc(actoresBusqueda)}" placeholder="Nombre, función o tema"></label> <button class="btn" id="actor-limpiar">Limpiar</button></div>
 <p>${arr.length} personas encontradas · vista ${actoresPagina+1} de ${totalPages}</p>
 <svg viewBox="0 0 860 660" role="img" aria-label="Mapa de actores por institución" style="width:100%;max-height:660px;background:#f4f9f6;border-radius:14px">${links}<circle cx="430" cy="330" r="48" fill="#174e45"/><text x="430" y="326" text-anchor="middle" fill="white" font-size="13">${esc(actoresGrupo||'Gestión')}</text><text x="430" y="344" text-anchor="middle" fill="white" font-size="12">${actoresGrupo?'Institución':'Ambiental'}</text>${nodes}</svg>
 <div class="chips"><button class="btn" id="actor-prev" ${actoresPagina===0?'disabled':''}>Anterior</button><button class="btn" id="actor-next" ${actoresPagina>=totalPages-1?'disabled':''}>Siguientes personas</button></div>
 <div class="panel" aria-live="polite">${selected?`<h2>${esc(selected.nombre)}</h2><p><b>Institución</b> · ${esc(selected.institucion||'Por confirmar')}<br><b>Unidad</b> · ${esc(selected.unidad||'Por confirmar')}<br><b>Función</b> · ${esc(selected.funcion||'Por confirmar')}<br><b>Área de relación</b> · ${esc(selected.area_relacion||'Por confirmar')}<br><b>Estado</b> · ${esc(selected.estado||'Por revisar')}</p>`:'<h2>Selecciona una persona</h2><p>Su ficha aparecerá aquí. También puedes buscar por área o filtrar por institución.</p>'}</div>`;
 el('actor-grupo').onchange=e=>{actoresGrupo=e.target.value;actoresPagina=0;actorId='';montarActores()};
 el('actor-buscar').onchange=e=>{actoresBusqueda=e.target.value.trim();actoresPagina=0;actorId='';montarActores()};
 el('actor-buscar').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();actoresBusqueda=e.target.value.trim();actoresPagina=0;actorId='';montarActores()}};
 el('actor-limpiar').onclick=()=>{actoresGrupo='';actoresBusqueda='';actoresPagina=0;actorId='';montarActores()};
 el('actor-prev').onclick=()=>{actoresPagina--;actorId='';montarActores()};
 el('actor-next').onclick=()=>{actoresPagina++;actorId='';montarActores()};
 host.querySelectorAll('[data-actor]').forEach(n=>{let f=()=>{actorId=n.dataset.actor;montarActores()};n.addEventListener('click',f);n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
}
function asistencia(){
 return trail([['Ámbitos',home],['Laboral e institucional',{view:'recorrido',scope:'laboral'}],['Asistencia']])+`<div class="heading"><div><div class="over">Laboral e institucional</div><h1>Asistencia</h1><p>Consulta los registros y sus respaldos en la cuenta autorizada.</p></div></div><div class="chips"><a class="btn primary" href="https://drive.google.com/drive/u/0/search?q=Registro%20de%20asistencia" target="_blank" rel="noopener noreferrer">Buscar registro en Drive</a><a class="btn" href="https://mail.google.com/mail/u/0/#search/from%3Aenviomarcaciones%40mg.bionicvision.cl" target="_blank" rel="noopener noreferrer">Consultar avisos del reloj</a></div><p>Selecciona la cuenta de Google con acceso a los antecedentes. La información privada se conserva en Drive y Gmail.</p>`;
}
function page(r){
 if(r.view==='general')return Object.keys(keep(r)).length||r.scope||r.area||r.activity||r.subline?listing({...r,view:'tareas'}):landing();
 if(r.view==='jornada')return day();
 if(r.view==='equipos')return equipos();
 if(r.view==='asistencia')return asistencia();
 if(r.view==='recorrido')return explore(r);
 if(['tarea','tarjeta'].includes(r.view))return detail(r);
 if(['linea','tareas'].includes(r.view))return listing(r);
 if(r.view==='mapa')return mapView(r);
 if(r.view==='fuentes')return sources();
 return nothing('Enlace no disponible');
}
function init(d){data=d;items=allItems(data,true);inv=inventory(data)}
function go(r){location.hash=routeURL(r)}
const saved=new Map();
function render(){
 const r=parseRoute(location.hash,data),target=el('contenido');
 target.innerHTML=page(r);
 if(r.view==='equipos')montarActores();
 document.title=target.querySelector('.hero')?'Memoria de trabajo de '+owner:(target.querySelector('h1')?.textContent||'Panorama')+' · Memoria de trabajo';
 el('version').textContent='Memoria de trabajo · 2.1.4 · Datos '+data.release;
 el('query').value=r.q||'';
 for(const id of ['home','tasks'])el(id).removeAttribute('aria-current');
 el(['linea','tareas','tarea','tarjeta'].includes(r.view)?'tasks':'home').setAttribute('aria-current','page');
 const form=el('filters');
 if(form)form.onsubmit=e=>{e.preventDefault();go({...r,...Object.fromEntries(new FormData(form)),page:''})};
 if(el('graph'))mountGraph(el('graph'),data,r,go,saved);
 if(el('reader'))el('reader').addEventListener('toggle',()=>{if(el('reader')?.open&&!el('reader').dataset.loaded){el('reader').dataset.loaded='1';loadTrello()}});
 if(el('copy'))el('copy').onclick=async()=>{
  const area=el('brief').querySelector('textarea'),feedback=el('feedback');
  try{await navigator.clipboard.writeText(area.value);feedback.textContent='Instrucción copiada'}catch{area.select();feedback.textContent='Texto seleccionado. Usa Copiar.'}
 };
 target.focus({preventScroll:true});
 const pos=saved.get(location.hash);
 window.scrollTo(0,typeof pos==='number'?pos:0);
 if(r.work==='1')el('brief')?.scrollIntoView();
}
function start(d){
 init(d);
 history.scrollRestoration='manual';
 document.querySelector('.skip').addEventListener('click',event=>{
  event.preventDefault();
  el('contenido').focus();
 });
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash&&a.origin===location.origin)saved.set(location.hash,scrollY)});
 window.addEventListener('hashchange',render);
 el('search').onsubmit=e=>{e.preventDefault();const q=el('query').value.trim();go(q?{...tasks,q,universe:'all'}:tasks)};
 document.addEventListener('keydown',e=>{
 if(e.target.closest('input,select,textarea,button')||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='/'){e.preventDefault();el('query').focus();el('query').select()}
 if(e.key==='Escape')document.querySelector('.zoom .btn')?.click()
 });
 render()
}
if(typeof document!=='undefined')fetch('./snapshot.json?v=1.2.0',{cache:'no-cache'}).then(res=>{
 if(!res.ok)throw Error('Datos no disponibles');
 return res.json()
}).then(start).catch(e=>{console.error(e);el('contenido').innerHTML='<h1>No se pudo cargar la vista</h1><a class="btn" href="./">Volver a intentar</a>'});
export {page,init};
const $=s=>document.querySelector(s);

let trelloPromise;
function trelloScript(){if(window.TrelloCards)return Promise.resolve();if(!trelloPromise)trelloPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://p.trellocdn.com/embed.min.js';s.onload=resolve;s.onerror=()=>{trelloPromise=undefined;s.remove();reject(Error('El lector de Trello no pudo cargarse.'));};document.head.append(s);});return trelloPromise;}
function loadTrello(){const host=$('#trello-reader');if(!host)return;const show=async()=>{const status=$('#trello-status');host.replaceChildren();status.textContent='Solicitando el lector oficial de Trello…';try{await trelloScript();if(!host.isConnected)return;window.TrelloCards.create('https://trello.com/c/'+host.dataset.card,host,{compact:false,onLoad:()=>{if(status.isConnected)status.textContent='Lector cargado. La lectura efectiva y los permisos se resuelven dentro de Trello.';}});setTimeout(()=>{if(status.isConnected&&status.textContent==='Solicitando el lector oficial de Trello…')status.textContent='No se pudo confirmar la lectura integrada. Puedes abrir la tarjeta en Trello y regresar a esta misma selección.';},8000);}catch(e){if(status.isConnected)status.textContent=e.message+' Conservas el acceso a la ficha y al vínculo original.';}};$('#read-trello')?.addEventListener('click',show);$('#retry-trello')?.addEventListener('click',show);show();}
