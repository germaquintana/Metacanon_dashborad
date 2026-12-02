# Memoria de trabajo · panorama y acción

[Abrir el dashboard](https://germaquintana.github.io/Metacanon_dashborad/) · [Recorrido guiado](https://germaquintana.github.io/Metacanon_dashborad/#/recorrido) · [Manual rápido de usuario](https://germaquintana.github.io/Metacanon_dashborad/manual.html)

Interfaz estática en el repositorio público existente, publicada por GitHub Pages desde `main` y `/`. Interfaz 1.1.0; proyección de datos 1.0.3; corte de datos 01-12-2026, America/Santiago.

El recorrido es **General → selección combinada → línea → ficha → lector Trello**, con un mapa SVG alternativo de **ámbito → línea → actividad → tarea**. Cada línea y ficha tiene una URL; filtros, búsqueda y actividad viajan en el fragmento. El historial conserva desplazamiento y posición del mapa. Los enlaces históricos `#linea-1` a `#linea-13`, `#mapa`, `#cartera`, `#estrategia`, `#ambitos`, `#aprendizaje` y `#tarjeta/SHORTLINK` se resuelven a las vistas equivalentes.

## Recorrido guiado

La vista adicional **Recorrido** comienza con «Hola, Germain» y permite elegir **visión global → ámbito → objetivo de línea → actividad → tarea → preparar el próximo paso**. La columna «Cómo se conecta tu trabajo» conserva el propósito de cada nivel. El botón de preparación muestra una instrucción copiable para continuar en otro chat; no ejecuta tareas ni registra avance. La ficha completa mantiene el lector de Trello y el regreso al recorrido.

Los objetivos de orientación viven en `goals.mjs`: síntesis editoriales de los títulos, actividades y acciones ya publicados, sin nuevas fuentes privadas. No acreditan metas institucionales aprobadas. `guide.mjs` utiliza la misma proyección y los mismos filtros por intersección; no duplica estados. Las rutas `#/recorrido?scope=...&line=...&activity=...&task=...&work=1` conservan la selección y la preparación visible. La interfaz mantiene las vistas anteriores.

## Datos y acceso

El titular autorizó expresamente el 01-12-2026 una **proyección mínima depurada**: códigos, títulos, agrupaciones, estados, modalidades, próximas acciones y subtareas resumidas, con vínculos Trello acreditados. No se incorporan nombres individuales, domicilios, contactos, comunicaciones, documentos ni datos individuales de participación política. Se conserva el histórico del repositorio. Las fuentes completas mantienen sus permisos.

`snapshot.json` contiene la proyección aprobada, no el JSON privado original. Procedencia: `metacanon_germainquintana/main/MEMORIA_DE_TRABAJO/panorama/dist/cartera.json`, blob `90d71de7b5ca4df612d38b39b7c9e9aed7b80bdc`; `CARTERA.md`, blob `547b2541f54ea269c2c76b69ca08a664618023f5`. Cada línea conserva además sus fuentes y versiones. No se afirma actualización automática ni sincronización en vivo.

| Indicador | Corte verificado | Interpretación |
|---|---:|---|
| Inventario de origen | 140 registros | Unidades distintas por línea; no es una estimación de esfuerzo |
| Abordados registrados | 95/140 | En curso, revisión o cierre; no ejecución física |
| Cierres registrados | 10/131 con base | 9 registros sin base de avance, no equivalen a cero |
| En espera | 22/140 | Se superpone con modalidades humanas y condicionadas |
| Coordinación aparte | 16 punteros | 8 abordados, 5 cierres, 1 espera; no se suman a los registros de origen |
| DIMAO | 103 expedientes, 7 cierres | 93 evaluaciones: 11 técnicas, 38 condicionadas, 44 humanas |
| Subtareas | 23 | Dentro de sus tareas, no volumen adicional |

El lector oficial solicita el contenido directamente a Trello y depende de la sesión y permisos del visitante. No usa credenciales de ChatGPT, no almacena tokens y no afirma lectura privada por el solo evento de carga del marco. Incluye alternativa a Trello y conserva la ficha al faltar acceso. Las 91 vinculaciones inequívocas proceden del registro de normalización (blob `b70288d8222a87ecd71a8f14400ef76741d269a4`), del índice DIMAO y del expediente de origen revisado; no equivalen a 91 pruebas HTTP ni a 91 lecturas privadas. Las relaciones ambiguas no se resuelven por suposición.

## Reconstruir y actualizar

No hay instalación, compilación, dependencias de producción ni servidor propio. Los archivos de interfaz son `index.html`, `styles.css`, `app.mjs`, `model.mjs`, `graph.mjs`, `guide.mjs` y `goals.mjs`.

1. Leer contratos, permisos, versiones y locks vigentes de los orígenes seleccionados, sin escribir sus estados. Reconciliar por código estable. El metacanon mantiene el enrutamiento; cada origen conserva autoridad. Si se añade una línea o actividad, revisar también la cobertura de objetivos de orientación.
2. Preparar la siguiente proyección con el esquema de `snapshot.json`, conservando una sola modalidad principal y subtareas documentadas. Revisar título, acción, vínculos y clasificación de plazo; excluir datos restringidos. La autorización de esta proyección no autoriza nuevas clases de datos ni difusión de originales.
3. Actualizar fecha, versión y SHA de cada fuente. Si cambia la interfaz, actualizar el parámetro de versión de CSS, script e imports para invalidar la caché del navegador. Revisar vínculos ambiguos contra su expediente; no elegir tarjetas por similitud. Toda dependencia debe existir en el origen y su destino en la proyección. No inferir una obligación vigente de una fecha de control.
4. Ejecutar `node tests/check.mjs`, `node tests/guide.mjs`, `node --check guide.mjs`, `node --check goals.mjs`, `node --check app.mjs`, `node --check graph.mjs`, `node --check model.mjs` y `git diff --check`. Actualizar las referencias y cifras explicativas si cambia su base. El test admite una proyección candidata con `node tests/check.mjs /ruta/proyeccion.json`.
5. Confirmar el SHA vigente de `main`; crear un commit y actualizar con CAS/lease. En este repositorio no hay lock de exclusión propio; no se afirma reserva exclusiva. Si cambia la base, revisar el delta antes de reintentar.
6. Esperar GitHub Pages; comprobar la versión servida y ejecutar los dos recorridos de aceptación en navegador. Registrar en `runs/` las pruebas reales, el despliegue y cualquier límite. Publicar datos requiere autorización; probar el código no la sustituye.

[Decisiones de diseño e investigación](docs/ARQUITECTURA.md) · [Pruebas y entrega](runs/RUN-20261201-DASHBOARD-REDISENO-003.md)
