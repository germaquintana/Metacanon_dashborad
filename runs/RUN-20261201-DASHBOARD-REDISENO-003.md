# RUN · Rediseño completo del dashboard de Memoria de trabajo

Fecha: 01-12-2026, America/Santiago. Base de interfaz `37ac01b7631cd60f10944b272a45a9dfd45d860c`. Alcance autorizado: investigar, diseñar, implementar y publicar exclusivamente en este repositorio y su GitHub Pages. El titular autorizó además la proyección pública mínima depurada de 140 registros y 16 punteros, manteniendo contenido completo y originales bajo sus permisos.

## Fuentes y concurrencia

- Metacanon AGENTS: `1c789afdf288d290203622985f29af5e1f476dae`.
- CARTERA.md: `6153addc2f9922f0ac953e2a0b3d87af83aba764`.
- Cartera JSON privada: `d7f41e9594e2793811aa353e6c53e6b56f2f2388`; no se publica íntegra.
- Índice DIMAO: `a6e7a2740e8251bff441df84570895541bf8d637`.
- Registro de normalización Trello: `b70288d8222a87ecd71a8f14400ef76741d269a4`.
- Expedientes revisados para naturaleza de plazo: GA-T-0002 `1a4cd4711068931d4aad073ce25003d8ea70300a`; GA-T-0013 `9042411a1b7da3fdee901ab975adf668b8e82ffd`; GA-T-0080 `d6dbb2fb97d55bec1da2a51ef40bb5e3ecd92aa9`; GA-T-0089 `ec18df151d1f9d1b79fa1643a9902b204247492d`.
- Fuentes operativas solo leídas. No se consumió rotación, modificaron ejecutores ni liberaron locks ajenos. El contrato de este repositorio admite SHA/versionado sin afirmar exclusión mutua cuando no hay lock propio. La actualización de main usa CAS sobre la base vigente.

## Producto

Portada nueva orientada a atención, comparación trazable, filtros por intersección, páginas propias de línea y ficha, mapa SVG con relaciones, lectura Trello y conservación del contexto. Alias heredados. Se eliminan pasos de Markdown obligatorios. Documentación de diseño, fuente y actualización en README y arquitectura.

Conteos conciliados con la fuente: 140 registros de origen, 95 abordados, 10 cierres sobre 131 con base (9 sin base), 22 en espera; coordinación aparte 16/8/5/1. DIMAO 103 expedientes y 7 cierres. 23 subtareas. 91 vínculos Trello inequívocos; el resto se muestra sin vinculación o con ambigüedad, no se adivina.

## QA previo a despliegue

`node tests/check.mjs`: PASS. Comprueba conteos contra el blob, modalidades, intersección espera+línea+modalidad, identidades, alias, ida/vuelta de parámetros, nodos del mapa filtrado, dependencias documentadas y exclusión de campos privados/secretos.

`node --check` para los tres módulos y `git diff --check`: PASS antes del commit.

Prueba adicional de render/eventos en DOM local: General → En espera (22) → Residuos (5) → GA-T-2026-0087 → vuelta a línea, con desplazamiento 1130 restaurado. Mapa de esa línea (5 tareas filtradas) → ficha → vuelta al mapa y mismos filtros: PASS. Es una prueba local de DOM, no de la web publicada ni de diseño responsive.

La tarjeta GA-T-2026-0087 `T1VGPMbM` fue leída efectivamente mediante el conector autorizado: coincidencia del código, descripción, próxima acción y lista de espera. Esa lectura no acredita una sesión equivalente en Pages ni una lectura dentro del embed.

## Publicación y prueba web

**Nivel: WEB_VERIFICADA.** [Dashboard](https://germaquintana.github.io/Metacanon_dashborad/) abierto en navegador, versión visible **1.0.2**, corte **01-12-2026**. Commit de interfaz final `91559521d99006efdfd0abe7b7b2b42ac366fadc`; [GitHub Pages completado con success](https://github.com/germaquintana/Metacanon_dashborad/actions/runs/46735256791). Los commits intermedios se conservan; las correcciones posteriores al primer despliegue respondieron a observaciones de legibilidad, conservación de filtros y caché.

### Recorrido 1 · indicador a tarea y vuelta

En la web publicada: `General → En espera (22) → Residuos (5/28) → GA-T-2026-0087 → Volver a mi selección`. Los cinco códigos explicativos fueron **0006, 0007, 0057, 0087 y 0103**, con prefijo GA-T-2026. La ficha mostró código, descripción depurada, próxima acción, naturaleza de plazo y vínculo Trello. Al volver mantuvo `status=waiting`, cinco registros y **scrollY 1053 antes/después**. PASS.

La combinación adicional `En espera + Residuos + Condicionada` mostró **4** registros. La ficha y la vuelta conservaron ambos filtros y cuatro registros. PASS.

### Recorrido 2 · mapa a tarjeta y vuelta a línea

Se verificaron **6 nodos de ámbito, 13 líneas y 19 relaciones de pertenencia** en el nivel global. Con En espera activo: `Mapa → Residuos → GA-T-2026-0087 → Trello T1VGPMbM → mapa → lista de la línea`.

El enlace a Trello abrió realmente `https://trello.com/c/T1VGPMbM`. El navegador de prueba mostró **“Sign up to see this board”** y el embed **“Sign in to Trello to view this card”**: **contenido privado NO leído en el navegador**. La descripción sí se leyó mediante el conector autorizado, distinguiendo esa identidad y permisos de los del visitante de Pages. No se inició otro flujo de autorización ni se pidieron tokens. La ficha pública permaneció legible y su alternativa de acceso disponible.

La vuelta a mapa conservó el encuadre SVG **`-30 -25 1384.04375 892`** antes/después. La vuelta a línea mantuvo `scope=laboral&status=waiting`, cinco registros y el contexto. **Navegación: PASS. Lectura privada integrada: requiere sesión de Trello con acceso; no acreditada en este navegador.**

### Pantalla estrecha

Prueba reproducible con [viewport de 390 px](https://germaquintana.github.io/Metacanon_dashborad/tests/responsive.html), cargando la web publicada real en un iframe. Ancho útil medido **375 px**, descontando barra de desplazamiento. En portada, línea, ficha y mapa: **scrollWidth=clientWidth=375**, sin desbordamiento horizontal de página. El rastro conserva desplazamiento propio.

Se probó selección, filtro de modalidad, apertura de ficha y regreso. La combinación de cuatro registros se conservó. La versión 1.0.2 mostró el mapa móvil en una columna, cinco tareas filtradas y primer nodo de tarea `translate(40,360)`. Se revisaron capturas de portada, ficha y mapa. PASS en este viewport de navegador; no se infiere una prueba física de dispositivo.

### Paridad HTTP y readback

Tras el despliegue final, **7/7 recursos HTTP 200**, con bytes iguales al checkout publicado. SHA Git de blob observado por HTTP:

| Recurso | SHA |
|---|---|
| index.html | `b1c13309b6c83834571bd575dbf1078508fb9325` |
| styles.css | `1d0bd1139d24fab333be2601068d4cbd765ed6d3` |
| app.mjs | `c6876a5b94a03529f0e26280ba562ed0cbbd61c7` |
| model.mjs | `5515664b711acbe9bc2210fd71b4cddecdc63404` |
| graph.mjs | `85320648f9bf4fb1e169ac23dd6624bc585700a3` |
| snapshot.json | `c5ebdfaa64de8566fb9079de7674989086af4c5a` |
| tests/responsive.html | `0da73ff3dd391c6faa96d6f976b8984feadfe967` |

La actualización de documentación posterior no cambia estos recursos de interfaz ni el corte.

## Resultado y actualización

El usuario puede pasar de una cifra a sus registros y próxima acción sin un paso obligatorio por Markdown. El mapa es un grafo navegable y las líneas tienen URL propia. El contenido completo de Trello conserva control de acceso externo. Las cifras son una proyección fechada, no eficacia horaria ni sincronización autónoma.

Para actualizar: revisar fuente y versión, preparar solo la siguiente proyección autorizada, reconciliar identidades/unidades/plazos, ejecutar pruebas, publicar con CAS y comprobar web. No se han creado tareas, repositorios, sitios, automatizaciones ni datos operativos de origen.
