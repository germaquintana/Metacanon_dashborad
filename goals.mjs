import {environmentalArea} from './structure.mjs?v=1.3.1';
// Orientación editorial derivada exclusivamente de títulos, grupos y acciones de la proyección pública.
// No sustituye objetivos, metas, competencias ni aprobaciones de los orígenes.
export const globalGoal = 'Organizar tus compromisos para decidir con claridad y avanzar hacia resultados verificables, manteniendo el contexto de cada trabajo.';
export const scopeGoals = {
 laboral:'Contribuir al trabajo público con planificación, gestión y respuestas respaldadas por evidencia.',
 personal:'Dar continuidad a tus proyectos personales y comerciales con decisiones y próximos pasos claros.',
 politico:'Dar seguimiento a acuerdos y propuestas en su propio ámbito de participación y responsabilidad.',
 investigacion:'Transformar preguntas en conocimiento útil mediante fuentes, métodos y resultados revisables.',
 formacion:'Desarrollar capacidades para aprender, practicar y utilizar las herramientas con autonomía.',
 transversal:'Hacer que el ecosistema de trabajo ayude a producir resultados, aprender y reducir tareas repetitivas.'
};
export const lineGoals = {
 'ga-clima': {outcome:'Convertir la planificación climática en una cartera de iniciativas preparada para su revisión y puesta en marcha en 2027.',contribution:'Las fichas, los indicadores, los recursos y los acuerdos permiten comprender qué necesita cada iniciativa para avanzar.'},
 'ga-residuos': {outcome:'Ordenar la gestión de residuos y reciclaje con datos, servicios y respaldos verificables.',contribution:'La coordinación de servicios, la revisión de información y los instrumentos de gestión ayudan a sostener decisiones ambientales y darles seguimiento.'},
 'ga-energia-agua': {outcome:'Usar información verificable para cuidar los recursos y orientar el trabajo de energía, agua y movilidad.',contribution:'Conocer suministros, consumos y antecedentes permite comparar alternativas y preparar las actuaciones que requieren las personas responsables.'},
 'ga-territorio': {outcome:'Vincular el conocimiento del territorio con la educación ambiental, la participación y la planificación de proyectos.',contribution:'Los datos territoriales, las actividades educativas y la revisión de iniciativas acercan la gestión ambiental a las necesidades registradas.'},
 'ga-control': {outcome:'Atender obligaciones y solicitudes con respuestas respaldadas, trazables y revisadas por quien corresponde.',contribution:'Los antecedentes y verificaciones ayudan a preparar respuestas y acreditar actuaciones, manteniendo los permisos y competencias de cada fuente.'},
 'ga-gestion': {outcome:'Facilitar el trabajo municipal con procedimientos, recursos y coordinación claros.',contribution:'Ordenar el trabajo interno crea condiciones para que las demás líneas puedan avanzar y conservar su evidencia.'},
 congreso:{outcome:'Transformar los aportes barriales en informes y materiales comprensibles para la revisión y las decisiones territoriales.',contribution:'La revisión de aportes, fuentes y visualizadores permite conservar el vínculo entre una conclusión y el registro que la sostiene.'},
 ical:{outcome:'Convertir preguntas en investigación aplicada con fuentes, métodos y productos sujetos a revisión.',contribution:'Acordar el alcance, cuidar las fuentes y preparar productos crea condiciones para investigar con trazabilidad.'},
 tecnica:{outcome:'Mejorar las herramientas del ecosistema mediante pruebas y resultados reproducibles.',contribution:'La evaluación permite decidir qué herramienta o ajuste aporta valor antes de incorporarlo al trabajo habitual.'},
 formacion:{outcome:'Desarrollar capacidades para utilizar las herramientas con autonomía y aprender mediante la práctica.',contribution:'Los materiales, ejercicios y acompañamientos permiten pasar de conocer una herramienta a utilizarla y revisar sus resultados.'},
 celula:{outcome:'Dar seguimiento a acuerdos y propuestas, respetando las autorizaciones y responsabilidades de este ámbito.',contribution:'Una coordinación y un archivo comprensibles permiten revisar qué se propuso, qué se acordó y qué queda por definir.'},
 tienda:{outcome:'Organizar la continuidad de los proyectos personales y comerciales a partir de sus fuentes y siguientes decisiones.',contribution:'Este ámbito necesita completar su fuente de seguimiento antes de estimar avance o decidir nuevas actuaciones.'},
 cola:{outcome:'Coordinar qué se puede ejecutar, con qué permiso y qué resultado quedó acreditado.',contribution:'Los punteros ayudan a encontrar trabajo en sus orígenes; se cuentan aparte para no convertir una referencia en una tarea nueva.'}
};
export const activityGoals = {
 'Archivo de preparación del taller':'Consultar los registros históricos y revisar su vigencia antes de reactivar trabajo; la fecha antigua no acredita urgencia actual.',
 'Fichas, alineamiento e indicadores':'Dar a las iniciativas una descripción comparable, un vínculo con la planificación y criterios para observar sus resultados.',
 'Compras, financiamiento y presupuesto':'Preparar los antecedentes de recursos y necesidades que permitan revisar la viabilidad de las iniciativas.',
 'Gobernanza, operación y revisión':'Definir y revisar acuerdos, responsabilidades y condiciones para organizar la ejecución.',
 'Pilotos y preinversión':'Preparar alternativas y antecedentes que ayuden a decidir qué pilotos o proyectos pueden desarrollarse.',
 'Reciclaje municipal, establecimientos y comunidad':'Coordinar y verificar las condiciones prácticas de los servicios e iniciativas de reciclaje.',
 'SINADER y RETC':'Ordenar información y respaldos para revisar reportes y actuaciones que requieren usuarios habilitados.',
 'Regulación, planificación y valorización':'Preparar instrumentos y evidencia para orientar la gestión y valorización de residuos.',
 'Gestión energética':'Revisar antecedentes de energía, suministros y reportes para orientar la siguiente actuación competente.',
 'Movilidad y electromovilidad':'Reunir y revisar información que permita preparar iniciativas y respuestas sobre movilidad.',
 'Gestión hídrica y suministros':'Comprender consumos, costos y condiciones de suministro para revisar alternativas de gestión del agua.',
 'Educación, participación y articulación':'Preparar y verificar actividades que conecten la gestión ambiental con la comunidad y sus organizaciones.',
 'Planificación territorial y proyectos':'Revisar iniciativas y sus antecedentes para relacionarlas con la planificación del territorio.',
 'Arbolado, humedales y clima urbano':'Organizar evidencia sobre el entorno urbano para revisar necesidades, proyectos y medidas ambientales.',
 'Obligaciones, transparencia y remisiones':'Preparar y verificar antecedentes de solicitudes, respuestas y remisiones institucionales.',
 'Atención, OIRS y lobby':'Comprender la solicitud recibida y preparar la respuesta o actuación que corresponde a la unidad competente.',
 'Auditoría, PLADECO y protección de datos':'Revisar evidencia y controles para sostener la planificación y proteger el uso de la información.',
 'Capacidad, gestión presupuestaria y operación':'Organizar procedimientos, recursos y respaldos que faciliten la operación interna.',
 'Coordinación interna':'Relacionar fuentes, personas responsables y procedimientos para dar continuidad al trabajo.',
 'Producción y revisión territorial':'Convertir los aportes de cada territorio en materiales revisables y vinculados a sus fuentes.',
 'Visualizadores':'Facilitar la exploración de información territorial y comprobar la coherencia de sus vistas.',
 'Fuentes e informes':'Conservar y revisar los respaldos que permiten reconstruir informes y conclusiones.',
 'Gobernanza y custodia':'Acordar el alcance de la investigación y las condiciones para utilizar y conservar sus fuentes.',
 'Infraestructura y control':'Preparar y comprobar los medios que permiten desarrollar la investigación con continuidad.',
 'Cartera 2027':'Revisar qué trabajos se proponen y qué acuerdos hacen falta para organizarlos.',
 'Investigación aplicada':'Preparar un método y un producto de investigación que puedan ser revisados.',
 'Financiamiento':'Identificar oportunidades verificables para evaluar el sostenimiento del trabajo propuesto.',
 'Formación y vinculación':'Preparar propuestas para compartir capacidades y vincular el trabajo con sus destinatarios.',
 'Ingeniería y evaluación':'Comparar métodos y resultados para mejorar el funcionamiento del ecosistema.',
 'Radar y revisión':'Revisar oportunidades y aprendizajes para elegir qué merece una prueba o una decisión.',
 'Seguridad y gobernanza':'Comprobar riesgos, dependencias y condiciones de uso antes de incorporar herramientas.',
 'Manual y ejercicios':'Convertir una explicación en materiales y ejercicios que permitan practicar.',
 'Acompañamiento y evaluación':'Revisar la experiencia de aprendizaje y orientar los apoyos que faltan.',
 'Acuerdos y coordinación':'Precisar acuerdos, tareas y responsabilidades para dar continuidad al trabajo de este ámbito.',
 'Propuestas de actividad':'Revisar la finalidad y las condiciones de las actividades antes de decidir su realización.',
 'Archivo y seguimiento':'Conservar antecedentes y verificar qué acuerdos cuentan con evidencia y cuáles necesitan revisión.',
 'Comercio y proyectos personales':'Precisar la fuente de seguimiento y la siguiente decisión sobre los proyectos registrados.',
 'Despacho y selección':'Localizar una unidad de trabajo y comprobar su elegibilidad en la fuente competente.',
 'Evidencia cerrada':'Conservar y consultar resultados ya registrados sin convertirlos en nuevas tareas.',
 'Intervención humana':'Hacer visible la decisión o actuación que requiere una persona antes de continuar.'
};
const taskOutcomes={
 'GA-T-2026-0033':'Contar con las 44 fichas técnicas PAJC preparadas para su revisión técnica y presupuestaria.',
 'GA-T-2026-0032':'Disponer de una línea base comunal y municipal que permita situar la planificación de 2027.',
 'GA-T-2026-0061':'Relacionar las iniciativas PAJC con los instrumentos de planificación mediante correspondencias y brechas respaldadas.',
 'GA-T-2026-0045':'Preparar un esquema de seguimiento con indicadores, fuentes y definiciones para su revisión.',
 'GA-T-2026-0034':'Ordenar las familias de necesidades de la cartera para su revisión; las decisiones de compra conservan su validación competente.',
 'GA-T-2026-0028':'Preparar y probar un flujo digital de constancias de horas extra, conservando la intervención humana en los documentos reales.',
 'GA-T-2026-0074':'Comprobar la coherencia de la versión del Censo Arbóreo y sus datos agregados antes de tomar decisiones de actualización.',
 'GA-T-2026-0008':'Revisar antecedentes energéticos y reportes para acreditar la actuación que corresponda con intervención humana.',
 'GA-T-2026-0094':'Preparar y revisar el informe mensual, distinguiendo la producción editorial de la validación y declaración de datos.',
 'CB-INFO-15UV-2026':'Disponer de las infografías territoriales para revisión, con respaldo y trazabilidad a sus fuentes.'
};
export function taskGoal(task){
 if(task.status==='unknown')return {text:'Precisar el resultado que se busca y la fuente de seguimiento antes de evaluar su avance.',basis:'needs_definition',formal:false};
 return {text:taskOutcomes[task.id]||task.title.replace(/^#\d+\s*/,''),basis:taskOutcomes[task.id]?'editorial_summary':'registered_title',formal:false};
}
export function objectiveChain(data,ctx){
 const list=[{level:'Visión global',title:'Memoria de trabajo',text:globalGoal,basis:'editorial_summary'}];
 if(ctx.scope)list.push({level:'Ámbito',title:ctx.scope.title,text:scopeGoals[ctx.scope.id],basis:'editorial_summary'});
 if(ctx.area)list.push({level:'Línea laboral',title:environmentalArea.title,text:environmentalArea.goal,basis:'editorial_summary'});
 if(ctx.subline)list.push({level:'Sublínea',title:ctx.subline.id+' · '+ctx.subline.title,text:ctx.subline.goal,basis:'editorial_summary'});
 if(ctx.line&&!ctx.area)list.push({level:'Línea',title:ctx.line.title,text:lineGoals[ctx.line.id]?.outcome||'Objetivo de orientación por precisar.',basis:'editorial_summary'});
 if(ctx.activity)list.push({level:'Actividad',title:ctx.activity,text:activityGoals[ctx.activity]||'Resultado de esta actividad por precisar.',basis:'editorial_summary'});
 if(ctx.task)list.push({level:'Tarea',title:ctx.task.id,text:taskGoal(ctx.task).text,basis:taskGoal(ctx.task).basis});
 return list;
}
