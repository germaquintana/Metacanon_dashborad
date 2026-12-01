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

Pendiente registrar la evidencia posterior al despliegue. No se declara verificación web por el solo commit o por las pruebas locales.
