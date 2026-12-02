# RUN-20261202-DASHBOARD-RECORRIDO-005

- Inicio de esta conciliación y QA: 2026-12-02T10:21:33-03:00 (America/Santiago).
- Encargo: añadir una vista pedagógica que conecte visión global, ámbito, objetivo de línea, actividad, tarea y siguiente acción, manteniendo el dashboard y sus permisos.
- Autorización: instrucción expresa del titular para implementar la vista adicional y continuarla en este chat. No se amplía la proyección privada autorizada ni se modifican orígenes.

## Fuentes y concurrencia

Base de interfaz y proyección conciliada: `main` `7b50aece3721aca3296992e1088966bba9e3f230`, árbol `2ea6472efd3f9b2b615374b1108e20c0d6da38e9`. El trabajo local anterior se concilió con el cambio P06 de otra conversación; `snapshot.json` permanece sin cambios (blob `ddf29976c3cc30e5ad9047721325a5c071c720ac`). No se adquiere ni se afirma un lock exclusivo; publicación mediante actualización de referencia con SHA esperado.

Se releyeron AGENTS del dashboard y del metacanon (`1c789afdf288d290203622985f29af5e1f476dae`), así como la cartera canónica (`547b2541f54ea269c2c76b69ca08a664618023f5`). La proyección procede de `cartera.json` privado `90d71de7b5ca4df612d38b39b7c9e9aed7b80bdc`, versión 1.0.3 y corte 01-12-2026. No se escribieron estados, tareas, Trello ni automatizaciones.

## Producto implementado

Interfaz 1.1.0. Ruta `#/recorrido`, entrada desde la navegación principal, General y la ficha. Bienvenida personal, seis ámbitos, objetivos orientadores de 13 líneas y 39 actividades, tareas reales y cadena de contribución visible. La tarea permite leer el siguiente paso y las subtareas, preparar una instrucción visible y copiable, y abrir la ficha completa con Trello conservando contexto. Un cierre produce una instrucción de consulta sin reapertura. Preparar o copiar no ejecuta trabajo ni registra avance.

`goals.mjs` contiene síntesis editoriales del trabajo ya público; no presenta metas institucionales aprobadas. `guide.mjs` reutiliza la proyección, filtros e historial existentes. Se actualizó el manual y se documentó la inspiración acotada en AMI/AWSNA en `docs/ARQUITECTURA.md`. No hay nuevas dependencias, alojamiento ni autenticación.

P06 conserva la producción de la otra conversación: 44/44 fichas elaboradas, 0/44 validadas, modalidad humana y primera subtarea completada documentalmente. Este rediseño no produjo esas fichas ni elevó esa producción a cierre de tarea.

## QA antes de publicar

- `node tests/check.mjs`: PASS con 140 registros de origen, 16 punteros aparte, 95 abordados, 10 cierres, 22 en espera, 23 subtareas y 91 vínculos Trello.
- `node tests/guide.mjs`: PASS; cobertura 6 ámbitos, 13 líneas, 39 actividades y 156 rutas de tarea; cadena de cinco niveles, pertenencia, enlaces profundos, intersecciones, texto de preparación, cierres e inmutabilidad de datos.
- Sintaxis de `app.mjs`, `model.mjs`, `graph.mjs`, `guide.mjs`, `goals.mjs`: PASS. `git diff --check`: PASS.
- Contenido privado de Trello: no se ha releído en esta entrega. El lector y los permisos continúan dependiendo del visitante; un vínculo o marco cargado no acredita lectura.

## Publicación y pruebas web

Pendientes al preparar este commit. Verificar versión servida, recorrido global hasta GA-T-2026-0033, preparación, ficha y regreso con contexto, filtros y ancho estrecho. Incorporar las observaciones reales a este mismo registro después del despliegue.

URL prevista: https://germaquintana.github.io/Metacanon_dashborad/#/recorrido
