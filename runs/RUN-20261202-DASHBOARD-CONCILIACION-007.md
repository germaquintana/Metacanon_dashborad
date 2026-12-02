# RUN-20261202-DASHBOARD-CONCILIACION-007

Revisión iniciada y documentada el 2026-12-02T16:23:33-03:00, America/Santiago. Solicitud expresa: revisar las tareas que faltan y actualizar el dashboard. Permiso previo de proyección mínima depurada, reafirmado por la solicitud de actualización; sin ampliar clases de datos ni modificar fuentes, credenciales, automatizaciones o permisos.

## Diagnóstico acreditado

Dashboard `3e50ab5f8380119d1f97fb45178116836e3d090c`, datos `1.0.3` y corte 01-12: 103 expedientes DIMAO, 140 registros de cartera. La cartera intermedia JSON `90d71de7b5ca4df612d38b39b7c9e9aed7b80bdc` tampoco se actualizó. El origen competente contiene 119 expedientes y el RUN de incorporación reciente dice que no actualizó dashboard ni cartera. El problema es de conciliación de datos, además de búsqueda limitada al universo seleccionado.

## Lecturas y versiones

- AGENTS públicos, metacanon y core DIMAO; estado y contratos de cascadas, catálogo y fuentes pertinentes, sin escrituras operativas.
- DIMAO: commit `d59c7f7bc93674291f3af067ba8d4388245865d8`; índice `587ba0b1922489bd2a733f7b5ce951760cdf7983`. Se leyeron **119/119 expedientes completos**, sin fallos; cada blob y versión quedan en la proyección. La segunda consulta del árbol mantuvo exactamente los mismos 119 blobs e índice.
- Congreso: cola `46e479c34fa3c0bfd0cb131c99dd6b4b0976e07a`, cinco encargos; estado `4a57c02da656204b5e99b3dc5c235ef4ff08383c`. ICAL: once tareas `2ddbec88957386c367234a5a1afccf80347cca12`. I+D: ocho tareas `669c173e3f52c4b9fe6612eee98a8054b5c2336e`.
- Formación: cartera `71b7ee178a1b8ee03399b7b16aa36bb7c5f94790`; 23 issues existentes leídas, cuatro vinculadas a cartera actual y 19 históricas según su propio contrato. No se crean issues ni se asume que están resueltas.
- Borrador político: ocho IDs contrastados con su matriz V0.1, fecha de modificación observada 30-10-2026. Se conserva la salida depurada, sin datos de personas o participación individual.
- Punteros: cola revisión 205, blob `697b1a8e6e6ea9df8819f1ced14df6daec666bf6`, 16 IDs. Entrada de ejecución `9aec2105ff95ac7dc5bf686dcfe75f99565183f7` consultada. Estados especializados de residuos, derechos de aseo y compras se releyeron y conservan sus blobs de referencia.
- Diez tarjetas antes omitidas se leyeron con el conector. Nueve coinciden por card_id del expediente; GA-T-0082 por URL de expediente y código explícito en tarjeta. Se proyecta solo el enlace, sin contenido ni datos privados.

## Cambio revisado

Datos 1.1.0; interfaz 1.3.1. Se incorporan GA-T-0104…0119, se concilian cuatro estados que diferían (0004, 0009, 0063, 0090), se actualizan fechas/acciones de 0016, 0028, 0060, 0075, 0088 y dos registros formativos. Memo379 queda cerrado y sin acción; se mantiene el avance P06 sin atribuir productos a esta revisión. Nuevos registros CERI, remisión administrativa, SAI y Mercado reflejan los bloqueos y alcance reales, no entregables terminados.

La salida separa **156 registros de cartera**, **16 punteros** y **19 registros históricos**: 191 consultables, nunca 191 tareas activas. Cartera: 108 abordados, 12 cierres sobre 147 con base y 25 esperas. DIMAO: 119/119 y nueve cierres. 23 subtareas y 117 vínculos Trello acreditados. Personal/comercial permanece sin inventario verificable; no se declara cobertura total de esa referencia ni del correo/Trello.

Se añaden búsqueda global y archivo, etiquetas de categoría, cobertura por origen y versiones. El histórico no entra al volumen por defecto y su preparación es de consulta sin reapertura automática. El modo pedagógico mantiene todas las fichas, incluidas nuevas asignaciones explícitas y GA07 para encuadre pendiente. No se escriben el metacanon ni orígenes privados.

## QA local

`node tests/check.mjs` y `node tests/guide.mjs`: PASS con conjuntos exactos de origen, 191 rutas, archivo separado y búsqueda de CERI, puntero e histórico. Sintaxis de módulos y `git diff --check`: PASS. Controles de datos sin correos, documentos privados, credenciales, RUT o los nombres/domicilios excluidos: PASS. La revisión no acredita captura completa del buzón.

## Despliegue y pruebas web

Comprobación completada sobre la web publicada, datos 1.1.0 e interfaz 1.3.1. Se detalla la evidencia observada a continuación.


### Primera comprobación publicada

El despliegue de `d9c83bc143198c18ceb3bec090ebf7e2fcbacfb2` concluyó correctamente en Pages (`46951488630`). En navegador se observaron 156 registros de cartera, 16 punteros y 19 históricos; búsquedas CERI, GA-T-2026-0118, Mercado Diego Silva y MT-W-2026-0004 con sus resultados correspondientes. Archivo: 19 filas; ISSUE-1 conserva issue abierta y consulta sin reactivación. Desde GA01 → Coordinación interna → En espera + Condicionada → GA-T-2026-0116 → ficha → volver, se recuperaron URL íntegra y desplazamiento de 468 px. El vínculo Trello observado fue YSGQqdN4; no se acredita lectura privada en navegador.

La revisión detectó dos defectos de presentación: el alcance heredaba el criterio de cierre de toda la línea incluso en tareas en espera; las etiquetas de filtro en fichas generaban una ruta sin código. Se corrigen en interfaz 1.3.1: alcance específico según registro y etiquetas que abren la selección filtrada. La validación final de esa versión se registra en el apartado siguiente.


### Validación final de interfaz 1.3.1

- Commit de interfaz `3ffd51a868a2cf450d863aba24d0a636aee5da17`; Pages `46952595551`, resultado **success**, finalizado 02-12-2026 16:30:50 America/Santiago. Se observó la versión 1.3.1 y corte 2026-12-02 en navegador de escritorio y en la prueba estrecha.
- Búsqueda global sin filtros: **191 filas**, separadas en 156 registros de cartera, 16 punteros y 19 históricos. La portada muestra 108/156 abordados, 12/147 cierres, 25/156 en espera y 119 expedientes DIMAO. Los históricos y punteros no aumentan los indicadores de cartera.
- `General → En espera (25) → Residuos (6/29) → GA-T-2026-0004 → Volver a mi selección`: misma URL `#/linea/ga-residuos?status=waiting`, seis registros. La visita aparece en espera y su próxima acción exige confirmar realización o reprogramación; el índice atrasado no la vuelve a planificada.
- `Mapa Residuos + En espera → nodo GA-T-2026-0087 → ficha → volver al mapa → línea`: conserva `status=waiting` y seis registros. La ficha presenta el enlace acreditado `https://trello.com/c/T1VGPMbM`. El lector estaba solicitando el componente oficial; **no se acredita lectura privada de esa tarjeta en el navegador**. Los diez contenidos leídos mediante conector en esta revisión son una evidencia distinta y no prueban transferencia de sesión.
- En 1.3.1, ficha CERI: alcance de cartera vigente, sin atribuir cierre. Al retirar «En espera», abre una lista válida con tres coincidencias y conserva modalidad condicionada, actividad, área y sublínea; no genera una ficha sin código. La prueba de vuelta pedagógica previa conservó selección íntegra y 468 px de desplazamiento.
- Pantalla estrecha mediante el harness publicado: marco de 390 px, contenido de **375 px**. Panorama, búsqueda CERI, ficha, portada pedagógica, Gestión Ambiental y Fuentes tuvieron `scrollWidth = clientWidth = 375`: sin desbordamiento horizontal. Tras volver desde la ficha se recuperó búsqueda CERI y su única fila. Se observó visualmente navegación, lectura y cobertura sin columnas fuera del marco.
- Fuentes muestra inventarios conciliados por origen, el corte histórico del borrador político y personal/comercial **sin base de cobertura**. Advierte expresamente que esta revisión no demuestra captura completa de correo ni de Trello.
- HTTP tras terminar el despliegue: **10/10 recursos con 200 y bytes iguales al checkout revisado**: index, CSS, app, modelo, guía, objetivos, estructura, mapa, snapshot y manual. SHA-256 del snapshot servido: `e1a508e1c729ae3f80fb546664afd8825f5e25ee4a9df7f151bead9393fb9770`.

Entrega comprobada: <https://germaquintana.github.io/Metacanon_dashborad/#/tareas?universe=all>. La web mantiene actualización revisada y fechada, sin sincronización automática. Próximo mantenimiento: conciliar de nuevo las versiones de los orígenes antes de proyectar cambios posteriores; personal/comercial requiere una fuente autorizada para afirmar cobertura total. No se han modificado estados operativos, automatizaciones ni permisos.
