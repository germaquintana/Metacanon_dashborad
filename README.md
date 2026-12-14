# Memoria de trabajo · panorama y acción

[Abrir el dashboard](https://germaquintana.github.io/Metacanon_dashborad/) · [Modo pedagógico](https://germaquintana.github.io/Metacanon_dashborad/#/recorrido) · [Manual rápido de usuario](https://germaquintana.github.io/Metacanon_dashborad/manual.html)

Interfaz estática en el repositorio público existente, publicada por GitHub Pages desde `main` y `/`. Interfaz 1.4.1 con datos 1.1.2 y revisión incremental DIMAO del 14-12-2026, America/Santiago.

El recorrido es **General → selección combinada → línea → ficha → lector Trello**, con un mapa SVG alternativo de **ámbito → línea → actividad → tarea**. Cada línea y ficha tiene una URL; filtros, búsqueda y actividad viajan en el fragmento. El historial conserva desplazamiento y posición del mapa. Los enlaces históricos `#linea-1` a `#linea-13`, `#mapa`, `#cartera`, `#estrategia`, `#ambitos`, `#aprendizaje` y `#tarjeta/SHORTLINK` se resuelven a las vistas equivalentes.

## Modo pedagógico

La pestaña **Pedagógico** abre una vista identificada como **Modo pedagógico**, con vuelta al panel directo. Conserva la dirección `#/recorrido` y admite `#/pedagogico` como alias. El camino laboral es **Visión global → Laboral → Gestión Ambiental (DIMAO) → sublínea → actividad → tarea**. Congreso Barrial conserva su línea y su autoridad propia. Los otros cinco ámbitos se mantienen separados.

La organización de Gestión Ambiental respeta el índice de `gestionambiental_recoleta/main/base_documental/INDICE.md`, blob `179bed6d0fa7d9d569e857b6741f0a466a5dd421`: **01 Justicia Climática y Adaptación; 02 Basura Cero; 03 Gestión Hídrica; 04 Gestión Energética; 05 Ecosistemas y Biodiversidad; 06 Uso de suelo y construcción; 07 Movilidad; 08 Educación y sensibilización; 09 Participación y planificación ciudadana; 10 Institucionalidad y SCAM; 11 Tenencia responsable**. Después aparecen **GA01–GA07**, con sus nombres documentales. No se fusionan energía y agua.

`structure.mjs` conserva ese orden y una ubicación principal explícita por expediente GA-T. Esta adscripción de navegación es editorial, basada en el tema ya publicado, y no reemplaza la clasificación operativa. Los 124 expedientes DIMAO conciliados se cuentan una vez. Las áreas sin tareas vinculadas se muestran sin atribuir ausencia de actividad o conocimiento. La proyección se concilia por código y versión de origen; la cobertura visible distingue consulta, estado de trabajo y archivos históricos. General y Mapa conservan sus 13 agrupaciones comparativas; la nueva jerarquía es la del modo pedagógico.

`goals.mjs` conserva objetivos orientadores; no acredita metas aprobadas. `guide.mjs` reutiliza datos, filtros e historial. `area`, `subline`, `activity`, `task` y `work=1` viajan en la URL. Un enlace antiguo a una agrupación DIMAO conserva el mismo conjunto con `group` como filtro; no se descarta su selección. La columna de objetivos añade el nivel de sublínea. Preparar o copiar la instrucción no ejecuta la tarea ni registra avance; la ficha completa mantiene Trello y el regreso.

## Datos y acceso

El titular autorizó expresamente el 01-12-2026 una **proyección mínima depurada**: códigos, títulos, agrupaciones, estados, modalidades, próximas acciones y subtareas resumidas, con vínculos Trello acreditados. No se incorporan nombres individuales, domicilios, contactos, comunicaciones, documentos ni datos individuales de participación política. Se conserva el histórico del repositorio. Las fuentes completas mantienen sus permisos.

La proyección de `snapshot.json` usa el índice y las fichas DIMAO de `817a6a65cecc8c373919b65a6b582d676eb074e8` y las referencias de coordinación de la revisión 228. Cualquier diferencia de estado se resuelve en favor del expediente. Las otras líneas conservan la fecha de consulta de cada inventario.

`coverage` conserva la procedencia y el alcance de cada inventario. La referencia personal y comercial carece de inventario verificable. Consultar un registro no acredita trabajo ejecutado. [Ver P0 abiertas de DIMAO](https://germaquintana.github.io/Metacanon_dashborad/#/tareas?metric=p0) · [Ver expedientes](https://germaquintana.github.io/Metacanon_dashborad/#/tareas?metric=dimao).

| Indicador | Revisión verificada | Interpretación |
|---|---:|---|
| Inventario de carteras proyectadas | 161 registros | Unidades distintas por línea; no horas ni esfuerzo |
| Abordados registrados | 107/161 | En curso, revisión o cierre; no ejecución física |
| Cierres registrados | 19/152 con base | 9 registros sin base de avance |
| En espera | 29/161 | Puede coincidir con modalidad humana o condicionada |
| Coordinación aparte | 17 punteros | 9 abordados, 7 cierres, 1 espera; no trabajo nuevo |
| DIMAO | 124/124 expedientes del índice, 16 cierres | Coincidencia exacta de IDs con el origen consultado |
| Archivo histórico | 19 issues formativas | Fuera de la cartera actual; abiertas en GitHub, vigencia por revisar |
| Consulta global | 197 registros | 161 + 17 + 19, presentados con su categoría; no es total de tareas activas |
| Subtareas | 23 | Dentro de sus tareas, sin sumar volumen |

La búsqueda **Buscar en todo el tablero** retira restricciones de línea/ámbito y permite encontrar los tres conjuntos. El archivo conserva sus vínculos e identidades de issue; no se crean tareas ni se infiere urgencia de fechas antiguas. Los filtros locales siguen por intersección y muestran una opción de ampliar la búsqueda. La revisión de tareas registradas **no acredita** que todo el correo o todo Trello haya sido procesado.

El lector oficial solicita el contenido directamente a Trello y depende de la sesión y permisos del visitante. No usa credenciales de ChatGPT, no almacena tokens y no afirma lectura privada por el solo evento de carga del marco. Incluye alternativa a Trello y conserva la ficha al faltar acceso. Hay 117 vínculos acreditados por expediente y/o registro de normalización. Diez correspondencias antes omitidas se releyeron con el conector Trello: nueve coinciden además por `card_id`, y GA-T-0082 por URL canónica y código explícito. Esto no equivale a 117 lecturas privadas ni a una sesión Trello disponible en Pages. No se copia el contenido privado.

## Reconstruir y actualizar

No hay instalación, compilación, dependencias de producción ni servidor propio. Los archivos de interfaz son `index.html`, `styles.css`, `app.mjs`, `model.mjs`, `graph.mjs`, `guide.mjs`, `goals.mjs` y `structure.mjs`.

1. Leer contratos, permisos, versiones y locks vigentes de los orígenes seleccionados, sin escribir sus estados. Reconciliar por código estable. Contrastar inventario completo del índice con archivos de expedientes; no usar solo la cartera intermedia ni una cantidad fija del corte anterior. El metacanon mantiene el enrutamiento; cada origen conserva autoridad. Si se añade una línea o actividad, revisar también la cobertura de objetivos y la adscripción principal en `structure.mjs`; una tarea nueva sin asignación queda provisionalmente en GA07, nunca se pierde ni se clasifica por coincidencias difusas.
2. Preparar la siguiente proyección con el esquema de `snapshot.json`, conservando una sola modalidad principal y subtareas documentadas. Revisar título, acción, vínculos y clasificación de plazo; excluir datos restringidos. La autorización de esta proyección no autoriza nuevas clases de datos ni difusión de originales.
3. Actualizar fecha, versión y SHA de cada fuente, más `coverage.expectedIds` desde su inventario de origen. Una lectura nueva no implica avance material. Mantener históricos fuera del volumen de cartera. Si cambia la interfaz, actualizar el parámetro de versión de CSS, script e imports para invalidar la caché del navegador. Revisar vínculos ambiguos contra su expediente; no elegir tarjetas por similitud. Toda dependencia debe existir en el origen y su destino en la proyección. No inferir una obligación vigente de una fecha de control.
4. Ejecutar `node tests/check.mjs`, `node tests/guide.mjs`, `node --check guide.mjs`, `node --check goals.mjs`, `node --check structure.mjs`, `node --check app.mjs`, `node --check graph.mjs`, `node --check model.mjs` y `git diff --check`. Actualizar las referencias y cifras explicativas si cambia su base. El test admite una proyección candidata con `node tests/check.mjs /ruta/proyeccion.json`.
5. Confirmar el SHA vigente de `main`; crear un commit y actualizar con CAS/lease. En este repositorio no hay lock de exclusión propio; no se afirma reserva exclusiva. Si cambia la base, revisar el delta antes de reintentar.
6. Esperar GitHub Pages; comprobar la versión servida y ejecutar los dos recorridos de aceptación en navegador. Registrar en `runs/` las pruebas reales, el despliegue y cualquier límite. Publicar datos requiere autorización; probar el código no la sustituye.

[Decisiones de diseño e investigación](docs/ARQUITECTURA.md) · [Pruebas y entrega](runs/RUN-20261201-DASHBOARD-REDISENO-003.md)

[Conciliación y pruebas de actualización](runs/RUN-20261202-DASHBOARD-CONCILIACION-007.md). La actualización es explícita y revisada; no se declara sincronización automática.

## Conciliación incremental DIMAO

Con permisos de lectura en el origen, recupera el índice y el árbol Git recursivo del mismo commit. Conserva ambos archivos fuera del directorio de publicación. Ejecuta `node tests/check.mjs snapshot.json /ruta/indice.md /ruta/arbol.json` para identificar altas, bajas, cambios de blob y diferencias entre índice y árbol. Lee los expedientes nuevos o modificados antes de actualizar los campos aprobados del snapshot. Verifica de nuevo la proyección, ejecuta `node tests/guide.mjs` y comprueba Pages después del commit de publicación.

## Producción autónoma y calidad · 14-12-2026

[Centro de control](https://germaquintana.github.io/Metacanon_dashborad/calidad.html). La pestaña Calidad amplía el mismo dashboard, conserva las rutas anteriores y reutiliza estilos. Presenta agregados y cuatro accesos a tareas de la proyección autorizada. Distingue disparos, persistencia, atribución, integración y utilidad. El HTML es una proyección estática revisada; no se conecta a fuentes privadas ni afirma actualización automática. Los registros de origen y la evaluación individual conservan sus permisos. Actualizar únicamente después de reconciliar fuentes y verificar autorización de los agregados; ejecutar pruebas existentes y `node tests/quality.mjs`. No se suman capturas, preparaciones y expedientes. No modificar estados de origen al actualizar la vista.


[Pruebas de la actualización del 14 de diciembre](runs/RUN-20261214-DASHBOARD-CARTERA-001.md).
