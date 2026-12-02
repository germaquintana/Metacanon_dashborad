# RUN-20261202-DASHBOARD-PEDAGOGICO-006

Inicio y QA local: 2026-12-02T10:46:40-03:00, America/Santiago.

Encargo expreso: identificar la vista como modo pedagógico y ordenar la línea laboral de Gestión Ambiental según las sublíneas existentes, separando agua, energía y residuos. Autorización circunscrita al dashboard público existente y a la navegación de su proyección mínima; sin cambios en tareas, originales, permisos o automatizaciones.

## Fuentes y base

- Dashboard `main` `98bee0c4d1905c5885fd03de08b15c19a6f815d9`; árbol `ffbc1747e4ca8fca149dab0c346f0745aa40af33`. Sin lock exclusivo propio; actualización por SHA esperado.
- AGENTS del metacanon `1c789afdf288d290203622985f29af5e1f476dae`, protocolo de enrutamiento y catálogo/grafo; AGENTS operativo DIMAO `cae6a9b850281c50013e74a0a630aeb71862aa61`, estado `a1abbf14786f8442f1f0f4a921e16b59502b0423` y protocolo de cascadas. Lecturas de contexto, sin ejecutar su selector.
- Base documental: AGENTS `f45f252f434d2e9a3e055ac3bb91a285dd0154c1`, índice maestro `179bed6d0fa7d9d569e857b6741f0a466a5dd421` y los 18 índices temáticos enlazados. El índice fija 11 áreas y 7 secciones GA. Agua 03 y energía 04 tienen propósitos propios. Se contrastaron además Plan 2027 V1.0/V1.1/V1.2 y mapa estratégico con su RUN. No se elevan propuestas a aprobación.
- Cartera privada JSON `90d71de7b5ca4df612d38b39b7c9e9aed7b80bdc`, Markdown `547b2541f54ea269c2c76b69ca08a664618023f5`; proyección pública conservada exactamente: `ddf29976c3cc30e5ad9047721325a5c071c720ac`, datos 1.0.3/corte 01-12-2026.

## Implementación

Interfaz 1.2.0. `structure.mjs` guarda el orden del índice, propósitos resumidos y adscripción principal editorial por ID. Los 103 expedientes se cuentan una vez. Las áreas vacías explican el límite de vinculación sin inferir ausencia de trabajo. Congreso Barrial conserva su línea. General y Mapa mantienen sus agrupaciones comparativas. Se conservan rutas heredadas y filtros; `group` retiene selecciones antiguas, y `area`/`subline` dan dirección al orden nuevo.

En el modo pedagógico la cadena es global → ámbito → Gestión Ambiental → sublínea → actividad → tarea. Se actualizan manual, documentación y control explícito de regreso al panel directo. Se corrige la explicación DIMAO desfasada de Fuentes calculándola desde los modos actuales. No se cambian estados, próximas acciones ni el avance P06.

## QA local

`node tests/check.mjs`, `node tests/guide.mjs`, comprobaciones de sintaxis y `git diff --check`: PASS. 140 registros de origen, 16 punteros, 103 GA-T y ninguna duplicación. Cobertura de 156 rutas. Once áreas en orden y siete GA; 03 tiene cuatro expedientes, 04 tiene tres. El grupo histórico de energía/agua/movilidad conserva ocho. Filtros de espera + residuos + condicionada conservan cuatro. El mapa respeta filtro hídrico. Áreas sin tarea evitan 0/0. Proyección y estados inmutables.

## Publicación y QA web

Estado: **WEB_VERIFICADA**.

Commit de interfaz `3c5fa00258ab998b4316a17f0c98865e8c35e445`, actualizado con CAS sobre la base indicada. [Despliegue Pages 46895226929](https://github.com/germaquintana/Metacanon_dashborad/actions/runs/46895226929): build, deploy y reporte completados con éxito para ese SHA; finalización informada 02-12-2026 10:47:52 Chile.

Readback de 15 blobs contra el árbol remoto: coinciden con los archivos locales revisados. HTTP 200 e igualdad byte a byte en portada, CSS, seis módulos, manual y snapshot. El blob del snapshot permanece `ddf29976c3cc30e5ad9047721325a5c071c720ac`.

| Prueba publicada | Observación efectiva | Resultado |
|---|---|---|
| Laboral → Gestión Ambiental | Dos líneas laborales: Gestión Ambiental y Congreso Barrial; modo explícito y botón de vuelta al panel directo | PASS |
| Orden ambiental | Once códigos 01–11, seguidos por GA01–GA07; nombres del índice, 103 expedientes únicos, 88 abordados y 7 cierres | PASS |
| 03 Gestión Hídrica | Cuatro expedientes; actividades Pilotos y preinversión y Gestión hídrica y suministros | PASS |
| 04 Gestión Energética | Tres expedientes; actividades Pilotos y preinversión y Gestión energética; recorrido independiente de agua | PASS |
| Agua → actividad → Revisión + Humana | Lista exacta de GA-T-2026-0077 y 0078, condiciones conservadas al entrar a tarea | PASS |
| GA-T-0078 → preparar → ficha → regreso | Seis niveles de objetivos; instrucción con sublínea 03; vínculo `https://trello.com/c/G2sGCA7G`; vuelve con área, sublínea, filtros, tarea y preparación visibles | PASS |
| Posición de regreso | Clic nativo en enlace visible; desplazamiento 374 px antes y 374 px después de volver | PASS |
| Área 11 sin expedientes vinculados | Explicación de límite del corte, sin declarar ausencia de trabajo ni mostrar 0/0 | PASS |
| Enlace antiguo Energía/agua/movilidad | Conserva el filtro de agrupación; 3 de agua, 2 de energía, 2 de movilidad y 1 de convenios/eventos: mismos ocho códigos de origen | PASS |
| Marco estrecho 390 px | Ancho útil y scrollWidth 375 px en página de 18 secciones y tarea; seis niveles, preparación, ficha y regreso operables | PASS |
| Salir del modo | Botón lleva a General, sin barra pedagógica; nueva entrada recupera el modo | PASS |

Se verificó el vínculo Trello y la ficha derivada; **no se afirma nueva lectura del contenido privado de la tarjeta**. No se cambiaron credenciales ni permisos. El manual se actualizó para explicar sublíneas, límite de vinculación y camino de regreso.

URL comprobada para revisar Gestión Ambiental: https://germaquintana.github.io/Metacanon_dashborad/#/recorrido?scope=laboral&area=gestion-ambiental

## Continuidad

Cualquier nuevo estado o próxima acción procede de su fuente competente. Al proyectar nuevos expedientes, revisar su ubicación editorial; mientras no se acredite una correspondencia temática, conservar GA07. El orden documental no ratifica metas ni competencias. No se crearon tareas ni RUN en fuentes privadas.

Verificación registrada: 2026-12-02T10:52:20-03:00.
