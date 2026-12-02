# Diseño de navegación · 01-12-2026

## Problema observado

La ruta real de la versión `37ac01b7631cd60f10944b272a45a9dfd45d860c` fue `En espera (23) → Residuos (5) → desplegable de 28 → CARTERA.md`. El filtro se perdía al seleccionar la línea. El documento era un paso obligatorio y, en el navegador de prueba sin sesión GitHub, terminaba en 404 privado. Al volver se perdía la selección de espera. El «mapa» consistía en desplegables sin nodos ni relaciones.

El antiguo lector de Trello estaba aislado dentro de un `srcdoc` con sandbox, que añadía otra frontera de origen. Esto puede interferir con la sesión; no se presenta como causa probada de todos los fallos de Trello.

## Decisiones

| Vista | Decisión que facilita | Navegación |
|---|---|---|
| General | Qué atender y en qué línea se concentra el volumen | Indicadores y segmentos llevan a registros con filtros combinados |
| Resultados | Qué registros explican exactamente la selección | Código y descripción juntos, acción y modalidad visibles |
| Línea | Qué propósito, actividades y volumen tiene ese trabajo | URL propia, filtros y actividades sin salir del tablero |
| Mapa SVG | Cómo pertenece cada tarea al ámbito, línea y actividad | Nodos enlazables; acercamiento, desplazamiento, niveles y vuelta |
| Ficha | Qué hacer ahora, qué falta y qué requiere una persona | Próxima acción, subtareas, plazo, alcance, dependencias y Trello |
| Fuentes | Cómo interpretar el indicador y su cobertura | Versiones y reglas fuera del recorrido habitual |

Los seis ámbitos mantienen separación. DIMAO pertenece a laboral e institucional. Los 16 punteros de coordinación tienen universo separado, evitando contarlos como trabajo nuevo. La espera es un estado y no una sexta modalidad de próxima acción.

Los segmentos excluyentes son cierre, en curso/revisión y otros estados. Abordado comprende los dos primeros. Las cifras reflejan registros, no esfuerzo; no se estima tiempo. La falta de base de cierre se conserva como desconocida: 10/131 y 9 sin base. Los plazos oficiales de GA-T-0002, 0013, 0080 y 0089 fueron contrastados con su expediente (solo lectura); fechas históricas o internas no se elevan a obligación. Vigencia y cumplimiento siguen por verificar. Un plazo transcurrido no prueba incumplimiento.

El lienzo ocupa el ancho disponible, con controles fuera de los nodos; en pantalla estrecha la jerarquía se ordena en una columna. Los nodos de pertenencia son una clasificación editorial de la proyección canónica. Las dependencias discontinuas proceden exclusivamente de `depends` documentado (ICAL e I+D); no se crean dependencias entre ámbitos, equipos o tareas por proximidad visual. El mapa también ofrece los mismos registros en una lista legible.

## Estado de navegación

Rutas mediante fragmento, compatibles con GitHub Pages sin reglas de servidor: `#/general`, `#/tareas`, `#/linea/ga-residuos`, `#/mapa/ga-residuos`, `#/tarea/GA-T-2026-0087?line=ga-residuos&status=waiting`.

Los parámetros combinan ámbito, estado, modalidad, métrica, actividad y búsqueda por intersección. `history.state` conserva desplazamiento y foco; cada entrada tiene su vista de procedencia. El mapa conserva encuadre en memoria por URL durante la sesión. El botón de vuelta usa el historial; una ficha abierta directamente puede volver a su línea con los filtros de su URL. La navegación no depende de abrir Markdown ni de descargar/cargar archivos.

## Investigación aplicada

- [Shneiderman, The Eyes Have It, 1996, fuente del autor](https://www.cs.umd.edu/~ben/papers/Shneiderman1996eyes.pdf): panorama, zoom, filtro, detalle bajo demanda e historial. Se implementa una ruta común al gráfico, lista y mapa, en lugar de sistemas de navegación paralelos.
- [Nielsen Norman Group, Breadcrumbs: 11 Design Guidelines](https://www.nngroup.com/articles/breadcrumbs/): jerarquía visible y orientación también al entrar por enlaces profundos. El rastro es desplazable en pantalla estrecha y no reduce el tamaño del texto.
- [Atlassian, Embedding Cards](https://developer.atlassian.com/cloud/trello/guides/embedding/embedding-cards/): usar el componente oficial y `TrelloCards.create` al abrir una ficha. La tarjeta se solicita al proveedor, sin copiar su contenido al repositorio.
- [Atlassian, Card Components](https://developer.atlassian.com/cloud/trello/guides/components/card-components/): el embed depende de la sesión del visitante en Trello. El componente nativo alternativo requeriría obtener los datos por API; no proporciona por sí mismo acceso privado.
- [Atlassian, Authorization](https://developer.atlassian.com/cloud/trello/guides/rest-api/authorization/): el acceso API exige autorización propia y los tokens deben mantenerse secretos. La sesión del conector de ChatGPT no se transfiere a Pages. No se pide al usuario copiar tokens ni se incorporan credenciales.
- [GitHub, What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages): alojamiento estático. No se presenta como backend privado ni como puente automático entre sesiones.

Consulta realizada el 01-12-2026. El diseño se mostró en el chat antes de modificar código, mediante un mapa de pantallas y un boceto de portada con profundización.

## Privacidad y publicación

El titular autorizó expresamente en esta sesión la proyección mínima depurada descrita en README y `snapshot.json.publication`. Este permiso prevalece sobre la limitación anterior de agregados para esta entrega. No se publica el JSON privado original, el contenido de Trello, Google Docs/Drive/Gmail, nombres individuales, contactos, domicilios ni afiliaciones individuales. No se modifican permisos ni fuentes privadas.

El lector se integra directamente desde Trello. Su evento `onLoad` solo acredita carga del marco, no autorización ni lectura de la descripción. Si falta sesión o acceso, se mantiene la ficha y el enlace al servicio. Los parámetros heredados de tarjeta solo admiten shortlinks alfanuméricos de ocho caracteres.

## Superficie mínima de mantenimiento

HTML/CSS y módulos JavaScript nativos; SVG sin librerías de grafos ni dependencias de producción. `snapshot.json` es la única proyección de datos desplegada. Los cambios de estado se resuelven en el origen. No se crean proyectos, sitios, automatizaciones ni repositorios adicionales. No hay subida de archivos, credenciales de visitante ni proxy privado.

## Recorrido pedagógico adicional · 02-12-2026

| Nivel | Decisión que permite | Apoyo visible |
|---|---|---|
| Visión global | Qué ámbito explorar | Bienvenida, propósito común y seis ámbitos separados |
| Ámbito | A qué resultado contribuir | Objetivo del ámbito y objetivos de sus líneas |
| Línea | Qué actividad ayuda a ese resultado | Propósito, aporte, volumen registrado y actividades |
| Actividad | Qué tarea preparar | Resultado de la actividad, filtros combinados y acciones reales |
| Tarea | Qué hacer ahora y por qué | Objetivo, siguiente acción, subtareas, cadena de propósitos y ficha Trello |

La inspiración se limita a decisiones de interfaz: orden y sencillez del ambiente, elección autónoma y presentación gradual; panorama antes de los detalles, un ritmo reconocible y vínculo entre comprensión y acción. Se consultaron [AMI, Glossary of Montessori Terms](https://montessori-ami.org/node/2170) y [AWSNA, Accreditation Guide, 2023](https://www.waldorfeducation.org/wp-content/uploads/2024/06/2023AccreditationGuide.pdf). No se afirma aplicar un método educativo acreditado ni demostrar efectos de aprendizaje.

`goals.mjs` deriva orientaciones de la proyección pública existente, sin ampliar categorías de datos. Cada nivel identifica su carácter de orientación; el objetivo de tarea usa el título registrado o una síntesis explícita. Las conexiones representan pertenencia y contribución editorial, no dependencias operativas nuevas ni objetivos institucionales formalmente ratificados. Las fuentes conservan sus metas y competencias.

`guide.mjs` reutiliza `model.mjs`, `snapshot.json`, el historial y la ficha existente. Los parámetros ámbito, línea, actividad, tarea, filtros y `work=1` permiten enlaces profundos y recuperar la preparación al volver. El formulario combina condiciones por intersección. Preparar una instrucción solo revela texto copiable: no abre un chat, ejecuta tareas ni registra avance. Los cierres producen una instrucción de consulta sin reapertura automática.

El recorrido tiene una URL propia y entrada desde la navegación principal, General y la ficha. La versión de interfaz 1.1.0 se distingue de la versión 1.0.3 y el corte de los datos. Se conserva sin cambios la proyección P06 conciliada por otro chat: 44 fichas elaboradas, 0 validadas y siguiente acción humana; no se atribuye este avance al rediseño.

## Modo pedagógico y jerarquía ambiental · 02-12-2026

Se distingue una línea de trabajo de sus sublíneas: `Laboral → Gestión Ambiental (DIMAO) → área temática o gestión transversal → actividad → expediente`. El índice maestro documental, blob `179bed6d0fa7d9d569e857b6741f0a466a5dd421`, aporta el orden 01–11 y GA01–GA07. Los README de las áreas 03 y 04 acreditan propósitos diferentes: seguridad hídrica y uso eficiente del agua frente a eficiencia, renovables y gestión energética. El Plan de Trabajo 2027 V1.0 también distingue agua, energía y movilidad, pero sus diez líneas de reporte son otro universo; no se confunden con las once áreas del índice documental ni con las trece agrupaciones de comparación de la proyección.

`structure.mjs` es una capa de navegación, sin otra proyección de estados. Su tabla de IDs asigna una ubicación principal a cada uno de los 103 expedientes autorizados; el tema de los títulos y actividades publicados fundamenta la adscripción editorial. No se atribuye esta tabla al índice operativo. Una tarea de planificación hídrica puede aparecer en 03 aunque antes se comparase dentro de PAJC; el código conserva su autoridad e identidad. No se crean tareas a partir de documentos, dependencias ni compromisos. GA07 permite hacer visible la clasificación pendiente. Áreas sin expediente vinculado conservan propósito y fuente, sin declarar que no existe actividad municipal.

El modo pedagógico tiene un control explícito de vuelta al panel directo. Sus URLs añaden `area` y `subline`; `group` conserva los ocho expedientes de la agrupación antigua Energía/agua/movilidad al abrir ese enlace histórico. La ficha conserva además su agrupación técnica `line` para volver a la vista anterior. Los filtros siguen por intersección en lista y mapa. La capa de objetivos tiene seis niveles para GA y cinco en los demás proyectos.

No se modifican datos, fuentes privadas, permisos ni automatizaciones. El bloque DIMAO de Fuentes calcula ahora las modalidades desde la proyección para evitar la explicación anterior desfasada (12/38/43 frente al corte vigente 11/38/44). La interfaz 1.2.0 invalida caché de los módulos y mantiene la proyección 1.0.3.

## Corrección de cobertura y frescura · 02-12-2026

El rediseño anterior verificó navegación sobre el corte existente, pero no concilió los cambios posteriores de las fuentes. El dashboard y su cartera intermedia conservaban 103 expedientes, frente a los 119 del origen operativo. La última incorporación de cinco frentes indicaba expresamente que no actualizó ni el dashboard ni la cartera federada. La revisión actual lee los 119 expedientes a un mismo commit, contrasta sus IDs contra índice y árbol, y vuelve a comprobar que no cambiaron antes de publicar.

La autoridad del expediente prevalece sobre un índice atrasado al representar estados: GA-T-0004, 0009, 0063 y 0090 diferían de la proyección. El cierre de 0090 se limita a la gestión inicial registrada. Se conserva la rectificación de Memo379 (0104 cerrado, sin alerta activa). Fechas nuevas o reprogramadas — feria 04-12 y humedales 28-12 — se separan de fechas históricas y eventos; no se infiere incumplimiento. Se actualizan acciones ya preparadas como P02 y el encargo de horas extra sin afirmar implementación.

`coverage` conserva por fuente inventario esperado, versión, consulta y límites. Las versiones individuales permiten reconstruir el corte. El metacanon conserva enrutamiento; los estados se leen de sus autoridades. No se escriben tareas ni contratos privados en este repo. Una referencia personal sin inventario queda sin base de cobertura. El plan político se releyó solo para conciliar sus ocho registros; la salida preserva los títulos depurados y excluye nombres, responsabilidades individuales y detalles de participación.

Las 19 issues formativas fuera de la cartera actual se proyectan en `archive`, con identidad y URL existentes. Mantienen el dato observado de issue abierta, pero su vigencia de ejecución queda por revisar. `allItems(data,true)` permite resolver fichas históricas; `selectItems` excluye archivo del universo por defecto y admite `universe=all` o `archive`. General calcula volumen con carteras, coordinación aparte e histórico aparte. El buscador global consulta los 191 registros de las tres categorías, y sus cifras nunca se presentan como 191 tareas activas.

Se reemplazan cantidades explicativas fijas por cómputos de la proyección. Las pruebas comparan conjuntos de IDs de origen, controlan que ninguna ficha desaparezca por su adscripción editorial, y verifican búsqueda de CERI, un puntero y una issue histórica. Las tareas nuevas se ubican explícitamente en el modo pedagógico; sin encuadre suficiente, GA07 mantiene visible el registro. No se habilita sincronización ni publicación autónoma.
