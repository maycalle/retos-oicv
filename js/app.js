import { CHALLENGES_CATALOG, NEW_CONCEPTS_CATALOG, REVIEWS_CATALOG } from '../data/catalog.js';
import { initPyodide, subscribePyodideStatus } from './pyodide-runner.js';
import {
  downloadProgressFile,
  getLastExportedAt,
  getStudentName,
  getTheme,
  hasAnySavedProgress,
  importProgressFromText,
  isDirtySinceExport,
  loadState,
  setStudentName,
  setTheme,
  subscribeStorage,
} from './storage.js';
import { renderChallengeView } from './views/challenge-view.js';
import { renderConceptDetailView, renderConceptsListView } from './views/concepts-view.js';
import { renderHomeView } from './views/home-view.js';
import { renderTeacherView } from './views/teacher-view.js';

const appRoot = document.getElementById('app');
let currentCleanup = null;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildShell() {
  appRoot.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <a href="#/" class="brand">
          <span class="brand-mark">PY</span>
          <span>Cuaderno OICV</span>
        </a>

        <nav class="nav-links" aria-label="Navegación principal">
          <a href="#/" class="nav-link" data-nav="home">Inicio</a>
          <a href="#/conceptos" class="nav-link" data-nav="concepts">Conceptos</a>
          <a href="#/reto/reto-01-ooiiccvv" class="nav-link" data-nav="challenge">Retos</a>
          <a href="#/docente" class="nav-link" data-nav="teacher">Docente</a>
        </nav>

        <div class="topbar-actions">
          <button type="button" class="btn btn-sm" id="btn-portability-modal" title="Descargar o cargar tu progreso (.json)">
            <span id="portability-dirty-dot" class="dirty-dot hidden"></span>
            <span id="portability-btn-label">Guardar / Cargar</span>
          </button>
          <span id="py-status-pill" class="py-status" title="Motor de ejecución Python en navegador">
            <span class="py-dot"></span>
            <span id="py-status-text">Cargando Python...</span>
          </span>
          <button type="button" class="btn btn-icon btn-sm" id="btn-theme-toggle" title="Cambiar tema claro/oscuro">
            Modo oscuro
          </button>
        </div>
      </div>
    </header>

    <main id="view-root" class="container"></main>
  `;
}

function updateActiveNav(routeName) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === routeName);
  });
}

function updateThemeButton(theme) {
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) {
    btn.textContent = theme === 'dark' ? 'Modo claro' : 'Modo oscuro';
  }
}

function updatePortabilityButton() {
  const btn = document.getElementById('btn-portability-modal');
  const dot = document.getElementById('portability-dirty-dot');
  const label = document.getElementById('portability-btn-label');
  if (!btn || !dot || !label) return;

  const dirty = isDirtySinceExport();
  btn.classList.toggle('btn-dirty', dirty);
  dot.classList.toggle('hidden', !dirty);
  label.textContent = dirty ? 'Guardar cambios' : 'Guardar / Cargar';
}

function openPortabilityModal(onImported) {
  const existing = document.getElementById('portability-modal');
  if (existing) existing.remove();

  const lastExport = getLastExportedAt();
  const dirty = isDirtySinceExport();
  const formattedExport = lastExport
    ? new Date(lastExport).toLocaleString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  const modal = document.createElement('div');
  modal.id = 'portability-modal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="portability-title">
      <div class="challenge-card-top">
        <span class="badge badge-theory">Clase ↔ Casa</span>
        <button type="button" class="btn btn-sm" id="close-portability-top">Cerrar</button>
      </div>
      <h2 id="portability-title" style="margin: 0.7rem 0 0.35rem;">Guardar o cargar tu progreso</h2>
      <p class="muted" style="margin: 0 0 0.9rem; font-size: 0.9rem;">
        Descarga un archivo <code>.json</code> con tu código, pistas, pruebas y reflexiones para continuar en otro ordenador o entregarlo en Aules.
      </p>

      <div style="margin-bottom: 0.9rem;">
        <label for="student-name-input" style="display:block; font-weight:600; font-size:0.88rem; margin-bottom:0.3rem;">
          Tu nombre o alias (opcional, para identificar el archivo)
        </label>
        <input
          type="text"
          id="student-name-input"
          class="text-input"
          placeholder="Ej. Laura Navarro"
          value="${escapeHtml(getStudentName())}"
        />
      </div>

      <div id="portability-status-box" class="callout ${dirty ? 'callout-hint' : 'callout-statement'}" style="margin: 0.75rem 0;">
        ${
          dirty
            ? '<strong>Tienes cambios sin descargar.</strong> Guarda tu archivo <code>.json</code> antes de cerrar sesión si cambias de ordenador.'
            : formattedExport
            ? `Última copia descargada: <strong>${escapeHtml(formattedExport)}</strong>.`
            : 'Todavía no has descargado ninguna copia en este navegador.'
        }
      </div>

      <div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-top: 0.9rem;">
        <button type="button" class="btn btn-primary" id="btn-modal-download">Descargar progreso (.json)</button>
        <button type="button" class="btn" id="btn-modal-upload">Cargar progreso (.json)</button>
        <input type="file" id="modal-import-input" accept=".json,application/json" class="hidden" />
      </div>

      <div id="portability-feedback" style="margin-top: 0.85rem;"></div>
    </div>
  `;

  const close = () => modal.remove();
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  modal.querySelector('#close-portability-top').addEventListener('click', close);

  const nameInput = modal.querySelector('#student-name-input');
  nameInput.addEventListener('input', () => {
    setStudentName(nameInput.value);
  });

  const feedbackEl = modal.querySelector('#portability-feedback');
  const statusBox = modal.querySelector('#portability-status-box');

  modal.querySelector('#btn-modal-download').addEventListener('click', () => {
    setStudentName(nameInput.value);
    const res = downloadProgressFile();
    statusBox.className = 'callout callout-statement';
    statusBox.innerHTML = 'Tu copia está actualizada y descargada.';
    feedbackEl.innerHTML = `<div class="callout callout-pass" style="margin:0;">Archivo descargado: <code>${escapeHtml(
      res.filename
    )}</code></div>`;
    if (typeof onImported === 'function') onImported();
  });

  const fileInput = modal.querySelector('#modal-import-input');
  modal.querySelector('#btn-modal-upload').addEventListener('click', () => {
    fileInput.value = '';
    fileInput.click();
  });

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;

    if (
      hasAnySavedProgress() &&
      !window.confirm(
        'Al cargar un archivo se reemplazará el progreso guardado actualmente en este navegador. ¿Quieres continuar?'
      )
    ) {
      return;
    }

    try {
      const text = await file.text();
      const catalog = {
        challenges: CHALLENGES_CATALOG,
        reviews: REVIEWS_CATALOG,
        newConcepts: NEW_CONCEPTS_CATALOG,
      };
      const res = importProgressFromText(text, catalog);
      if (!res.ok) {
        feedbackEl.innerHTML = `<div class="callout callout-fail" style="margin:0;">${escapeHtml(
          res.error
        )}</div>`;
        return;
      }
      nameInput.value = res.studentName || '';
      statusBox.className = 'callout callout-pass';
      statusBox.innerHTML = `<strong>Progreso cargado correctamente.</strong> Retos iniciados: ${res.statsSummary.startedCount}, pruebas superadas: ${res.statsSummary.testsPassedTotal}.`;
      feedbackEl.innerHTML = '';
      if (typeof onImported === 'function') onImported();
    } catch {
      feedbackEl.innerHTML =
        '<div class="callout callout-fail" style="margin:0;">No se pudo leer el archivo seleccionado.</div>';
    }
  });

  document.body.appendChild(modal);
}

function renderRoute() {
  if (typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }

  const viewRoot = document.getElementById('view-root');
  const hash = window.location.hash || '#/';

  if (hash.startsWith('#/reto/')) {
    const challengeId = hash.slice('#/reto/'.length).trim();
    updateActiveNav('challenge');
    currentCleanup = renderChallengeView(viewRoot, challengeId);
    window.scrollTo(0, 0);
    return;
  }

  if (hash.startsWith('#/concepto/')) {
    const conceptId = hash.slice('#/concepto/'.length).trim();
    updateActiveNav('concepts');
    currentCleanup = renderConceptDetailView(viewRoot, conceptId);
    window.scrollTo(0, 0);
    return;
  }

  if (hash === '#/conceptos') {
    updateActiveNav('concepts');
    renderConceptsListView(viewRoot);
    window.scrollTo(0, 0);
    return;
  }

  if (hash === '#/docente') {
    updateActiveNav('teacher');
    renderTeacherView(viewRoot, {
      reviews: REVIEWS_CATALOG,
      newConcepts: NEW_CONCEPTS_CATALOG,
    });
    window.scrollTo(0, 0);
    return;
  }

  updateActiveNav('home');
  renderHomeView(viewRoot, {
    reviews: REVIEWS_CATALOG,
    newConcepts: NEW_CONCEPTS_CATALOG,
    onRerender: renderRoute,
    onOpenPortability: () => openPortabilityModal(renderRoute),
  });
  window.scrollTo(0, 0);
}

function bootstrap() {
  loadState();
  const initialTheme = setTheme(getTheme());
  buildShell();
  updateThemeButton(initialTheme);

  const themeBtn = document.getElementById('btn-theme-toggle');
  themeBtn.addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    updateThemeButton(next);
  });

  document.getElementById('btn-portability-modal').addEventListener('click', () => {
    openPortabilityModal(renderRoute);
  });
  subscribeStorage(updatePortabilityButton);

  const pyPill = document.getElementById('py-status-pill');
  const pyText = document.getElementById('py-status-text');
  subscribePyodideStatus((st, err) => {
    if (!pyPill || !pyText) return;
    pyPill.classList.remove('ready', 'error');
    if (st === 'ready') {
      pyPill.classList.add('ready');
      pyText.textContent = 'Python listo';
    } else if (st === 'error') {
      pyPill.classList.add('error');
      pyText.textContent = 'Error Python';
      pyPill.title = err || 'No se pudo cargar Pyodide';
    } else {
      pyText.textContent = 'Cargando Python...';
    }
  });

  initPyodide();
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
}

bootstrap();
