// Orden del índice documental; la adscripción de expedientes es editorial para navegar.
// No modifica áreas operativas, permisos, estados ni competencias de los orígenes.
export const environmentalArea={
 id:'gestion-ambiental',title:'Gestión Ambiental (DIMAO)',
 goal:'Articular la planificación, los recursos y la acción ambiental municipal para avanzar con evidencia y coordinación entre sus áreas.',
 source:{url:'https://github.com/germaquintana/gestionambiental_recoleta/blob/main/base_documental/INDICE.md',sha:'179bed6d0fa7d9d569e857b6741f0a466a5dd421',checked:'2026-12-02'}
};
const row=(id,title,file,goal,transversal=false)=>({id,title,file,goal,transversal,url:'https://github.com/germaquintana/gestionambiental_recoleta/blob/main/base_documental/areas/'+file});
export const environmentalSublines=[
 row('01','Justicia Climática y Adaptación','01_justicia_climatica.md','Relacionar la acción climática con equidad territorial, adaptación, participación y protección de las comunidades.'),
 row('02','Basura Cero – Gestión de Residuos','02_basura_cero.md','Ordenar prevención, recolección, valorización y disposición de residuos con planificación y trazabilidad.'),
 row('03','Gestión Hídrica','03_gestion_hidrica.md','Conocer consumos y condiciones de suministro para orientar el uso eficiente del agua, la seguridad hídrica y sus proyectos.'),
 row('04','Gestión Energética','04_gestion_energetica.md','Relacionar consumos, eficiencia, energías renovables y reportabilidad con decisiones respaldadas y seguimiento.'),
 row('05','Ecosistemas y Biodiversidad','05_ecosistemas_biodiversidad.md','Reunir evidencia territorial para orientar conservación, restauración, arbolado e infraestructura verde.'),
 row('06','Uso de suelo y construcción','06_uso_suelo_construccion.md','Comprender cómo la planificación territorial, el suelo y la construcción se relacionan con la habitabilidad y el ambiente.'),
 row('07','Movilidad','07_movilidad.md','Preparar alternativas de movilidad sostenible con antecedentes, coordinación y criterios de seguimiento.'),
 row('08','Educación y sensibilización','08_educacion_sensibilizacion.md','Diseñar experiencias y materiales de educación ambiental y distinguir su preparación, realización y resultados.'),
 row('09','Participación y planificación ciudadana','09_participacion_planificacion.md','Conservar propuestas, acuerdos y seguimiento de la participación y la coordinación comunitaria.'),
 row('10','Institucionalidad y SCAM','10_institucionalidad_scam.md','Comprender competencias, procedimientos y gobernanza ambiental, diferenciando el marco institucional de la certificación SCAM.'),
 row('11','Tenencia responsable de mascotas','11_tenencia_responsable.md','Orientar el conocimiento sobre bienestar animal, cuidado responsable y convivencia, respetando las competencias correspondientes.'),
 row('GA01','Gestión transversal y archivo por año','GA01_gestion_transversal.md','Dar continuidad a la planificación, los reportes, procedimientos y antecedentes que sirven a más de un área.',true),
 row('GA02','Economía Circular','GA02_economia_circular.md','Relacionar prevención, reúso, reparación y circularidad con sus fuentes y con la gestión de residuos, sin duplicar expedientes.',true),
 row('GA03','Denuncias Ambientales','GA03_denuncias.md','Mantener el vínculo entre solicitud o denuncia, antecedentes, respuesta competente y seguimiento.',true),
 row('GA04','Convenios y Eventos','GA04_convenios_eventos.md','Ordenar acuerdos, alianzas y actividades conservando su propósito, fecha y evidencia.',true),
 row('GA05','Traspasos y Antecedentes','GA05_traspasos_antecedentes.md','Preservar el origen y contexto de los antecedentes recibidos antes de reclasificarlos o utilizarlos.',true),
 row('GA06','Postulaciones para Becas y Seminarios','GA06_postulaciones.md','Organizar convocatorias, postulaciones y transferencia de capacidades vinculadas al trabajo municipal.',true),
 row('GA07','Archivo DIMAO – Pendiente de clasificación','GA07_pendiente_clasificacion.md','Aclarar el contexto y la ubicación temática de los registros que todavía no permiten una adscripción precisa.',true)
];
// Una ubicación principal por ID. Referencias temáticas no agregan unidades al total.
// Se utiliza el tema del título/actividad ya publicado; no se atribuye esta tabla al origen.
const groups={
 '01':[13,32,33,34,35,36,37,38,39,41,42,43,44,45,46,48,59,60,61,64,65,66,82,84],
 '02':[2,4,6,7,10,14,18,20,21,25,29,30,31,50,52,55,57,71,72,73,80,81,87,94,98,99,103,114,120],
 '03':[40,76,77,78],
 '04':[3,8,47],
 '05':[74,75,107],
 '06':[],
 '07':[89,97],
 '08':[16,54,56,68,109,121],
 '09':[51,53,62,90,105,112],
 '10':[27,69,79,86,95,104,108,111,118],
 '11':[124],
 'GA01':[1,5,9,11,12,17,19,22,24,26,28,85,88,91,92,96,100,101,102,106,110,113,115,116,117],
 'GA02':[123],
 'GA03':[15,67,70],
 'GA04':[23,63],
 'GA05':[122],
 'GA06':[58,83],
 'GA07':[49,93,119]
};
export const primaryAssignments=Object.fromEntries(Object.entries(groups).flatMap(([s,ids])=>ids.map(n=>['GA-T-2026-'+String(n).padStart(4,'0'),s])));
export function taskPlacement(t){return t.id?.startsWith('GA-T-')?{area:environmentalArea.id,subline:primaryAssignments[t.id]||'GA07'}:{area:'',subline:''};}
export function findSubline(id){return environmentalSublines.find(s=>s.id===id);}
