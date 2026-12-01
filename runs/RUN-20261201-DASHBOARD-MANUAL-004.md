# RUN · Manual rápido de usuario

01-12-2026, America/Santiago. Solicitud expresa del titular: manual rápido del dashboard. Base `455935e810511be398ead1e402b9c7f502dd7f6d`; AGENTS `ef604dc86aeec42b6f2ed2b51573d8bac4aaa21a`, README `79bb23631c749c33e6a9a6452f9a1f6811e4a423`, index `b1c13309b6c83834571bd575dbf1078508fb9325`.

Producto: `manual.html`, guía breve de la interfaz v1.0.2, servida en el mismo GitHub Pages. Describe atención diaria, comparación, filtros combinados, ficha, vuelta con contexto, mapa, lectura de indicadores y acceso Trello. Tiene un recorrido de práctica con enlaces a las vistas existentes. El enlace «Manual rápido» se incorpora al pie del dashboard y abre en otra pestaña para conservar el trabajo. README enlaza la guía.

Fuentes: interfaz y contratos vigentes del repositorio, README y evidencia de navegación del RUN de rediseño 003. No se añaden datos de origen ni se alteran cartera, permisos, estado de tareas, ejecutores o rutas. No hay lock propio en este repositorio; se aplica SHA/CAS sin afirmar exclusión mutua.

QA previo: revisión de los nombres de controles y rutas contra la interfaz; `node tests/check.mjs` PASS y `git diff --check` PASS. La guía es HTML estático, sin dependencias ni scripts nuevos. No se atribuye una prueba visual nueva ni publicación por estas verificaciones locales. La publicación queda asociada al commit de esta entrega y al despliegue Pages; su comprobación se informa al titular después.
