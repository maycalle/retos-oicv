import { NEW_CONCEPTS_CATALOG, REVIEWS_CATALOG, CHALLENGES_CATALOG } from '../../data/catalog.js';
import { getConceptById } from '../../data/conceptos/index.js';
import { createEditor } from '../editor.js';
import { runPython, runPythonTests } from '../pyodide-runner.js';
import { getConceptState, updateConceptState } from '../storage.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showUpcomingConceptModal(item) {
  const existing = document.getElementById('upcoming-concept-modal');
  if (existing) existing.remove();

  const challengeNames = item.usedIn
    .map((id) => CHALLENGES_CATALOG.find((c) => c.id === id))
    .filter(Boolean)
    .map((c) => `Reto ${c.order}: ${c.title}`);

  const modal = document.createElement('div');
  modal.id = 'upcoming-concept-modal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="challenge-card-top">
        <span class="badge badge-concept">Concepto ${item.order}</span>
        <span class="badge">Próximamente (Etapa 6)</span>
      </div>
      <h2 style="margin: 0.75rem 0 0.4rem;">${escapeHtml(item.title)}</h2>
      <p class="muted">${escapeHtml(item.summary)}</p>
      <div class="callout callout-theory">
        <div class="callout-title">Se explicará justo antes de estos retos</div>
        <ul>
          ${challengeNames.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
        </ul>
      </div>
      <div style="display: flex; justify-content: flex-end; margin-top: 1rem;">
        <button type="button" class="btn btn-primary" id="close-concept-modal">Cerrar</button>
      </div>
    </div>
  `;

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
  modal.querySelector('#close-concept-modal').addEventListener('click', () => modal.remove());
  document.body.appendChild(modal);
}

export function renderConceptsListView(root) {
  root.innerHTML = `
    <div class="breadcrumb"><a href="#/">Inicio</a> / Conceptos de Python</div>
    <div class="section-header" style="margin-top: 0.4rem;">
      <div>
        <h1 style="margin: 0 0 0.25rem; font-size: 1.6rem;">Biblioteca de Conceptos de Python</h1>
        <p class="muted" style="margin: 0;">Repasos breves de clase y técnicas nuevas explicadas paso a paso con mini-ejercicios ejecutables.</p>
      </div>
    </div>

    <div class="block-section">
      <div class="block-header">
        <h2 class="block-title">Repasos rápidos de clase</h2>
        <p class="block-desc">Solo lo necesario de los apuntes de 1º de Bachillerato para abordar cada reto.</p>
      </div>
      <div class="challenges-grid">
        ${REVIEWS_CATALOG.map((item) => {
          const st = getConceptState(item.id);
          return `
            <article class="challenge-card is-available">
              <div>
                <div class="challenge-card-top">
                  <span class="badge badge-theory">${escapeHtml(item.sourceUnits)}</span>
                  ${
                    st.exercisePassed
                      ? '<span class="badge badge-available">Superado</span>'
                      : st.viewed
                      ? '<span class="badge badge-hint">Consultado</span>'
                      : '<span class="badge badge-available">Disponible</span>'
                  }
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.summary)}</p>
              </div>
              <a href="#/concepto/${escapeHtml(item.id)}" class="btn btn-primary btn-sm" style="width: 100%;">
                Repasar y practicar
              </a>
            </article>
          `;
        }).join('')}
      </div>
    </div>

    <div class="block-section">
      <div class="block-header">
        <h2 class="block-title">12 Conceptos nuevos del itinerario OICV</h2>
        <p class="block-desc">Cada concepto incluye qué es, cuándo sirve, sintaxis, ejemplo explicado y mini-ejercicio comprobable.</p>
      </div>
      <div class="challenges-grid">
        ${NEW_CONCEPTS_CATALOG.map((item) => {
          const isAvailable = item.status === 'available';
          const st = isAvailable ? getConceptState(item.id) : null;
          let statusBadge = '<span class="badge badge-upcoming">Próximamente</span>';
          if (isAvailable) {
            if (st.exercisePassed) statusBadge = '<span class="badge badge-available">Superado</span>';
            else if (st.viewed) statusBadge = '<span class="badge badge-hint">Consultado</span>';
            else statusBadge = '<span class="badge badge-concept">Disponible</span>';
          }
          return `
            <article class="challenge-card ${isAvailable ? 'is-available' : ''}">
              <div>
                <div class="challenge-card-top">
                  <span class="soft" style="font-size: 0.8rem; font-weight: 600;">Concepto ${item.order}</span>
                  ${statusBadge}
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.summary)}</p>
              </div>
              ${
                isAvailable
                  ? `<a href="#/concepto/${escapeHtml(item.id)}" class="btn btn-primary btn-sm" style="width: 100%;">Abrir concepto</a>`
                  : `<button type="button" class="btn btn-sm btn-upcoming-concept" data-cid="${escapeHtml(item.id)}" style="width: 100%;">Ver detalle</button>`
              }
            </article>
          `;
        }).join('')}
      </div>
    </div>
  `;

  root.querySelectorAll('.btn-upcoming-concept').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = NEW_CONCEPTS_CATALOG.find((c) => c.id === btn.dataset.cid);
      if (item) showUpcomingConceptModal(item);
    });
  });
}

export function renderConceptDetailView(root, conceptId) {
  const concept = getConceptById(conceptId);
  if (!concept) {
    root.innerHTML = `
      <div class="card">
        <h2>Concepto no encontrado</h2>
        <p class="muted">Este módulo todavía no está disponible.</p>
        <a href="#/conceptos" class="btn btn-primary">Volver a Conceptos</a>
      </div>
    `;
    return () => {};
  }

  const st = updateConceptState(concept.id, { viewed: true });
  const initialCode = st.code && st.code.trim() !== '' ? st.code : concept.exercise.starterCode;
  const isReview = concept.kind === 'review';

  const catalogItem =
    REVIEWS_CATALOG.find((c) => c.id === concept.id) ||
    NEW_CONCEPTS_CATALOG.find((c) => c.id === concept.id);
  const relatedChallenges = (catalogItem?.usedIn || [])
    .map((id) => CHALLENGES_CATALOG.find((c) => c.id === id))
    .filter(Boolean);

  root.innerHTML = `
    <div class="breadcrumb">
      <a href="#/">Inicio</a> / <a href="#/conceptos">Conceptos</a> / ${escapeHtml(concept.title)}
    </div>

    <div class="challenge-topbar">
      <div>
        <div class="tag-row">
          <span class="badge ${isReview ? 'badge-theory' : 'badge-concept'}">
            ${isReview ? escapeHtml(concept.sourceUnits) : `Concepto nuevo ${concept.order}`}
          </span>
          <span id="concept-pass-badge" class="badge ${st.exercisePassed ? 'badge-available' : ''}">
            ${st.exercisePassed ? 'Mini-ejercicio superado' : 'Mini-ejercicio pendiente'}
          </span>
        </div>
        <h1 style="margin: 0.35rem 0 0; font-size: 1.55rem;">${escapeHtml(concept.title)}</h1>
      </div>
      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        ${
          relatedChallenges.length > 0
            ? `<a href="#/reto/${escapeHtml(relatedChallenges[0].id)}" class="btn btn-primary btn-sm">
                Ir a Reto ${relatedChallenges[0].order}: ${escapeHtml(relatedChallenges[0].title)}
              </a>`
            : ''
        }
        <a href="#/conceptos" class="btn btn-sm">Todos los conceptos</a>
      </div>
    </div>

    ${
      relatedChallenges.length > 1
        ? `<div class="tag-row" style="margin-bottom: 0.85rem; align-items: center;">
            <span class="soft" style="font-size: 0.84rem;">Se aplica en:</span>
            ${relatedChallenges
              .map(
                (ch) =>
                  `<a href="#/reto/${escapeHtml(ch.id)}" class="badge badge-theory">Reto ${ch.order}: ${escapeHtml(ch.title)}</a>`
              )
              .join('')}
          </div>`
        : ''
    }

    <div class="card" style="margin-bottom: 1.25rem;">
      ${concept.sections
        .map(
          (sec) => `
          <div class="callout ${isReview ? 'callout-theory' : 'callout-concept'}">
            <div class="callout-title">${escapeHtml(sec.heading)}</div>
            <div>${sec.bodyHtml}</div>
            ${sec.codeExample ? `<pre><code>${escapeHtml(sec.codeExample)}</code></pre>` : ''}
          </div>
        `
        )
        .join('')}
    </div>

    <div class="card">
      <h2 style="margin: 0 0 0.5rem; font-size: 1.2rem;">${escapeHtml(concept.exercise.title)}</h2>
      <div class="muted" style="margin-bottom: 1rem;">${concept.exercise.promptHtml}</div>

      <div class="workspace-split">
        <div class="editor-panel" style="padding: 0; border: none; box-shadow: none;">
          <div class="panel-header">
            <h3>Editor Python</h3>
            <button type="button" class="btn btn-sm" id="btn-concept-reset">Restaurar plantilla</button>
          </div>
          <div id="concept-editor-host"></div>
          <div style="display: flex; gap: 0.55rem; flex-wrap: wrap; margin-top: 0.75rem;">
            <button type="button" class="btn btn-sm" id="btn-concept-run">Ejecutar con entrada</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-concept-check">Comprobar mini-ejercicio</button>
          </div>
        </div>

        <div class="side-panel" style="padding: 0; border: none; box-shadow: none;">
          <div class="panel-header">
            <h3>Entrada estándar (stdin) y resultado</h3>
          </div>
          <label for="concept-stdin" class="soft" style="font-size: 0.82rem; display: block; margin-bottom: 0.3rem;">
            Datos de entrada para probar:
          </label>
          <textarea id="concept-stdin" class="stdin-area" rows="4">${escapeHtml(concept.exercise.defaultStdin)}</textarea>

          <div style="margin-top: 0.75rem;">
            <div class="soft" style="font-size: 0.82rem; margin-bottom: 0.3rem;">Salida:</div>
            <div id="concept-output" class="output-box">Pulsa «Ejecutar con entrada» o «Comprobar mini-ejercicio».</div>
          </div>
          <div id="concept-check-results" style="margin-top: 0.75rem;"></div>
        </div>
      </div>
    </div>
  `;

  const editor = createEditor(root.querySelector('#concept-editor-host'), {
    initialCode,
    compact: true,
    onChange: (val) => updateConceptState(concept.id, { code: val }),
  });

  const stdinEl = root.querySelector('#concept-stdin');
  const outputEl = root.querySelector('#concept-output');
  const resultsEl = root.querySelector('#concept-check-results');
  const passBadge = root.querySelector('#concept-pass-badge');
  const runBtn = root.querySelector('#btn-concept-run');
  const checkBtn = root.querySelector('#btn-concept-check');

  root.querySelector('#btn-concept-reset').addEventListener('click', () => {
    editor.setValue(concept.exercise.starterCode);
    updateConceptState(concept.id, { code: concept.exercise.starterCode });
  });

  runBtn.addEventListener('click', async () => {
    runBtn.disabled = true;
    outputEl.textContent = 'Ejecutando Python...';
    resultsEl.innerHTML = '';
    try {
      const res = await runPython(editor.getValue(), stdinEl.value);
      if (res.ok) {
        outputEl.textContent = res.stdout === '' ? '(sin salida por pantalla)' : res.stdout;
      } else {
        outputEl.textContent = `${res.friendlyError}\n\n${res.stderr || ''}`;
      }
    } finally {
      runBtn.disabled = false;
    }
  });

  checkBtn.addEventListener('click', async () => {
    checkBtn.disabled = true;
    resultsEl.innerHTML = '<p class="soft">Ejecutando pruebas automáticas...</p>';
    try {
      const res = await runPythonTests(editor.getValue(), concept.exercise.tests);
      if (res.error) {
        resultsEl.innerHTML = `<div class="callout callout-fail">${escapeHtml(res.error)}</div>`;
        return;
      }
      const passedCount = res.results.filter((r) => r.passed).length;
      const total = res.results.length;
      const allOk = passedCount === total && total > 0;

      if (allOk) {
        updateConceptState(concept.id, { exercisePassed: true });
        passBadge.textContent = 'Mini-ejercicio superado';
        passBadge.className = 'badge badge-available';
      }

      resultsEl.innerHTML = `
        <div class="callout ${allOk ? 'callout-pass' : 'callout-fail'}" style="margin-bottom: 0.6rem;">
          <strong>${passedCount} / ${total} pruebas superadas.</strong>
          ${allOk ? ' ¡Perfecto! Ya dominas este concepto.' : ' Revisa los casos fallidos y vuelve a intentarlo.'}
        </div>
        ${res.results
          .map(
            (r) => `
          <div class="test-item ${r.passed ? 'passed' : 'failed'}">
            <div class="test-head">
              <span>${r.passed ? '✔' : '✘'} ${escapeHtml(r.name)}</span>
              <span>${r.passed ? 'Correcto' : 'Fallo'}</span>
            </div>
            ${
              !r.passed
                ? r.ok
                  ? `<div class="test-diff">
                      <div><span class="soft" style="font-size:0.78rem;">Esperado:</span><pre>${escapeHtml(r.expected || '(vacío)')}</pre></div>
                      <div><span class="soft" style="font-size:0.78rem;">Tu salida:</span><pre>${escapeHtml(r.actual || '(vacío)')}</pre></div>
                    </div>`
                  : `<p style="margin:0.4rem 0 0; font-size:0.84rem;">${escapeHtml(r.friendlyError)}</p>`
                : ''
            }
          </div>
        `
          )
          .join('')}
      `;
    } finally {
      checkBtn.disabled = false;
    }
  });

  return () => {
    editor.destroy();
  };
}
