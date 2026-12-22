# Mapa de actores · 22 de diciembre de 2026

Se sustituye la vista circular paginada por un mapa navegable de agrupaciones con búsqueda, foco en actor, ficha, zoom y desplazamiento. Reutiliza sin cambios `actores.json` (148 personas, corte 21-12-2026); sus aristas representan agrupaciones a partir de los campos institución y unidad, no vínculos personales, intensidad o jerarquía. Los registros con institución sin confirmar quedan disponibles por búsqueda. No se integró la versión 3 de la planilla interna ni se publica dato nuevo de ella. Actualización de datos manual.

Base dashboard: 98b1b4fac2fd3283aa46d8072ffdf81abf6b284c. QA local: node --check en app y actors; tests/check.mjs, tests/guide.mjs, tests/explorar.mjs y tests/quality.mjs; comprobación de 148 personas, 226 nodos y extremos válidos de las 145 agrupaciones. El motor de navegador local no está disponible; la verificación visual y de Pages queda pendiente. Conservar restricciones de publicación y acceso.
