import { BLOCKS, CHALLENGES_CATALOG } from '../../data/catalog.js';
import {
  downloadProgressFile,
  getChallengeState,
  getGlobalStats,
  isDirtySinceExport,
  resetAllProgress,
} from '../storage.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStars(level) {
  const filled = '★'.repeat(level);
  const empty = '☆'.repeat(Math.max(0, 5 - level));
  return `<span class="stars" title="Dificultad ${level}/5">${filled}${empty}</span>`;
}

function showUpcomingModal(ch) {
  const existing = document.getElementById('upcoming-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'upcoming-modal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-ch-title">
      <div class="challenge-card-top">
        <span class="badge badge-upcoming">Reto ${ch.order} · OICV ${ch.year}</span>
        <span class="badge">Próximamente (Etapa 6)</span>
      </div>
      <h2 id="modal-ch-title" style="margin: 0.75rem 0 0.4rem;">${escapeHtml(ch.title)}</h2>
      <p class="muted" style="margin: 0 0 0.9rem;">${escapeHtml(ch.summary)}</p>
      <div class="callout callout-theory" style="margin: 0.75rem 0;">
        <div class="callout-title">Conocimientos previos necesarios</div>
        <div class="tag-row">
          ${ch.prevConcepts.map((c) => `<span class="badge badge-theory">${escapeHtml(c)}</span>`).join('')}
        </div>
      </div>
      <div class="callout callout-concept" style="margin: 0.75rem 0;">
        <div class="callout-title">Conceptos nuevos que trabajarás</div>
        <div class="tag-row">
          ${ch.newConcepts.map((c) => `<span class="badge badge-concept">${escapeHtml(c)}</span>`).join('')}
        </div>
      </div>
      <p class="soft" style="font-size: 0.85rem; margin: 0.75rem 0 1rem;">
        Fuente original: <code>${escapeHtml(ch.pdf)}</code>. Este reto forma parte del itinerario planificado y se incorporará tras validar el prototipo del Reto 1.
      </p>
      <div style="display: flex; justify-content: flex-end;">
        <button type="button" class="btn btn-primary" id="close-upcoming-modal">Cerrar</button>
      </div>
    </div>
  `;

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
  modal.querySelector('#close-upcoming-modal').addEventListener('click', () => modal.remove());
  document.body.appendChild(modal);
}

export function renderHomeView(root, { reviews, newConcepts, onRerender, onOpenPortability }) {
  const catalog = {
    challenges: CHALLENGES_CATALOG,
    reviews,
    newConcepts,
  };
  const stats = getGlobalStats(catalog);
  const progressPct =
    stats.totalChallenges > 0
      ? Math.round((stats.completedCount / stats.totalChallenges) * 100)
      : 0;

  const targetContinueId =
    stats.lastChallengeId &&
    CHALLENGES_CATALOG.some((c) => c.id === stats.lastChallengeId && c.status === 'available')
      ? stats.lastChallengeId
      : 'reto-01-ooiiccvv';

  const continueChallenge = CHALLENGES_CATALOG.find((c) => c.id === targetContinueId);
  const continueState = getChallengeState(targetContinueId);

  root.innerHTML = `
    <section class="hero">
      <div class="card">
        <span class="badge badge-theory" style="margin-bottom: 0.6rem;">1º Bachillerato · Entrenamiento OICV</span>
        <h1>Cuaderno Interactivo de Olimpiada Informática</h1>
        <p>
          Aprende a analizar enunciados, diseñar algoritmos paso a paso y programar en Python real directamente desde tu navegador, sin instalaciones y con pistas progresivas que te ayudan a descubrir la solución por ti mismo.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center;">
          <a href="#/reto/${escapeHtml(targetContinueId)}" class="btn btn-primary">
            ${continueState.started ? `Continuar: ${escapeHtml(continueChallenge.title)}` : `Empezar Reto 1: ${escapeHtml(continueChallenge.title)}`}
          </a>
          <a href="#/conceptos" class="btn">Explorar Conceptos de Python</a>
        </div>
      </div>

      <div class="card">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.6rem;">
          <strong>Tu progreso</strong>
          <span class="soft" style="font-size: 0.84rem;">${stats.completedCount} / ${stats.totalChallenges} retos (${progressPct}%)</span>
        </div>
        <div class="progress-track" style="margin-bottom: 0.9rem;">
          <div class="progress-fill" style="width: ${progressPct}%;"></div>
        </div>
        <div class="stats-grid">
          <div class="stat-box">
            <div class="stat-value">${stats.startedCount}</div>
            <div class="stat-label">Retos iniciados</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">${stats.completedCount}</div>
            <div class="stat-label">Retos completados</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">${stats.conceptsViewed} / ${stats.availableConceptsCount}</div>
            <div class="stat-label">Conceptos consultados</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">${stats.testsPassedTotal}</div>
            <div class="stat-label">Pruebas superadas · ${stats.totalHintsUsed} pistas</div>
          </div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.75rem;">
          <div style="display: flex; gap: 0.45rem; flex-wrap: wrap; align-items: center;">
            <button type="button" class="btn btn-sm ${isDirtySinceExport() ? 'btn-amber' : ''}" id="btn-home-download">
              Descargar progreso (.json)
            </button>
            <button type="button" class="btn btn-sm" id="btn-home-import">
              Cargar progreso (.json)
            </button>
          </div>
          <button type="button" class="btn btn-sm" id="btn-reset-all">Reiniciar progreso local</button>
        </div>
        ${
          isDirtySinceExport()
            ? '<div class="soft" style="font-size: 0.78rem; margin-top: 0.45rem;">Tienes cambios sin descargar en un archivo <code>.json</code>.</div>'
            : ''
        }
      </div>
    </section>

    <section>
      <div class="section-header">
        <h2>Cómo trabajar cada reto</h2>
      </div>
      <div class="steps-guide">
        <div class="guide-item">
          <div class="guide-num">1</div>
          <h3>Prepara las bases</h3>
          <p>Repasa lo justo de clase y practica los conceptos nuevos antes de leer el problema.</p>
        </div>
        <div class="guide-item">
          <div class="guide-num">2</div>
          <h3>Comprende y diseña</h3>
          <p>Analiza entradas, salidas y casos límite, y escribe tu plan en pseudocódigo antes de teclear.</p>
        </div>
        <div class="guide-item">
          <div class="guide-num">3</div>
          <h3>Programa y pide pistas</h3>
          <p>Ejecuta Python real en el navegador y desbloquea pistas progresivas solo cuando te atasques.</p>
        </div>
        <div class="guide-item">
          <div class="guide-num">4</div>
          <h3>Valida y reflexiona</h3>
          <p>Comprueba tu solución frente a casos límite y consolida lo aprendido al terminar.</p>
        </div>
      </div>
    </section>

    <section>
      <div class="section-header">
        <h2>Itinerario de 19 retos (4 bloques progresivos)</h2>
        <span class="soft" style="font-size: 0.88rem;">19 retos oficiales OICV (2022–2026) · Todos disponibles</span>
      </div>

      ${BLOCKS.map((block) => {
        const items = CHALLENGES_CATALOG.filter((c) => c.block === block.id);
        return `
          <div class="block-section">
            <div class="block-header">
              <h3 class="block-title">${escapeHtml(block.title)}</h3>
              <p class="block-desc">${escapeHtml(block.description)}</p>
            </div>
            <div class="challenges-grid">
              ${items
                .map((ch) => {
                  const isAvailable = ch.status === 'available';
                  const st = isAvailable ? getChallengeState(ch.id) : null;
                  let statusBadge = '<span class="badge badge-upcoming">Próximamente</span>';
                  if (isAvailable) {
                    if (st.completed) {
                      statusBadge = '<span class="badge badge-available">Completado</span>';
                    } else if (st.started) {
                      statusBadge = `<span class="badge badge-hint">En curso · Fase ${st.currentPhase}/7</span>`;
                    } else {
                      statusBadge = '<span class="badge badge-available">Disponible</span>';
                    }
                  }

                  return `
                    <article class="challenge-card ${isAvailable ? 'is-available' : ''}">
                      <div>
                        <div class="challenge-card-top">
                          <span class="soft" style="font-size: 0.8rem; font-weight: 600;">Reto ${ch.order} · ${ch.year}</span>
                          ${statusBadge}
                        </div>
                        <h3>${escapeHtml(ch.title)}</h3>
                        <p>${escapeHtml(ch.summary)}</p>
                      </div>
                      <div>
                        <div class="challenge-meta" style="margin-bottom: 0.6rem;">
                          ${renderStars(ch.difficulty)}
                          ${
                            isAvailable && st.testsTotal > 0
                              ? `<span>${st.testsPassed}/${st.testsTotal} pruebas</span>`
                              : `<span>${ch.newConcepts.length} concepto(s)</span>`
                          }
                        </div>
                        ${
                          isAvailable
                            ? `<a href="#/reto/${escapeHtml(ch.id)}" class="btn btn-primary btn-sm" style="width: 100%;">
                                ${st.started ? 'Abrir reto' : 'Comenzar reto'}
                              </a>`
                            : `<button type="button" class="btn btn-sm btn-upcoming-info" data-ch-id="${escapeHtml(ch.id)}" style="width: 100%;">
                                Ver ficha del reto
                              </button>`
                        }
                      </div>
                    </article>
                  `;
                })
                .join('')}
            </div>
          </div>
        `;
      }).join('')}
    </section>
  `;

  root.querySelectorAll('.btn-upcoming-info').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ch = CHALLENGES_CATALOG.find((c) => c.id === btn.dataset.chId);
      if (ch) showUpcomingModal(ch);
    });
  });

  const homeDownloadBtn = root.querySelector('#btn-home-download');
  if (homeDownloadBtn) {
    homeDownloadBtn.addEventListener('click', () => {
      downloadProgressFile();
      onRerender();
    });
  }

  const homeImportBtn = root.querySelector('#btn-home-import');
  if (homeImportBtn && typeof onOpenPortability === 'function') {
    homeImportBtn.addEventListener('click', () => {
      onOpenPortability();
    });
  }

  const resetBtn = root.querySelector('#btn-reset-all');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (
        window.confirm(
          '¿Seguro que quieres borrar todo tu progreso guardado en este navegador (código, pistas y notas)?'
        )
      ) {
        resetAllProgress();
        onRerender();
      }
    });
  }
}
