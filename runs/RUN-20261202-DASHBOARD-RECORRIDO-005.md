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

Estado: **WEB_VERIFICADA**.

- Commit de interfaz: [`aed2c780e71d3e6b88deafc9b224d15faeb06c66`](https://github.com/germaquintana/Metacanon_dashborad/commit/aed2c780e71d3e6b88deafc9b224d15faeb06c66), descendiente directo de la base conciliada; actualización de `main` con SHA esperado, sin fuerza.
- [GitHub Pages, ejecución 46890712460](https://github.com/germaquintana/Metacanon_dashborad/actions/runs/46890712460): build, deploy y reporte completados con éxito para ese commit. Finalización informada: 02-12-2026 10:22:55 Chile.
- HTTP 200 e igualdad byte a byte con el commit de interfaz para `index.html`, CSS, los cinco módulos JavaScript, manual y proyección. `snapshot.json` conserva exactamente el blob `ddf29976c3cc30e5ad9047721325a5c071c720ac`.

| Prueba en la web publicada | Observación efectiva | Resultado |
|---|---|---|
| Bienvenida → Laboral → Planificación climática → Fichas, alineamiento e indicadores → GA-T-2026-0033 | Saludo, seis ámbitos y objetivos de cinco niveles; filtro Humana conservado | PASS |
| P06: producto parcial y decisión pendiente | 44/44 elaboradas, 0/44 validadas, primera subtarea «Completada documentalmente», ratificación humana pendiente | PASS |
| Preparar y copiar | Instrucción con código, fuente vigente a revalidar, corte, objetivos y siguiente acción; confirmación visible de copia; sin ejecución | PASS |
| P06 → ficha completa → regreso | Misma URL guiada con ámbito, línea, actividad, modalidad y `work=1`; preparación abierta; desplazamiento 328 px antes y después de un clic nativo en enlace visible | PASS |
| En espera → Residuos → GA-T-2026-0087 → regreso | 22 registros globales; 5 en la línea; vínculo `https://trello.com/c/T1VGPMbM`; vuelve a los mismos 5 | PASS |
| Espera + Residuos + Condicionada → actividad | 4 coincidencias en línea; 2 en Reciclaje municipal, establecimientos y comunidad: GA-T-2026-0057 y 0087 | PASS |
| Esa selección → mapa → nodo 0087 → ficha → regreso | Mapa con 2 tareas, tarjeta vinculada correcta y retorno con estado, modalidad, actividad y línea intactos | PASS |
| Pantalla estrecha, marco de 390 px | Ancho útil 375 px y `scrollWidth=375`: sin desborde horizontal; saludo, elección de ámbito/línea/actividad/tarea, preparación, ficha y retorno operables | PASS |

El vínculo de P06 comprobado es `https://trello.com/c/yJskACzs`. En esta entrega se verificaron los vínculos y la navegación de la ficha; **no se afirma lectura nueva del contenido privado de Trello**. La sesión, las autorizaciones y las limitaciones del lector permanecen como en la entrega anterior.

URL entregable: https://germaquintana.github.io/Metacanon_dashborad/#/recorrido

## Continuidad

La vista está publicada y el manual incluye el nuevo camino. Próxima mejora editorial posible: contrastar los objetivos orientadores con los objetivos formalmente acordados en cada origen, cuando exista una instrucción y una proyección autorizada para ello. No se reemplazaron metas ni se crearon tareas de operación.

Registro de verificación completado: 2026-12-02T10:28:31-03:00.
