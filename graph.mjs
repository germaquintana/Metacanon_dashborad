import {environmentalArea as GA} from './structure.mjs?v=1.4.0';
import {routeURL, matches, statuses} from './model.mjs?v=2';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wrap=(s,n=30)=>{const words=s.split(/\s+/),out=[''];for(const w of words){if((out.at(-1)+' '+w).length>n)out.push(w);else out[out.length-1]+=(out.at(-1)?' ':'')+w;}return out;};
export const owner='Germain Quintana';
export const scopeOrder=['laboral','personal','investigacion','formacion','politico','transversal'];
export function graphLayout(data,r,narrow=false) {
 const nodes=[],edges=[];
 const node=(id,label,x,y,kind,href,meta='',w=300)=>{const a={id,label,x,y,kind,href,meta,w,h:kind==='task'?104:86};nodes.push(a);return a;};
 const edge=(a,b,dependency=false)=>edges.push({from:a.id,to:b.id,dependency});
 const line=data.lines.find(l=>l.id===r.line);
 if(line){
   const parent=node('scope',data.scopes.find(s=>s.id===line.scope).title,20,10,'scope',routeURL({...r,view:'mapa',line:'',scope:line.scope}),'Ámbito',narrow?440:320);
   const center=node(line.id,line.title,narrow?20:390,narrow?120:10,'line',routeURL({...r,view:'linea'}),`${line.items.length} ${line.unit}`,narrow?440:520);edge(parent,center);
   const filtered=line.items.filter(t=>matches({...t,line:line.id,scope:line.scope},r));
   const activities=[...new Set(filtered.map(t=>t.activity))];let y=narrow?250:150;
   for(const activity of activities){
     const tasks=filtered.filter(t=>t.activity===activity);
     const group=node('activity:'+activity,activity||'Actividad sin clasificar',20,y,'activity',routeURL({...r,view:'linea',activity}),`${tasks.length} de ${line.items.length} ${line.unit}`,narrow?440:310);edge(center,group);
     for(const [i,t] of tasks.entries()){
       const leaf=node(t.id,t.title,narrow?40:400,y+(narrow?110:0)+i*124,'task',routeURL({...r,view:'tarea',task:t.id,origin:'mapa'}),`${t.id} · ${statuses[t.status]}`,narrow?420:510);edge(group,leaf);
     }
     y+=Math.max(130,tasks.length*124)+(narrow?146:36);
   }
   for(const t of filtered)for(const dep of t.depends||[])if(filtered.some(x=>x.id===dep))edges.push({from:dep,to:t.id,dependency:true});
   return {nodes,edges,width:narrow?500:950,height:Math.max(500,y),level:'Línea · actividades y tareas',title:line.title};
 }
 const scopes=data.scopes.filter(s=>!r.scope||s.id===r.scope);
 const root=node('root',owner,narrow?20:400,0,'root',routeURL({view:'mapa'}),'Metacanon personal',narrow?440:330);
 const list=s=>[...(s.id==='laboral'?[GA]:[]),...data.lines.filter(l=>l.scope===s.id&&l.set!=='dimao')];
 if(!r.scope){
  if(!narrow)root.y=145;
  const ordered=scopeOrder;
  scopes.sort((a,b)=>ordered.indexOf(a.id)-ordered.indexOf(b.id)).forEach((s,i)=>{
   const n=list(s).length;
   const sn=node(s.id,s.title,narrow?20:20+(i%2)*760,narrow?122+i*110:15+Math.floor(i/2)*130,'scope',routeURL({...r,scope:s.id,line:''}),n+(n===1?' línea':' líneas'),narrow?440:330);
   edge(root,sn);
  });
  return {nodes,edges,width:narrow?500:1130,height:narrow?800:415,level:'Mis ámbitos',title:owner};
 }
 if(!scopes.length)return {nodes,edges,width:1130,height:240,level:'Selecciona un ámbito',title:owner};
 const sc=scopes[0],lines=list(sc);
 const sn=node(sc.id,sc.title,narrow?20:400,125,'scope',routeURL({view:'recorrido',scope:sc.id}),'Ámbito',narrow?440:330);
 edge(root,sn);
 lines.forEach((l,i)=>{
  const ga=l.id===GA.id;
  const rows=ga?data.lines.filter(x=>x.set==='dimao').flatMap(x=>x.items.map(t=>({...t,line:x.id,scope:x.scope}))):l.items.map(t=>({...t,line:l.id,scope:l.scope}));
  const total=rows.length,visible=rows.filter(t=>matches(t,r)).length;
  const target=ga?{...r,view:'recorrido',area:GA.id}:{...r,line:l.id};
  const x=narrow?20:lines.length===1?400:200+400*i;
  const count=sc.id==='personal'?'Inventario por verificar':(visible===total?total:visible+' / '+total)+' '+(ga?'expedientes':l.unit);
  const ln=node(l.id,l.shortTitle||l.title,x,narrow?245+116*i:265,'line',routeURL(target),count,narrow?440:330);
  edge(sn,ln);
 });
 return {nodes,edges,width:narrow?500:1130,height:narrow?500:395,level:'Ámbito · líneas',title:sc.title};
}
export function mountGraph(container,data,r,navigate,save) {
 const hostWidth=container.clientWidth||900;
 const layout=graphLayout(data,r,hostWidth<600),byId=new Map(layout.nodes.map(n=>[n.id,n]));
 container.innerHTML=`<div class="graph-toolbar" aria-label="Controles del mapa"><button type="button" data-map="in" aria-label="Acercar mapa">+</button><button type="button" data-map="out" aria-label="Alejar mapa">−</button><button type="button" data-map="fit">Ver conjunto</button><button type="button" data-map="read">Leer nodos</button>${r.line||r.scope?`<a class="button" href="${routeURL({...r,view:'mapa',line:'',scope:r.line?data.lines.find(l=>l.id===r.line)?.scope:''})}">Subir nivel</a>`:''}</div><svg class="graph-canvas" role="group" aria-label="${esc(layout.level)}. Nodos navegables y relaciones de pertenencia."><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#a47832"/></marker></defs><g class="edges"></g><g class="nodes"></g></svg><div class="graph-message">${esc(layout.level)} · Arrastra para explorar. Selecciona un nodo para profundizar.</div>`;
 const svg=container.querySelector('svg');
 const selected=r.focus||r.line||r.scope;
 const connected=new Set([selected,...layout.edges.filter(e=>e.from===selected||e.to===selected).flatMap(e=>[e.from,e.to])]);
 const edgePath=e=>{const a=byId.get(e.from),b=byId.get(e.to);if(!a||!b)return '';if(a.kind==='root'&&b.kind==='scope'&&!r.scope&&hostWidth>=600){
  const left=b.x<a.x,x=a.x+(left?0:a.w),end=b.x+(left?b.w:0),mid=(x+end)/2;
  return `M${x},${a.y+43} C${mid},${a.y+43} ${mid},${b.y+43} ${end},${b.y+43}`;
 }
 if(a.kind==='root'&&b.kind==='scope'&&hostWidth<600&&!r.scope)return `M${a.x},${a.y+43} H0 V${b.y+43} H${b.x}`;
 const x1=a.x+a.w/2,y1=a.y+a.h,x2=b.x+b.w/2,y2=b.y;return `M${x1},${y1} C${x1},${y1+35} ${x2},${y2-35} ${x2},${y2}`;};
 svg.querySelector('.edges').innerHTML=layout.edges.map(e=>`<path class="edge ${e.dependency?'dependency':''}" data-dependency="${e.dependency}" d="${edgePath(e)}" ${e.dependency?'marker-end="url(#arrow)"':''} ${selected&&!connected.has(e.from)&&!connected.has(e.to)?'opacity=".3"':''}/>`).join('');
 svg.querySelector('.nodes').innerHTML=layout.nodes.map(n=>{
   const lines=wrap(n.label,n.kind==='task'?(hostWidth<600?30:45):(hostWidth<600?28:32)).slice(0,2),label=lines.join(' ')!==n.label?lines.slice(0,-1).concat([lines.at(-1)+'…']):lines;
   return `<a class="graph-node ${n.kind} ${n.id===selected?'selected':''}" href="${esc(n.href)}" aria-label="${esc(n.label)} · ${esc(n.meta)}" transform="translate(${n.x},${n.y})"><title>${esc(n.meta+' · '+n.label)}</title><rect width="${n.w}" height="${n.h}" rx="10"/><text x="17" y="27" class="meta">${esc(n.meta)}</text>${label.map((s,i)=>`<text x="17" y="${53+i*21}">${esc(s)}</text>`).join('')}</a>`;
 }).join('');
 const aspect=hostWidth/(svg.clientHeight||640);
 const key='map:'+routeURL(r),cached=save.get(key);let view=cached||{x:-20,y:-25,w:r.line?980:1180,h:(r.line?980:1180)/aspect};
 if(!cached&&!r.line&&hostWidth>=600){
  const width=Math.max(layout.width+40,(layout.height+50)*aspect);
  view={x:(layout.width-width)/2,y:(layout.height-width/aspect)/2,w:width,h:width/aspect};
 }
 if(!cached&&hostWidth<600){view={x:-20,y:-30,w:520,h:520/aspect};}
 const set=()=>{svg.setAttribute('viewBox',`${view.x} ${view.y} ${view.w} ${view.h}`);save.set(key,{...view});};set();
 const zoom=(factor,cx=.5,cy=.5)=>{const nw=Math.max(300,Math.min(4000,view.w*factor)),nh=nw/aspect;view.x+=(view.w-nw)*cx;view.y+=(view.h-nh)*cy;view.w=nw;view.h=nh;set();};
 container.querySelector('[data-map=in]').onclick=()=>zoom(.75);
 container.querySelector('[data-map=out]').onclick=()=>zoom(1.33);
 container.querySelector('[data-map=fit]').onclick=()=>{view={x:-30,y:-25,w:Math.max(layout.width,layout.height*aspect)+50,h:Math.max(layout.width/aspect,layout.height)+50};set();};
 container.querySelector('[data-map=read]').onclick=()=>{view={x:-20,y:-25,w:hostWidth<600?520:r.line?980:1180,h:(hostWidth<600?520:r.line?980:1180)/aspect};set();};
 svg.addEventListener('wheel',e=>{e.preventDefault();const b=svg.getBoundingClientRect();zoom(e.deltaY>0?1.12:.89,(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height);},{passive:false});
 let start=null,moved=false;const points=new Map();let pinch=0;
 svg.addEventListener('pointerdown',e=>{points.set(e.pointerId,[e.clientX,e.clientY]);moved=false;start={x:e.clientX,y:e.clientY,vx:view.x,vy:view.y};if(!e.target.closest('a'))svg.setPointerCapture(e.pointerId);if(points.size===2){const p=[...points.values()];pinch=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);}});
 svg.addEventListener('pointermove',e=>{if(!points.has(e.pointerId))return;points.set(e.pointerId,[e.clientX,e.clientY]);if(points.size===2){const p=[...points.values()],dist=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);if(pinch>0)zoom(pinch/dist);pinch=dist;moved=true;return;}if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)+Math.abs(dy)>8)moved=true;if(moved){view.x=start.vx-dx*view.w/svg.clientWidth;view.y=start.vy-dy*view.h/svg.clientHeight;set();}});
 const end=e=>{points.delete(e.pointerId);start=null;pinch=0;};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
 svg.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false;}});
 const depToggle=document.getElementById('show-dependencies');if(depToggle)depToggle.onchange=()=>svg.querySelectorAll('[data-dependency=true]').forEach(x=>x.style.display=depToggle.checked?'':'none');
}
