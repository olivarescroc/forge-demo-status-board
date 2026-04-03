#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const requiredFiles = [
  'README.md',
  'AGENTS.md',
  'index.html',
  'src/styles.css',
  'src/app.js',
  'data/projects.json',
  'specs/2026-04-03-status-board-demo.md',
  'tasks/2026-04-03-status-board-demo.md'
];

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exit(1);
}

requiredFiles.forEach((file) => {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) {
    fail(`Falta el archivo requerido: ${file}`);
  }
});

const jsonPath = path.join(root, 'data/projects.json');
try {
  const raw = fs.readFileSync(jsonPath, 'utf8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    fail('data/projects.json debe contener un array');
  }
} catch (error) {
  fail(`data/projects.json no es JSON válido: ${error.message}`);
}

console.log('OK: smoke test completado');
