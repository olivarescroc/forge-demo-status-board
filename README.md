<div align="center">

# Forge Demo Status Board

Tablero de estado de proyectos hecho como SPA estática, sin dependencias y listo para abrir en cualquier navegador moderno.

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=111" alt="JavaScript Vanilla" />
  <img src="https://img.shields.io/badge/Dependencias-0-2EA043?style=flat-square" alt="Sin dependencias" />
  <img src="https://img.shields.io/badge/Smoke%20test-OK-2EA043?style=flat-square" alt="Smoke test" />
</p>

</div>

## Qué muestra

- estado de proyectos en tarjetas claras y legibles
- prioridad, responsable y fecha de último cambio
- filtro por estado
- búsqueda por nombre, responsable o descripción
- toggle `Solo críticos`
- badge `Sin movimiento` para proyectos sin cambios recientes

## Stack

- `HTML`
- `CSS`
- `JavaScript` vanilla
- `JSON` local como dataset demo
- `Node.js` solo para el smoke test

## Estructura

```text
forge-demo-status-board/
├─ data/projects.json
├─ index.html
├─ scripts/smoke-test.js
├─ specs/
├─ src/app.js
├─ src/styles.css
└─ tasks/
```

## Vista rápida

- `index.html`: entrada principal
- `src/app.js`: render, filtros, búsqueda y métricas de estado
- `src/styles.css`: layout, tema y responsive
- `data/projects.json`: proyectos demo
- `scripts/smoke-test.js`: validación básica sin dependencias externas

## Cómo probarlo

### Abrirlo directo

Abre `index.html` en un navegador moderno.

### Servirlo localmente

```bash
python3 -m http.server 18081 --bind 127.0.0.1
```

Luego abre:

```text
http://127.0.0.1:18081
```

## Smoke test

```bash
node scripts/smoke-test.js
```

Salida esperada:

```text
OK: smoke test completado
```

## Pruebas visuales recomendadas

1. escribe `Lucía` en el buscador
2. debe quedar visible `Analytics API`
3. debe verse el badge `Sin movimiento`
4. activa `Solo críticos`
5. deben quedar solo proyectos de prioridad `Alta` o estado `Bloqueado`

## Notas

- no requiere `npm install`
- no requiere backend
- no usa base de datos; todo sale del archivo `data/projects.json`
- sirve como demo simple para flujos de desarrollo agentic con OpenClaw