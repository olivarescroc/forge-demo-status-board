# status-board-demo

- Date: 2026-04-03
- Owner: Forge
- Status: draft

## Goal

Crear un proyecto demo nuevo fuera de `.forge` que entregue una SPA estática sin dependencias para visualizar el estado de varios proyectos con una UI agradable y usable en desktop y mobile.

## Scope

- In scope:
  - estructura inicial del proyecto
  - README.md y AGENTS.md del repo
  - SPA estática con tarjetas de proyecto
  - filtro por estado
  - datos de ejemplo en JSON local
  - smoke test sin dependencias
- Out of scope:
  - backend
  - persistencia
  - autenticación
  - bundlers o frameworks

## Constraints

- Stack constraints: solo HTML/CSS/JS sin dependencias externas
- Runtime/deploy constraints: debe funcionar como sitio estático local o en hosting estático
- Security/data constraints: usar únicamente datos de ejemplo locales

## Acceptance criteria

1. Existe el proyecto en `/home/node/projects/forge-demo-status-board`.
2. La app muestra tarjetas con nombre, estado, prioridad, último cambio y responsable.
3. Existe un filtro por estado funcional.
4. La interfaz es responsive y usable en desktop y mobile.
5. `data/projects.json` contiene JSON válido con datos de ejemplo.
6. Existe un smoke test sin dependencias y pasa correctamente.

## Validation plan

- Ejecutar `node scripts/smoke-test.js`
- Revisar que los archivos principales existan y que el JSON sea parseable
