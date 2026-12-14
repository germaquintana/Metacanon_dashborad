import {taskPlacement} from './structure.mjs?v=1.4.0';
export const statuses = {active:'En curso',review:'En revisión',waiting:'En espera',planned:'Planificada',closed:'Cierre registrado',proposal:'Propuesta',recurring:'Recurrente',unknown:'Sin verificar'};
export const modes = {auto:'Preparación automatizable',condition:'Condicionada',human:'Humana',unknown:'Por evaluar',na:'Sin acción activa'};
export const addressed = t => ['active','review','closed'].includes(t.status);
export function allItems(data,includeArchive=false) {
 const current=data.lines.flatMap(l=>(l.items||[]).map(t=>({...t,...taskPlacement(t),line:l.id,scope:l.scope,reference:!!l.referenceSet,archived:false})));
 return includeArchive?current.concat((data.archive||[]).map(t=>({...t,...taskPlacement(t),reference:false,archived:true}))):current;
}
export function parseRoute(hash, data) {
  const aliases = {archivo:'/tareas?universe=archive',cartera:'/general',mapa:'/mapa',estrategia:'/mapa',ambitos:'/mapa',lector:'/mapa','estrategia-titulo':'/mapa','aprendizaje-titulo':'/fuentes',aprendizaje:'/fuentes',cumplimiento:'/general?metric=deadline',planificacion:'/linea/ga-clima',datos:'/linea/ga-energia-agua',automatizacion:'/linea/cola'};
  let s = (hash || '').replace(/^#/, '');
  if (/^linea-\d+$/.test(s)) s='/linea/'+(data.lines[Number(s.slice(6))-1]?.id || '');
  s=Object.hasOwn(aliases,s)?aliases[s]:s||'/general';
  if(s==='/pedagogico'||s.startsWith('/pedagogico?'))s=s.replace('/pedagogico','/recorrido');
  if(s.startsWith('tarjeta/'))s='/tarjeta/'+s.slice(8);
  const [path,query='']=s.split('?'),p=new URLSearchParams(query),parts=path.split('/').filter(Boolean);
  const state={view:parts[0]||'general',line:parts[0]==='tarea'?'':parts[1]||'',task:parts[1]||''};
  for(const k of ['scope','status','mode','metric','segment','page','activity','q','universe','origin','focus','work','area','subline','group'])if(p.has(k))state[k]=p.get(k);
  if(['tarea','recorrido'].includes(state.view)&&p.has('line'))state.line=p.get('line');
  if(state.view==='recorrido'&&p.has('task'))state.task=p.get('task');
  // Los enlaces antiguos a agrupaciones DIMAO conservan ese conjunto como filtro.
  if(state.view==='recorrido'&&state.line.startsWith('ga-')&&!state.task&&!p.has('area')&&!p.has('subline')){state.group=state.line;state.line='';state.area='gestion-ambiental';}
  return state;
}
export function routeURL(r) {
  const path=r.view==='tarea'?'/tarea/'+encodeURIComponent(r.task):r.view==='linea'?'/linea/'+r.line:r.view==='tarjeta'?'/tarjeta/'+r.task:r.view==='mapa'&&r.line?'/mapa/'+r.line:'/'+(r.view||'general');
  const p=new URLSearchParams();
  for(const k of ['scope','status','mode','metric','segment','page','activity','q','universe','origin','focus','work','area','subline','group'])if(r[k])p.set(k,r[k]);
  if(['tarea','recorrido'].includes(r.view)&&r.line)p.set('line',r.line);
  if(r.view==='recorrido'&&r.task)p.set('task',r.task);
  return '#'+path+(p.size?'?'+p:'');
}
const normalize=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
export function relevance(t,q){
 if(!q)return 0;
 const query=normalize(q),id=normalize(t.id),title=normalize(t.title);
 if(id===query||title===query)return 4;
 if(id.endsWith('-'+query)||title.split(/[^a-z0-9]+/).includes(query))return 3;
 if(title.includes(query)||id.includes(query)||(t.subtasks||[]).some(s=>normalize(s.title).includes(query)))return 2;
 return 1;
}
export function matches(t,r) {
  if(r.universe==='archive'&&!t.archived)return false;
  if(r.area||r.subline){const p=taskPlacement(t);if(r.area&&p.area!==r.area)return false;if(r.subline&&p.subline!==r.subline)return false;}
  if(r.group&&t.line!==r.group)return false;
  if(r.line&&t.line!==r.line)return false;
  if(r.scope&&t.scope!==r.scope)return false;
  if(r.status&&t.status!==r.status)return false;
  if(r.mode&&t.mode!==r.mode)return false;
  if(r.activity&&t.activity!==r.activity)return false;
  if(r.metric==='steps'&&!t.subtasks?.length)return false;
  if(r.q&&!normalize(`${t.id} ${t.title} ${t.next} ${t.activity} ${(t.subtasks||[]).map(x=>x.title).join(' ')}`).includes(normalize(r.q)))return false;
  if(r.segment==='closed'&&t.status!=='closed')return false;
  if(r.segment==='active'&&!['active','review'].includes(t.status))return false;
  if(r.segment==='addressed'&&!addressed(t))return false;
  if(r.segment==='unaddressed'&&addressed(t))return false;
  if(r.metric==='p0'&&(!t.id.startsWith('GA-T-')||t.priority!=='P0'||t.status==='closed'))return false;
  if(r.metric==='dimao'&&!t.id.startsWith('GA-T-'))return false;
  if(r.metric==='addressed'&&!addressed(t))return false;
  if(r.metric==='active'&&!['active','review'].includes(t.status))return false;
  if(r.metric==='deadline'&&(t.deadlineKind!=='official'||t.status==='closed'))return false;
  if(r.metric==='unaddressed'&&addressed(t))return false;
  if(r.metric==='uncertain'&&!['unknown','unverified'].includes(t.deadlineKind))return false;
  return true;
}
export function selectItems(data,r) {
  const line=data.lines.find(l=>l.id===r.line);
  const result=allItems(data,true).filter(t=>(r.universe==='archive'?t.archived:r.universe==='all'?true:!t.archived&&(line?true:(r.universe==='references'||r.scope==='transversal')?t.reference:!t.reference))&&matches(t,r));
  return r.q?result.sort((a,b)=>relevance(b,r.q)-relevance(a,r.q)):result;
}
export function counts(items) {
  return {total:items.length,addressed:items.filter(addressed).length,closed:items.filter(t=>t.status==='closed').length,waiting:items.filter(t=>t.status==='waiting').length,active:items.filter(t=>['active','review'].includes(t.status)).length,modes:Object.fromEntries(Object.keys(modes).map(k=>[k,items.filter(t=>t.mode===k).length]))};
}

export function inventory(data){const all=allItems(data,true);return {current:all.filter(t=>!t.reference&&!t.archived),references:all.filter(t=>t.reference),archive:all.filter(t=>t.archived),all};}
