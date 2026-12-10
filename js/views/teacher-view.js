import { CHALLENGES_CATALOG, NEW_CONCEPTS_CATALOG, REVIEWS_CATALOG } from '../../data/catalog.js';
import { getChallengeById } from '../../data/retos/index.js';
import { getGlobalStats, validateProgressPayload } from '../storage.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function csvCell(value) {
  const str = String(value ?? '');
  if (/[;"\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatDate(iso) {
  if (!iso) return 'Sin fecha';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function buildClassCsv(records, catalog) {
  const headers = [
    'Alumno',
    'Archivo',
    'Fecha exportacion',
    'Conceptos consultados',
    'Conceptos superados',
    'Retos iniciados',
    'Retos completados',
    'Pruebas superadas',
    'Pistas usadas',
    'Soluciones consultadas',
  ];

  const rows = [headers.map(csvCell).join(';')];
  for (const rec of records) {
    const stats = getGlobalStats(catalog, rec.data);
    rows.push(
      [
        rec.displayName,
        rec.filename,
        rec.exportedAt || '',
        `${stats.conceptsViewed}/${stats.availableConceptsCount}`,
        `${stats.conceptsPassed}/${stats.availableConceptsCount}`,
        stats.startedCount,
        stats.completedCount,
        stats.testsPassedTotal,
        stats.totalHintsUsed,
        stats.solutionsViewedCount,
      ]
        .map(csvCell)
        .join(';')
    );
  }

  return '\uFEFF' + rows.join('\r\n');
}

function downloadCsvFile(csvText) {
  const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `seguimiento-oicv-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function renderTeacherView(root, { reviews = REVIEWS_CATALOG, newConcepts = NEW_CONCEPTS_CATALOG } = {}) {
  const catalog = {
    challenges: CHALLENGES_CATALOG,
    reviews,
    newConcepts,
  };

  let loadedRecords = [];
  let loadErrors = [];
  let selectedIdx = -1;

  async function processFiles(fileList) {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    const nextErrors = [];
    for (const file of files) {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const check = validateProgressPayload(parsed);
        if (!check.ok) {
          nextErrors.push(`${file.name}: ${check.error}`);
          continue;
        }
        const norm = check.normalized;
        const displayName =
          norm.studentName || file.name.replace(/\.json$/i, '').replace(/^progreso-oicv-/, '');

        const record = {
          filename: file.name,
          displayName,
          exportedAt: norm.exportedAt,
          data: norm.data,
        };

        const existingIdx = loadedRecords.findIndex((r) => r.filename === file.name);
        if (existingIdx >= 0) {
          loadedRecords[existingIdx] = record;
        } else {
          loadedRecords.push(record);
        }
      } catch {
        nextErrors.push(`${file.name}: archivo JSON ilegible o dañado.`);
      }
    }

    loadErrors = nextErrors;
    if (loadedRecords.length > 0 && selectedIdx < 0) {
      selectedIdx = 0;
    }
    render();
  }

  function renderStudentDetail(rec) {
    const challengeEntries = Object.entries(rec.data.challenges || {});
    if (challengeEntries.length === 0) {
      return `
        <div class="card student-detail-panel">
          <h3 style="margin-top:0;">Detalle de ${escapeHtml(rec.displayName)}</h3>
          <p class="muted">Este archivo no tiene todavía ningún reto iniciado.</p>
        </div>
      `;
    }

    return `
      <div class="card student-detail-panel">
        <div class="panel-header">
          <h3>Detalle de ${escapeHtml(rec.displayName)}</h3>
          <span class="soft" style="font-size: 0.84rem;">Archivo: <code>${escapeHtml(rec.filename)}</code></span>
        </div>

        ${challengeEntries
          .map(([chId, cs]) => {
            const catItem = CHALLENGES_CATALOG.find((c) => c.id === chId);
            const fullCh = getChallengeById(chId);
            const title = catItem ? `Reto ${catItem.order}: ${catItem.title}` : chId;
            const refl = cs.reflection || { concepts: [], answers: {} };
            const answers = refl.answers || {};
            const hasAnswers = Object.values(answers).some((v) => String(v || '').trim() !== '');

            return `
              <div class="callout callout-statement" style="margin-bottom: 1rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                  <strong>${escapeHtml(title)}</strong>
                  <div class="tag-row" style="margin:0;">
                    <span class="badge ${cs.completed ? 'badge-available' : 'badge-hint'}">
                      ${cs.completed ? 'Completado' : `Fase ${cs.currentPhase || 1}/7`}
                    </span>
                    <span class="badge">Pruebas: ${cs.testsPassed || 0}/${cs.testsTotal || 0}</span>
                    <span class="badge badge-hint">Pistas: ${cs.hintsUnlocked || 0}</span>
                    <span class="badge ${cs.solutionViewed ? 'badge-theory' : ''}">
                      Solución vista: ${cs.solutionViewed ? 'Sí' : 'No'}
                    </span>
                  </div>
                </div>

                ${
                  cs.pseudocode && cs.pseudocode.trim()
                    ? `<div style="margin-top:0.75rem;">
                        <strong style="font-size:0.86rem;">Plan / Pseudocódigo:</strong>
                        <pre><code>${escapeHtml(cs.pseudocode)}</code></pre>
                      </div>`
                    : ''
                }

                <div style="margin-top:0.75rem;">
                  <strong style="font-size:0.86rem;">Último código Python:</strong>
                  <pre><code>${escapeHtml(cs.code || '(sin código escrito)')}</code></pre>
                </div>

                ${
                  (refl.concepts && refl.concepts.length > 0) || hasAnswers
                    ? `<div style="margin-top:0.75rem; font-size:0.88rem;">
                        <strong>Reflexión final:</strong>
                        ${
                          refl.concepts && refl.concepts.length > 0
                            ? `<div class="tag-row">${refl.concepts
                                .map((c) => `<span class="badge badge-theory">${escapeHtml(c)}</span>`)
                                .join('')}</div>`
                            : ''
                        }
                        ${Object.entries(answers)
                          .filter(([, val]) => String(val || '').trim() !== '')
                          .map(([qid, val]) => {
                            const qDef = fullCh?.reflectionQuestions?.find((q) => q.id === qid);
                            return `<p style="margin:0.35rem 0;"><em>${escapeHtml(
                              qDef ? qDef.label : qid
                            )}:</em> ${escapeHtml(val)}</p>`;
                          })
                          .join('')}
                      </div>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function render() {
    const totalStudents = loadedRecords.length;
    let sumCompleted = 0;
    let sumTests = 0;
    let sumSolutions = 0;

    for (const rec of loadedRecords) {
      const st = getGlobalStats(catalog, rec.data);
      sumCompleted += st.completedCount;
      sumTests += st.testsPassedTotal;
      sumSolutions += st.solutionsViewedCount;
    }

    root.innerHTML = `
      <div class="breadcrumb"><a href="#/">Inicio</a> / Panel Docente</div>

      <div class="challenge-topbar">
        <div>
          <span class="badge badge-theory">Seguimiento offline · 100 % navegador</span>
          <h1 style="margin: 0.35rem 0 0.25rem; font-size: 1.6rem;">Panel Docente de Seguimiento</h1>
          <p class="muted" style="margin: 0;">
            Carga los archivos <code>.json</code> entregados por tus alumnos para revisar avances, pruebas, pistas usadas, soluciones consultadas, código y reflexiones. Ningún archivo sale de tu ordenador.
          </p>
        </div>
      </div>

      <div class="card" style="margin-bottom: 1.25rem;">
        <div id="teacher-dropzone" class="dropzone">
          <p style="margin: 0 0 0.6rem; font-weight: 600;">
            Arrastra aquí los archivos <code>.json</code> de tus alumnos o selecciónalos desde tu carpeta
          </p>
          <p class="soft" style="margin: 0 0 0.9rem; font-size: 0.86rem;">
            Puedes seleccionar varios archivos a la vez (por ejemplo, toda la carpeta descargada de Aules).
          </p>
          <input type="file" id="teacher-file-input" accept=".json,application/json" multiple class="hidden" />
          <button type="button" class="btn btn-primary" id="btn-select-files">Seleccionar archivos .json</button>
        </div>

        ${
          loadErrors.length > 0
            ? `<div class="callout callout-fail" style="margin-top: 0.9rem; margin-bottom: 0;">
                <div class="callout-title">Algunos archivos no se pudieron cargar</div>
                <ul style="margin: 0; padding-left: 1.2rem;">
                  ${loadErrors.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
                </ul>
              </div>`
            : ''
        }
      </div>

      ${
        totalStudents === 0
          ? `<div class="callout callout-statement">
              Todavía no has cargado ningún archivo de progreso. Cuando un alumno pulse <strong>Guardar / Cargar → Descargar progreso (.json)</strong>, podrás abrir su archivo aquí.
            </div>`
          : `
          <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); margin-bottom: 1.1rem;">
            <div class="stat-box">
              <div class="stat-value">${totalStudents}</div>
              <div class="stat-label">Alumnos cargados</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${sumCompleted}</div>
              <div class="stat-label">Retos completados (total)</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${sumTests}</div>
              <div class="stat-label">Pruebas superadas (total)</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${sumSolutions}</div>
              <div class="stat-label">Consultas de solución</div>
            </div>
          </div>

          <div class="panel-header">
            <h2 style="margin:0; font-size: 1.18rem;">Resumen de la clase</h2>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" class="btn btn-success btn-sm" id="btn-export-csv">Exportar tabla a CSV (Excel)</button>
              <button type="button" class="btn btn-sm" id="btn-clear-records">Limpiar lista</button>
            </div>
          </div>

          <div class="teacher-table-wrap">
            <table class="teacher-table">
              <thead>
                <tr>
                  <th>Alumno</th>
                  <th>Fecha copia</th>
                  <th>Conceptos</th>
                  <th>Retos</th>
                  <th>Pruebas</th>
                  <th>Pistas</th>
                  <th>Solución vista</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                ${loadedRecords
                  .map((rec, idx) => {
                    const st = getGlobalStats(catalog, rec.data);
                    return `
                      <tr class="${idx === selectedIdx ? 'is-selected' : ''}">
                        <td><strong>${escapeHtml(rec.displayName)}</strong></td>
                        <td class="soft">${escapeHtml(formatDate(rec.exportedAt))}</td>
                        <td>${st.conceptsViewed}/${st.availableConceptsCount} (${st.conceptsPassed} OK)</td>
                        <td>${st.completedCount} comp. / ${st.startedCount} inic.</td>
                        <td>${st.testsPassedTotal}</td>
                        <td>${st.totalHintsUsed}</td>
                        <td>${st.solutionsViewedCount}</td>
                        <td>
                          <button type="button" class="btn btn-sm btn-view-student" data-idx="${idx}">
                            ${idx === selectedIdx ? 'Viendo' : 'Ver detalle'}
                          </button>
                        </td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>

          ${selectedIdx >= 0 && loadedRecords[selectedIdx] ? renderStudentDetail(loadedRecords[selectedIdx]) : ''}
        `
      }
    `;

    const fileInput = root.querySelector('#teacher-file-input');
    const selectBtn = root.querySelector('#btn-select-files');
    const dropzone = root.querySelector('#teacher-dropzone');

    selectBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => processFiles(fileInput.files));

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('is-dragover');
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      processFiles(e.dataTransfer?.files);
    });

    root.querySelectorAll('.btn-view-student').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedIdx = Number(btn.dataset.idx);
        render();
      });
    });

    const csvBtn = root.querySelector('#btn-export-csv');
    if (csvBtn) {
      csvBtn.addEventListener('click', () => {
        const csv = buildClassCsv(loadedRecords, catalog);
        downloadCsvFile(csv);
      });
    }

    const clearBtn = root.querySelector('#btn-clear-records');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        loadedRecords = [];
        loadErrors = [];
        selectedIdx = -1;
        render();
      });
    }
  }

  render();
}
