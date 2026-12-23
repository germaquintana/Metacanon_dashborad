# Memoria de trabajo

[Abrir el tablero](https://germaquintana.github.io/Metacanon_dashborad/) · [Guía rápida](https://germaquintana.github.io/Metacanon_dashborad/manual.html) · [Fuentes y cortes](https://germaquintana.github.io/Metacanon_dashborad/#/fuentes)

Interfaz 2.1.1 y proyección 1.2.0, servidas por GitHub Pages desde main, en la raíz del mismo repositorio. El sitio es estático. Cada origen conserva autoridad y permisos.

## Recorrido

- La portada y el [mapa](https://germaquintana.github.io/Metacanon_dashborad/#/mapa) parten del conjunto personal. El ámbito Laboral e institucional contiene Gestión Ambiental y Congreso Barrial. Personal y comercial es uno de los seis ámbitos.
- Para comenzar, abrir [Mi jornada](https://germaquintana.github.io/Metacanon_dashborad/#/jornada) y elegir el estado dentro de un ámbito. Las [P0 de DIMAO](https://germaquintana.github.io/Metacanon_dashborad/#/tareas?metric=p0) son una selección de Gestión Ambiental. Pueden coincidir con otros indicadores y no se suman a ellos.
- Para planificar, abrir un ámbito, una línea y una actividad. Gestión Ambiental incluye una sublínea intermedia. La clasificación es orientativa. «Subir un nivel» recorre la jerarquía y «Volver a la selección» recupera la búsqueda o lista.
- Para trabajar, buscar un código o una palabra y abrir la tarea. Cada subtarea tiene una ruta. Los enlaces llevan al registro de origen y, cuando existe una referencia revisada, al apartado del producto. Los enlaces privados requieren acceso propio. Preparar una instrucción no ejecuta trabajo.
- Los enlaces anteriores a General, Mapa, Recorrido, líneas y tarjetas se conservan. El mapa y las fechas por origen están al pie. La búsqueda global incluye el archivo y los punteros, separados de la cartera.

## Datos y acceso

El 15-12-2026 se autorizó identificar únicamente al titular en la portada y la raíz del mapa, sin ampliar los datos de las tareas. [Registro de la actualización](runs/RUN-20261215-DASHBOARD-TITULAR-001.md).

La autorización del 01-12-2026 cubre códigos, títulos, agrupaciones, estados, modalidades, próximas acciones y subtareas resumidas con vínculos Trello acreditados. No publicar originales, nombres, contactos, direcciones, datos individuales de participación ni credenciales. La vista integrada solo solicita la tarjeta a Trello al abrir el lector.

El 14-12-2026 a las 17:38 de Santiago se contrastaron los 124 expedientes DIMAO con la versión `fd859a42e23f1a9ae0c9a88b13c9f9f7779348ae`. Hay 38 cierres y 8 P0 abiertas en ese corte. Las demás fuentes mantienen fechas propias. La referencia personal carece de inventario verificado.

| Conjunto | Cantidad | Alcance |
|---|---:|---|
| Cartera | 161 | Registros de distintas unidades, incluidos 124 de DIMAO |
| Coordinación | 17 | Punteros a trabajo existente |
| Archivo | 19 | Registros históricos de formación |
| Búsqueda global | 197 | Suma de los tres conjuntos |
| Subtareas | 29 | Incluidas en sus fichas |

## Reconstruir y actualizar

No hay instalación, compilación, dependencias de producción ni servidor propio. Los archivos de interfaz son `index.html`, `explorar.css`, `valle.svg`, `manual.html`, `calidad.html`, `styles.css`, `app.mjs`, `model.mjs`, `graph.mjs`, `guide.mjs`, `goals.mjs` y `structure.mjs`.

1. Leer contratos, permisos, versiones y locks vigentes de los orígenes seleccionados, sin escribir sus estados. Reconciliar por código estable. Contrastar inventario completo del índice con archivos de expedientes; no usar solo la cartera intermedia ni una cantidad fija del corte anterior. El metacanon mantiene el enrutamiento; cada origen conserva autoridad. Si se añade una línea o actividad, revisar también la cobertura de objetivos y la adscripción principal en `structure.mjs`; una tarea nueva sin asignación queda provisionalmente en GA07, nunca se pierde ni se clasifica por coincidencias difusas.
2. Preparar la siguiente proyección con el esquema de `snapshot.json`, conservando una sola modalidad principal y subtareas documentadas. Revisar título, acción, vínculos y clasificación de plazo; excluir datos restringidos. La autorización de esta proyección no autoriza nuevas clases de datos ni difusión de originales.
3. Actualizar fecha, versión y SHA de cada fuente, más `coverage.expectedIds` desde su inventario de origen. Una lectura nueva no implica avance material. Mantener históricos fuera del volumen de cartera. Si cambia la interfaz, actualizar el parámetro de versión de CSS, script e imports para invalidar la caché del navegador. Revisar vínculos ambiguos contra su expediente; no elegir tarjetas por similitud. Toda dependencia debe existir en el origen y su destino en la proyección. No inferir una obligación vigente de una fecha de control.
4. Ejecutar `node tests/explorar.mjs`, `node tests/quality.mjs`, `node tests/check.mjs`, `node tests/guide.mjs`, `node --check guide.mjs`, `node --check goals.mjs`, `node --check structure.mjs`, `node --check app.mjs`, `node --check graph.mjs`, `node --check model.mjs` y `git diff --check`. Actualizar las referencias y cifras explicativas si cambia su base. El test admite una proyección candidata con `node tests/check.mjs /ruta/proyeccion.json`.
5. Confirmar el SHA vigente de `main`; crear un commit y actualizar con CAS/lease. En este repositorio no hay lock de exclusión propio; no se afirma reserva exclusiva. Si cambia la base, revisar el delta antes de reintentar.
6. Esperar GitHub Pages; comprobar la versión servida y ejecutar los recorridos de aceptación en navegador. Registrar en `runs/` las pruebas reales, el despliegue y cualquier límite. Publicar datos requiere autorización; probar el código no la sustituye.

[Decisiones de diseño e investigación](docs/ARQUITECTURA.md) · [Pruebas y entrega](runs/RUN-20261201-DASHBOARD-REDISENO-003.md)

[Conciliación y pruebas de actualización](runs/RUN-20261202-DASHBOARD-CONCILIACION-007.md). La actualización es explícita y revisada; no se declara sincronización automática.

## Conciliación incremental DIMAO

Con permisos de lectura en el origen, recupera el índice y el árbol Git recursivo del mismo commit. Conserva ambos archivos fuera del directorio de publicación. Ejecuta `node tests/check.mjs snapshot.json /ruta/indice.md /ruta/arbol.json` para identificar altas, bajas, cambios de blob y diferencias entre índice y árbol. Lee los expedientes nuevos o modificados antes de actualizar los campos aprobados del snapshot. Verifica de nuevo la proyección, ejecuta `node tests/guide.mjs` y comprueba Pages después del commit de publicación.

## Producción autónoma y calidad · 14-12-2026

[Centro de control](https://germaquintana.github.io/Metacanon_dashborad/calidad.html). La pestaña Calidad amplía el mismo dashboard, conserva las rutas anteriores y reutiliza estilos. Presenta agregados y cuatro accesos a tareas de la proyección autorizada. Distingue disparos, persistencia, atribución, integración y utilidad. El HTML es una proyección estática revisada; no se conecta a fuentes privadas ni afirma actualización automática. Los registros de origen y la evaluación individual conservan sus permisos. Actualizar únicamente después de reconciliar fuentes y verificar autorización de los agregados; ejecutar pruebas existentes y `node tests/quality.mjs`. No se suman capturas, preparaciones y expedientes. No modificar estados de origen al actualizar la vista.


[Pruebas de la actualización del 14 de diciembre](runs/RUN-20261214-DASHBOARD-CARTERA-001.md).

[Auditoría y pruebas de navegación](runs/RUN-20261214-DASHBOARD-NAVEGACION-002.md)


## Asistencia · acceso privado

La sección Asistencia del ámbito laboral ofrece búsquedas genéricas en Drive y Gmail. Los registros y documentos permanecen en sus servicios de origen y dependen de la sesión y los permisos del visitante. El tablero no almacena marcas ni fuentes individuales y las búsquedas no constituyen sincronización automática.

## Mapa de actores · 22-12-2026

La sección Equipos contiene un mapa navegable con foco, búsqueda, ficha, zoom y desplazamiento. Utiliza la proyección de 148 personas existente con corte 21-12-2026, sin sincronización automática. Las aristas agrupan por institución y unidad registrada; no prueban jerarquía ni relación interpersonal. La nueva versión de la planilla interna no se ha incorporado. [Alcance y pruebas](runs/RUN-20261222-DASHBOARD-MAPA-ACTORES-002.md).


## Calendario de asistencia · diciembre de 2026

Por autorización expresa del titular, la sección pública de asistencia incorpora exclusivamente el estado diario ✓/X/— del corte de diciembre, sin horas de marcación, documentos ni enlaces a fuentes privadas. ✓ significa dos avisos de reloj; X indica antecedentes por revisar, no una falta acreditada. La proyección es manual y no sincroniza Gmail ni Drive.

## Organigrama municipal y DIMAO · 23-12-2026

La sección Equipos agrega una navegación por unidades basada en los artículos 8 y 9 del Acuerdo Municipal N.º 120 de 28-05-2024. Incluye las unidades del nivel municipal, una primera capa de sus dependencias y detalle de DIMAO. Es una referencia histórica; no se ha verificado su vigencia ni modificaciones posteriores. La vista funcional de Gestión de Espacios Públicos existente en Drive se mantiene separada y no se convierte en jerarquía formal ni se transfiere al dashboard. Los actores siguen la proyección publicada del 21-12-2026; no se asignan titulares ni nuevas dependencias personales.
