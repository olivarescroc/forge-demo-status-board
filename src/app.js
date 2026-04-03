const dataUrl = './data/projects.json';
const grid = document.getElementById('projects-grid');
const filter = document.getElementById('status-filter');
const searchInput = document.getElementById('search-input');
const criticalToggle = document.getElementById('critical-toggle');
const summary = document.getElementById('summary');
const template = document.getElementById('project-card-template');
const STALE_DAYS = 21;

let allProjects = [];

function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(date);
}

function daysSince(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);

  return Math.floor((today - date) / (1000 * 60 * 60 * 24));
}

function isCritical(project) {
  return project.priority === 'Alta' || project.status === 'Bloqueado';
}

function isStale(project) {
  return daysSince(project.lastChange) > STALE_DAYS;
}

function buildSummary(projects) {
  const totals = projects.reduce((acc, project) => {
    acc[project.status] = (acc[project.status] || 0) + 1;
    return acc;
  }, {});

  const staleTotal = projects.filter(isStale).length;

  summary.innerHTML = [
    ...Object.entries(totals).map(
      ([status, total]) => `<span class="summary-pill">${status}: <strong>${total}</strong></span>`
    ),
    `<span class="summary-pill stale-summary">Sin movimiento: <strong>${staleTotal}</strong></span>`
  ].join('');
}

function renderProjects(projects) {
  grid.innerHTML = '';

  if (!projects.length) {
    grid.innerHTML = '<div class="empty-state card">No hay proyectos para los filtros seleccionados.</div>';
    return;
  }

  const fragment = document.createDocumentFragment();

  projects.forEach((project) => {
    const node = template.content.cloneNode(true);

    node.querySelector('.project-name').textContent = project.name;
    node.querySelector('.project-priority').textContent = project.priority;
    node.querySelector('.project-updated').textContent = formatDate(project.lastChange);
    node.querySelector('.project-owner').textContent = project.owner;
    node.querySelector('.project-description').textContent = project.description;

    const statusPill = node.querySelector('.status-pill');
    statusPill.textContent = project.status;
    statusPill.dataset.status = project.status;

    const stalePill = node.querySelector('.stale-pill');
    if (isStale(project)) {
      stalePill.hidden = false;
      stalePill.textContent = `Sin movimiento · ${daysSince(project.lastChange)} días`;
    }

    fragment.appendChild(node);
  });

  grid.appendChild(fragment);
}

function applyFilters() {
  const statusValue = filter.value;
  const searchValue = searchInput.value.trim().toLowerCase();
  const onlyCritical = criticalToggle.checked;

  const filtered = allProjects.filter((project) => {
    const matchesStatus = statusValue === 'all' || project.status === statusValue;
    const haystack = [project.name, project.owner, project.description].join(' ').toLowerCase();
    const matchesSearch = !searchValue || haystack.includes(searchValue);
    const matchesCritical = !onlyCritical || isCritical(project);

    return matchesStatus && matchesSearch && matchesCritical;
  });

  buildSummary(filtered);
  renderProjects(filtered);
}

function buildFilterOptions(projects) {
  const statuses = [...new Set(projects.map((project) => project.status))].sort();
  statuses.forEach((status) => {
    const option = document.createElement('option');
    option.value = status;
    option.textContent = status;
    filter.appendChild(option);
  });
}

async function loadProjects() {
  try {
    const response = await fetch(dataUrl);
    if (!response.ok) {
      throw new Error(`No se pudo cargar ${dataUrl}`);
    }

    allProjects = await response.json();
    buildFilterOptions(allProjects);
    applyFilters();
  } catch (error) {
    grid.innerHTML = `<div class="empty-state card">Error cargando proyectos: ${error.message}</div>`;
  }
}

filter.addEventListener('change', applyFilters);
searchInput.addEventListener('input', applyFilters);
criticalToggle.addEventListener('change', applyFilters);
loadProjects();
