# RUN-20261214-DASHBOARD-CARTERA-001

14 de diciembre de 2026 · Santiago. Interfaz 1.4.0 y proyección 1.1.2. Base pública c00c5dfbbd11633f82bf373140b38a8b64dda1f4. Fuente DIMAO 817a6a65cecc8c373919b65a6b582d676eb074e8, coordinación revisión 228 y corte agregado de calidad a las 10:34.

- General abre 12 prioridades P0 y 124 expedientes DIMAO. Hay 108 abiertos y 16 cierres según las fichas. Los demás ámbitos conservan su corte. Los 17 punteros y 19 registros históricos quedan fuera de los 161 registros de origen.
- Las fichas permiten abrir el expediente y acceder con permisos al índice de productos. Calidad distingue la producción acumulada de la atribución y de la aplicación en origen. Los cuatro encargos figuran según el momento de activación.
- Pruebas locales superadas con check.mjs contra inventario y versiones de origen, guide.mjs y quality.mjs. Concordancia de 124 identificadores y versiones, sin faltantes ni bajas. Pruebas de privacidad, rutas directas, filtros, cuatro tareas de calidad y 197 recorridos consultables.
- Tras el commit comprobar main, despliegue de Pages, navegación y permisos de origen por separado. Revertir solo este cambio por commit inverso sobre la versión vigente y verificar Pages. Preservar cambios posteriores. La vista no escribe en las fuentes.

## Verificación y ajuste de filtros

La publicación b2526ad5b1aab4c6f46813bc5879f7d76813c38b completó compilación y despliegue en [Pages](https://github.com/germaquintana/Metacanon_dashborad/actions/runs/49299268953). Se comprobaron en la web los 12 registros P0, los 124 expedientes, la planificación, la navegación desde Calidad y los destinos de tres fichas. La lectura de las tres tarjetas se comprobó por separado con los permisos de origen.

La versión 1.4.1 conserva la selección de prioridad al abrir segmentos de avance. Los indicadores ajustan la cifra a su selección de destino y distinguen el total original. Prueba de renderizado local sobre 12 combinaciones, con 296 enlaces coincidentes con sus registros. Verificar el nuevo despliegue por separado. Reversión acotada al ajuste mediante commit inverso sin tocar la proyección.

## Revisión de tarde del 14 de diciembre

Versión 1.4.2, datos 1.1.3, base f16a2bc38ab2fc77ab837ea8040c5178b1490b25. Contraste de las 15:16 en la fuente 3b2eb4e1dced280e4cc74d75fc1093afec299e32. Relectura de las 24 fichas modificadas desde la mañana. De 124 expedientes hay 34 con cierre registrado, 90 abiertos y 8 P0 abiertas. El cierre de coordinación inicial del PAC deja vigente la consolidación. Los cierres provienen del origen y no se atribuyen a los productores.

Calidad a las 15:18. Las cuatro aplicaciones privadas tienen salida. Para una se verificó un vínculo directo con el disparo. El registro de captura creció en cuatro identificadores únicos tras la intervención. La verificación posterior independiente se distingue del resultado que informó el ejecutor.

QA previa superada con check, guide, quality y 300 enlaces de indicadores en 12 combinaciones. Confirmar el despliegue y las selecciones de la nueva versión. Revertir mediante cambio inverso de esta revisión si fuese necesario, sin restaurar estados anteriores en las fuentes.
