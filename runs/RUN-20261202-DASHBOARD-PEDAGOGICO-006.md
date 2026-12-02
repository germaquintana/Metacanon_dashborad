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

Pendientes al preparar el commit. Probar en la web el modo, Laboral → Gestión Ambiental → 03/04 por separado, tarea hídrica → ficha → regreso con filtro y posición, área sin expedientes, URL heredada, pantalla estrecha y versión/conteos. Los vínculos Trello no equivalen a lectura del contenido privado.
