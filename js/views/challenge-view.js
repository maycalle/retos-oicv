import { BLOCKS, CHALLENGES_CATALOG } from '../../data/catalog.js';
import { getConceptById } from '../../data/conceptos/index.js';
import { getChallengeById } from '../../data/retos/index.js';
import { createEditor } from '../editor.js';
import { runPython, runPythonTests } from '../pyodide-runner.js';
import {
  getChallengeState,
  getConceptState,
  resetChallengeCode,
  updateChallengeState,
} from '../storage.js';

const PHASES = [
  { num: 1, label: 'Preparación' },
  { num: 2, label: 'Comprensión' },
  { num: 3, label: 'Diseño' },
  { num: 4, label: 'Programar' },
  { num: 5, label: 'Pistas' },
  { num: 6, label: 'Pruebas' },
  { num: 7, label: 'Reflexión' },
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStars(level) {
  return `<span class="stars">${'★'.repeat(level)}${'☆'.repeat(Math.max(0, 5 - level))}</span>`;
}

export function renderChallengeView(root, challengeId) {
  const challenge = getChallengeById(challengeId);
  if (!challenge) {
    root.innerHTML = `
      <div class="card">
        <h2>Reto no disponible todavía</h2>
        <p class="muted">Este reto se incorporará en la siguiente etapa del cuaderno.</p>
        <a href="#/" class="btn btn-primary">Volver al inicio</a>
      </div>
    `;
    return () => {};
  }

  let chState = getChallengeState(challenge.id, challenge.starterCode, challenge.defaultStdin);
  if (!chState.started) {
    chState = updateChallengeState(challenge.id, { started: true });
  }

  const blockInfo = BLOCKS.find((b) => b.id === challenge.block);
  const prevCh = CHALLENGES_CATALOG.find((c) => c.order === challenge.order - 1);
  const nextCh = CHALLENGES_CATALOG.find((c) => c.order === challenge.order + 1);
  let activePhase = chState.currentPhase || 1;
  let editorInstance = null;
  let lastTestResults = null;
  let solutionExpanded = false;

  root.innerHTML = `
    <div class="breadcrumb">
      <a href="#/">Inicio</a> / ${escapeHtml(blockInfo ? blockInfo.title : '')} / Reto ${challenge.order}
    </div>

    <div class="challenge-topbar">
      <div>
        <div class="tag-row">
          <span class="badge">${escapeHtml(challenge.edition)} (${challenge.year})</span>
          <span class="badge">${renderStars(challenge.difficulty)}</span>
          <span id="ch-status-badge" class="badge ${chState.completed ? 'badge-available' : 'badge-hint'}">
            ${chState.completed ? 'Reto completado' : 'En progreso'}
          </span>
        </div>
        <h1 style="margin: 0.35rem 0 0; font-size: 1.6rem;">Reto ${challenge.order}: ${escapeHtml(challenge.title)}</h1>
      </div>
      <div style="display: flex; gap: 0.45rem; flex-wrap: wrap;">
        ${
          prevCh
            ? `<a href="#/reto/${escapeHtml(prevCh.id)}" class="btn btn-sm">← Reto ${prevCh.order}</a>`
            : ''
        }
        <a href="#/" class="btn btn-sm">Mapa de retos</a>
        ${
          nextCh
            ? `<a href="#/reto/${escapeHtml(nextCh.id)}" class="btn btn-sm btn-primary">Reto ${nextCh.order} →</a>`
            : ''
        }
      </div>
    </div>

    <nav class="stepper" aria-label="Fases del reto">
      ${PHASES.map(
        (p) => `
        <button type="button" class="step-btn" data-phase="${p.num}">
          <span class="step-num">Fase ${p.num}</span>
          <span class="step-label">${escapeHtml(p.label)}</span>
        </button>
      `
      ).join('')}
    </nav>

    <section id="phase-single-container"></section>

    <section id="phase-workspace-container" class="hidden">
      <div class="workspace-split">
        <div class="editor-panel">
          <div class="panel-header">
            <h3>Editor Python</h3>
            <div style="display: flex; gap: 0.45rem; align-items: center;">
              <span class="soft" id="editor-save-state" style="font-size: 0.78rem;">Guardado localmente</span>
              <button type="button" class="btn btn-sm" id="btn-reset-code">Restaurar plantilla</button>
            </div>
          </div>
          <div id="challenge-editor-host"></div>
          <p class="soft" style="font-size: 0.8rem; margin: 0.5rem 0 0;">
            Tu código se conserva automáticamente al cambiar entre Editor, Pistas, Pruebas y otras secciones.
          </p>
        </div>

        <div class="side-panel" id="workspace-side-panel"></div>
      </div>

      <div class="phase-footer" id="workspace-footer"></div>
    </section>
  `;

  const singleContainer = root.querySelector('#phase-single-container');
  const workspaceContainer = root.querySelector('#phase-workspace-container');
  const sidePanel = root.querySelector('#workspace-side-panel');
  const workspaceFooter = root.querySelector('#workspace-footer');
  const statusBadge = root.querySelector('#ch-status-badge');

  function syncStepper() {
    chState = getChallengeState(challenge.id, challenge.starterCode, challenge.defaultStdin);
    root.querySelectorAll('.step-btn').forEach((btn) => {
      const pNum = Number(btn.dataset.phase);
      btn.classList.toggle('active', pNum === activePhase);
      const isDone =
        (pNum === 6 && chState.allTestsPassed) ||
        (pNum === 7 && chState.completed) ||
        pNum < activePhase;
      btn.classList.toggle('done', isDone && pNum !== activePhase);
    });
    statusBadge.textContent = chState.completed ? 'Reto completado' : 'En progreso';
    statusBadge.className = `badge ${chState.completed ? 'badge-available' : 'badge-hint'}`;
  }

  function ensureEditor() {
    if (!editorInstance) {
      editorInstance = createEditor(root.querySelector('#challenge-editor-host'), {
        initialCode: chState.code ?? challenge.starterCode,
        onChange: (val) => {
          updateChallengeState(challenge.id, { code: val });
          const saveLabel = root.querySelector('#editor-save-state');
          if (saveLabel) saveLabel.textContent = 'Guardado localmente';
        },
      });

      root.querySelector('#btn-reset-code').addEventListener('click', () => {
        if (window.confirm('¿Restaurar la plantilla inicial? Se perderá el código actual de este reto.')) {
          resetChallengeCode(challenge.id, challenge.starterCode);
          editorInstance.setValue(challenge.starterCode);
        }
      });
    }
    editorInstance.refresh();
  }

  function renderFooterButtons(phaseNum) {
    const prevBtn =
      phaseNum > 1
        ? `<button type="button" class="btn" data-nav-phase="${phaseNum - 1}">← Fase anterior</button>`
        : '<span></span>';
    const nextBtn =
      phaseNum < 7
        ? `<button type="button" class="btn btn-primary" data-nav-phase="${phaseNum + 1}">Siguiente fase →</button>`
        : '<span></span>';
    return `${prevBtn}${nextBtn}`;
  }

  function attachFooterNav(container) {
    container.querySelectorAll('[data-nav-phase]').forEach((btn) => {
      btn.addEventListener('click', () => goToPhase(Number(btn.dataset.navPhase)));
    });
  }

  function renderPhase1() {
    const renderConceptCards = (ids, typeLabel, badgeClass, calloutClass) =>
      ids
        .map((id) => {
          const co = getConceptById(id);
          if (!co) return '';
          const st = getConceptState(id);
          const status = st.exercisePassed
            ? 'Mini-ejercicio superado'
            : st.viewed
            ? 'Consultado'
            : 'Sin consultar';
          return `
            <div class="callout ${calloutClass}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                <span class="badge ${badgeClass}">${typeLabel}</span>
                <span class="badge ${st.exercisePassed ? 'badge-available' : ''}">${status}</span>
              </div>
              <h3 style="margin: 0.5rem 0 0.35rem; font-size: 1.05rem;">${escapeHtml(co.title)}</h3>
              <p class="muted" style="margin: 0 0 0.7rem; font-size: 0.9rem;">
                ${escapeHtml(co.sections[0]?.heading || '')} · Incluye ejemplos y mini-ejercicio comprobable.
              </p>
              <a href="#/concepto/${escapeHtml(co.id)}" class="btn btn-sm btn-primary">Abrir y practicar este concepto</a>
            </div>
          `;
        })
        .join('');

    singleContainer.innerHTML = `
      <div class="card">
        <h2 style="margin-top: 0;">Fase 1 · Preparación: ¿Qué necesito saber?</h2>
        <p class="muted">
          Antes de leer el enunciado, asegúrate de dominar estas herramientas. No hace falta releer todos los apuntes: aquí tienes seleccionado únicamente lo útil para este reto.
        </p>

        <h3 style="margin: 1.1rem 0 0.4rem;">A. Repaso de conceptos trabajados en clase</h3>
        ${renderConceptCards(challenge.prevConcepts, 'Repaso de clase', 'badge-theory', 'callout-theory')}

        <h3 style="margin: 1.2rem 0 0.4rem;">B. Conceptos nuevos necesarios</h3>
        ${renderConceptCards(challenge.newConcepts, 'Concepto nuevo', 'badge-concept', 'callout-concept')}

        <div class="phase-footer">
          ${renderFooterButtons(1)}
        </div>
      </div>
    `;
    attachFooterNav(singleContainer);
  }

  function renderPhase2() {
    const checked = chState.comprehensionChecked || {};
    singleContainer.innerHTML = `
      <div class="card">
        <h2 style="margin-top: 0;">Fase 2 · Comprensión del problema</h2>

        <div class="callout callout-statement">
          <div class="callout-title">Enunciado original · ${escapeHtml(challenge.title)}</div>
          ${challenge.statement.introHtml}
          <h4 style="margin: 0.9rem 0 0.3rem;">Entrada</h4>
          ${challenge.statement.inputHtml}
          <h4 style="margin: 0.9rem 0 0.3rem;">Salida</h4>
          ${challenge.statement.outputHtml}
          <h4 style="margin: 0.9rem 0 0.3rem;">Puntuación</h4>
          ${challenge.statement.scoringHtml}
        </div>

        ${challenge.statement.examples
          .map(
            (ex) => `
          <h3>${escapeHtml(ex.title)}</h3>
          <div class="io-grid">
            <div class="io-box">
              <h4>Entrada</h4>
              <pre><code>${escapeHtml(ex.input)}</code></pre>
            </div>
            <div class="io-box">
              <h4>Salida</h4>
              <pre><code>${escapeHtml(ex.output)}</code></pre>
            </div>
          </div>
        `
          )
          .join('')}

        <h3 style="margin-top: 1.4rem;">Comprueba que has entendido el enunciado</h3>
        <p class="muted">Responde estas preguntas orientativas antes de diseñar tu algoritmo:</p>

        ${challenge.comprehensionQuestions
          .map((q, qIdx) => {
            const chosen = checked[qIdx];
            const hasChosen = typeof chosen === 'number';
            const isCorrect = hasChosen && chosen === q.correctIndex;
            return `
            <div class="question-card" data-qidx="${qIdx}">
              <h4>${qIdx + 1}. ${escapeHtml(q.question)}</h4>
              <div class="option-list">
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = 'option-btn';
                    if (hasChosen && oIdx === chosen) {
                      cls += oIdx === q.correctIndex ? ' selected-correct' : ' selected-wrong';
                    }
                    return `<button type="button" class="${cls}" data-opt="${oIdx}">${escapeHtml(opt)}</button>`;
                  })
                  .join('')}
              </div>
              ${
                hasChosen
                  ? `<div class="callout ${isCorrect ? 'callout-pass' : 'callout-fail'}" style="margin: 0.65rem 0 0;">
                      ${isCorrect ? escapeHtml(q.explanation) : 'No es esa opción. Vuelve a leer el enunciado y prueba otra respuesta.'}
                    </div>`
                  : ''
              }
            </div>
          `;
          })
          .join('')}

        <div class="phase-footer">
          ${renderFooterButtons(2)}
        </div>
      </div>
    `;

    singleContainer.querySelectorAll('.question-card').forEach((card) => {
      const qIdx = Number(card.dataset.qidx);
      card.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextChecked = {
            ...(getChallengeState(challenge.id).comprehensionChecked || {}),
            [qIdx]: Number(btn.dataset.opt),
          };
          chState = updateChallengeState(challenge.id, { comprehensionChecked: nextChecked });
          renderPhase2();
        });
      });
    });

    attachFooterNav(singleContainer);
  }

  function renderPhase3() {
    const dChecked = chState.designChecked || {};
    singleContainer.innerHTML = `
      <div class="card">
        <h2 style="margin-top: 0;">Fase 3 · Diseño de la solución</h2>
        <p class="muted">
          Piensa la estructura de tu algoritmo antes de escribir Python. Puedes marcar cada punto cuando lo tengas claro o desplegar su ayuda orientativa.
        </p>

        <div style="margin: 1rem 0 1.25rem;">
          ${challenge.designPrompts
            .map(
              (dp) => `
            <div class="question-card" style="margin-bottom: 0.7rem;">
              <label class="checklist-row" style="cursor: pointer;">
                <input type="checkbox" class="design-check" data-did="${escapeHtml(dp.id)}" ${
                  dChecked[dp.id] ? 'checked' : ''
                } />
                <span><strong>${escapeHtml(dp.label)}</strong></span>
              </label>
              <details style="margin-top: 0.35rem; padding-left: 1.5rem;">
                <summary class="soft" style="cursor: pointer; font-size: 0.85rem;">Ver orientación breve</summary>
                <p class="muted" style="margin: 0.35rem 0 0; font-size: 0.88rem;">${escapeHtml(dp.hint)}</p>
              </details>
            </div>
          `
            )
            .join('')}
        </div>

        <h3 style="margin-bottom: 0.4rem;">Tu pseudocódigo o plan del algoritmo</h3>
        <p class="soft" style="margin-top: 0; font-size: 0.88rem;">
          Escríbelo con tus palabras. Se guarda automáticamente para que puedas consultarlo mientras programas.
        </p>
        <textarea
          id="pseudocode-input"
          class="pseudocode-area"
          rows="8"
          placeholder="${escapeHtml(challenge.pseudocodePlaceholder)}"
        >${escapeHtml(chState.pseudocode || '')}</textarea>

        <div class="phase-footer">
          ${renderFooterButtons(3)}
        </div>
      </div>
    `;

    singleContainer.querySelectorAll('.design-check').forEach((cb) => {
      cb.addEventListener('change', () => {
        const next = {
          ...(getChallengeState(challenge.id).designChecked || {}),
          [cb.dataset.did]: cb.checked,
        };
        chState = updateChallengeState(challenge.id, { designChecked: next });
      });
    });

    const pseudoEl = singleContainer.querySelector('#pseudocode-input');
    pseudoEl.addEventListener('input', () => {
      chState = updateChallengeState(challenge.id, { pseudocode: pseudoEl.value });
    });

    attachFooterNav(singleContainer);
  }

  function renderPhase4Side() {
    chState = getChallengeState(challenge.id, challenge.starterCode, challenge.defaultStdin);
    sidePanel.innerHTML = `
      <div class="panel-header">
        <h3>Fase 4 · Ejecutar y probar en Python</h3>
        <button type="button" class="btn btn-sm" id="btn-load-example">Cargar ejemplo oficial</button>
      </div>
      <p class="muted" style="margin-top: 0; font-size: 0.88rem;">
        Escribe datos en la entrada estándar (como si los introdujera el juez) y pulsa <strong>Ejecutar programa</strong>.
      </p>

      <label for="challenge-stdin" class="soft" style="font-size: 0.82rem; display: block; margin-bottom: 0.3rem;">
        Entrada estándar (stdin):
      </label>
      <textarea id="challenge-stdin" class="stdin-area" rows="6">${escapeHtml(
        chState.customStdin ?? challenge.defaultStdin
      )}</textarea>

      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin: 0.75rem 0;">
        <button type="button" class="btn btn-primary" id="btn-run-code">Ejecutar programa</button>
        <button type="button" class="btn btn-amber" data-nav-phase="5">Necesito una pista</button>
        <button type="button" class="btn btn-success" data-nav-phase="6">Pasar las pruebas</button>
      </div>

      <div class="soft" style="font-size: 0.82rem; margin-bottom: 0.3rem;">Salida estándar (stdout):</div>
      <div id="challenge-stdout" class="output-box">Aquí aparecerá el resultado de tu programa.</div>
      <div id="challenge-error-box"></div>
    `;

    const stdinEl = sidePanel.querySelector('#challenge-stdin');
    const stdoutEl = sidePanel.querySelector('#challenge-stdout');
    const errBox = sidePanel.querySelector('#challenge-error-box');
    const runBtn = sidePanel.querySelector('#btn-run-code');

    stdinEl.addEventListener('input', () => {
      chState = updateChallengeState(challenge.id, { customStdin: stdinEl.value });
    });

    sidePanel.querySelector('#btn-load-example').addEventListener('click', () => {
      stdinEl.value = challenge.defaultStdin;
      chState = updateChallengeState(challenge.id, { customStdin: challenge.defaultStdin });
    });

    runBtn.addEventListener('click', async () => {
      runBtn.disabled = true;
      stdoutEl.textContent = 'Ejecutando Python...';
      errBox.innerHTML = '';
      try {
        const res = await runPython(editorInstance.getValue(), stdinEl.value);
        stdoutEl.textContent =
          res.stdout === '' ? '(el programa terminó sin imprimir nada)' : res.stdout;
        if (!res.ok) {
          errBox.innerHTML = `
            <div class="callout callout-fail" style="margin-top: 0.75rem;">
              <div class="callout-title">Error durante la ejecución</div>
              <p style="margin: 0 0 0.45rem;">${escapeHtml(res.friendlyError)}</p>
              ${
                res.stderr
                  ? `<details><summary style="cursor:pointer; font-size:0.82rem;">Ver detalle técnico</summary><pre style="margin-top:0.4rem;"><code>${escapeHtml(res.stderr)}</code></pre></details>`
                  : ''
              }
            </div>
          `;
        }
      } finally {
        runBtn.disabled = false;
      }
    });

    sidePanel.querySelectorAll('[data-nav-phase]').forEach((btn) => {
      btn.addEventListener('click', () => goToPhase(Number(btn.dataset.navPhase)));
    });
  }

  function renderSolutionDetailsHtml(sol) {
    return `
      <div class="solution-box">
        <div class="solution-box-header">
          <h4>${escapeHtml(sol.title)}</h4>
          <span class="badge badge-theory">Nivel 1.º de Bachillerato</span>
        </div>
        <div style="margin-bottom: 0.65rem;">
          <strong style="font-size: 0.86rem;">Contenidos utilizados:</strong>
          <ul style="margin: 0.3rem 0 0; padding-left: 1.2rem; font-size: 0.86rem;">
            ${sol.conceptsUsed.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
        </div>
        <pre><code>${escapeHtml(sol.code)}</code></pre>
        <div style="font-size: 0.88rem; margin-top: 0.6rem;">
          <strong>Cómo funciona paso a paso:</strong>
          ${sol.explanationHtml}
        </div>
      </div>
    `;
  }

  function renderPhase5Side() {
    chState = getChallengeState(challenge.id);
    const unlocked = chState.hintsUnlocked || 0;
    const totalHints = challenge.hints.length;
    const visibleHints = challenge.hints.slice(0, unlocked);
    const sol = challenge.referenceSolution;
    const solAvailable = Boolean(sol) && (unlocked >= totalHints || chState.allTestsPassed);

    let solutionHtml = '';
    if (sol) {
      if (!solAvailable) {
        solutionHtml = `
          <div class="solution-section">
            <div class="solution-locked">
              <strong>Posible solución comentada bloqueada.</strong>
              Se desbloquea como último recurso tras consultar las ${totalHints} pistas (o automáticamente cuando superes todas las pruebas).
            </div>
          </div>
        `;
      } else {
        const btnLabel = !chState.solutionViewed
          ? 'Consultar posible solución'
          : solutionExpanded
          ? 'Ocultar solución'
          : 'Mostrar solución';

        solutionHtml = `
          <div class="solution-section">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
              <div>
                <strong style="font-size:0.92rem;">¿Necesitas ver una posible solución?</strong>
                <div class="soft" style="font-size:0.82rem;">Resuelta únicamente con lo trabajado en clase y en el cuaderno.</div>
              </div>
              <button type="button" class="btn btn-sm btn-primary" id="btn-toggle-solution">${btnLabel}</button>
            </div>
            ${chState.solutionViewed && solutionExpanded ? renderSolutionDetailsHtml(sol) : ''}
          </div>
        `;
      }
    }

    sidePanel.innerHTML = `
      <div class="panel-header">
        <h3>Fase 5 · Sistema de pistas</h3>
        <span class="badge badge-hint">${unlocked} / ${totalHints} desbloqueadas</span>
      </div>
      <p class="muted" style="margin-top: 0; font-size: 0.88rem;">
        Pide las pistas de una en una solo si te quedas atascado. Las pistas que ya hayas abierto permanecen disponibles para volver a consultarlas.
      </p>

      <div id="hints-list">
        ${
          visibleHints.length === 0
            ? '<div class="callout callout-statement">Aún no has pedido ninguna pista. Intenta primero plantear tu solución en el editor.</div>'
            : visibleHints
                .map(
                  (h) => `
              <div class="hint-card">
                <h4>${escapeHtml(h.title)}</h4>
                <div style="font-size: 0.9rem;">${h.bodyHtml}</div>
              </div>
            `
                )
                .join('')
        }
      </div>

      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.85rem;">
        ${
          unlocked < totalHints
            ? `<button type="button" class="btn btn-amber" id="btn-next-hint">
                Solicitar Pista ${unlocked + 1} de ${totalHints}
              </button>`
            : '<span class="badge badge-hint">Has consultado todas las pistas disponibles</span>'
        }
        <button type="button" class="btn btn-sm" data-nav-phase="4">Volver a consola libre</button>
      </div>

      ${solutionHtml}
    `;

    const nextHintBtn = sidePanel.querySelector('#btn-next-hint');
    if (nextHintBtn) {
      nextHintBtn.addEventListener('click', () => {
        chState = updateChallengeState(challenge.id, { hintsUnlocked: unlocked + 1 });
        renderPhase5Side();
      });
    }

    const toggleSolBtn = sidePanel.querySelector('#btn-toggle-solution');
    if (toggleSolBtn) {
      toggleSolBtn.addEventListener('click', () => {
        if (!chState.solutionViewed) {
          if (
            !chState.allTestsPassed &&
            !window.confirm(
              'Antes de ver una posible solución, asegúrate de haber intentado las pistas. Te recomendamos leerla para entenderla, ocultarla y escribir luego tu propio programa. ¿Quieres consultarla?'
            )
          ) {
            return;
          }
          chState = updateChallengeState(challenge.id, { solutionViewed: true });
          solutionExpanded = true;
        } else {
          solutionExpanded = !solutionExpanded;
        }
        renderPhase5Side();
      });
    }

    sidePanel.querySelectorAll('[data-nav-phase]').forEach((btn) => {
      btn.addEventListener('click', () => goToPhase(Number(btn.dataset.navPhase)));
    });
  }

  function renderTestResultsHtml(results) {
    const passed = results.filter((r) => r.passed).length;
    const total = results.length;
    const allOk = passed === total && total > 0;
    const code = editorInstance ? editorInstance.getValue() : chState.code;

    return `
      <div class="callout ${allOk ? 'callout-pass' : 'callout-fail'}" style="margin-top: 0.75rem;">
        <strong>${passed} / ${total} pruebas superadas.</strong>
        ${
          allOk
            ? ' ¡Enhorabuena! Tu programa cumple todos los casos del enunciado y los casos límite. Ya puedes pasar a la Fase 7 (Reflexión).'
            : ' Revisa las pruebas en rojo y la orientación para corregir tu código.'
        }
      </div>
      ${results
        .map((r) => {
          const advice = !r.passed ? challenge.diagnoseFailure(r, code) : '';
          return `
          <div class="test-item ${r.passed ? 'passed' : 'failed'}">
            <div class="test-head">
              <span>${r.passed ? '✔' : '✘'} ${escapeHtml(r.name)}</span>
              <span class="badge">${escapeHtml(r.category)}</span>
            </div>
            ${
              !r.passed
                ? `
                <p style="margin: 0.45rem 0 0; font-size: 0.85rem;"><strong>Orientación:</strong> ${escapeHtml(advice)}</p>
                ${
                  r.visible && r.ok
                    ? `<div class="test-diff">
                        <div>
                          <span class="soft" style="font-size:0.76rem;">Salida esperada:</span>
                          <pre>${escapeHtml(r.expected === '' ? '(sin salida)' : r.expected === '\n' ? '(1 línea vacía)' : r.expected)}</pre>
                        </div>
                        <div>
                          <span class="soft" style="font-size:0.76rem;">Tu salida:</span>
                          <pre>${escapeHtml(r.actual === '' ? '(sin salida)' : r.actual === '\n' ? '(1 línea vacía)' : r.actual)}</pre>
                        </div>
                      </div>`
                    : r.visible && !r.ok
                    ? `<pre style="margin-top: 0.45rem;"><code>${escapeHtml(r.stderr || r.friendlyError)}</code></pre>`
                    : `<p class="soft" style="margin: 0.35rem 0 0; font-size: 0.82rem;">Esta es una prueba oculta de límites. Revisa el manejo de valores hasta 100 y ceros.</p>`
                }
              `
                : ''
            }
          </div>
        `;
        })
        .join('')}
    `;
  }

  function renderPhase6Side() {
    chState = getChallengeState(challenge.id);
    sidePanel.innerHTML = `
      <div class="panel-header">
        <h3>Fase 6 · Comprobación y depuración</h3>
        <span class="badge ${chState.allTestsPassed ? 'badge-available' : ''}">
          ${chState.testsTotal > 0 ? `${chState.testsPassed}/${chState.testsTotal} superadas` : `${challenge.tests.length} pruebas`}
        </span>
      </div>
      <p class="muted" style="margin-top: 0; font-size: 0.88rem;">
        Comprueba tu código frente a los ejemplos del PDF, casos límite (<code>t = 0</code>, <code>0 0 0 0</code>) y valores máximos.
      </p>

      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        <button type="button" class="btn btn-success" id="btn-run-all-tests">Ejecutar todas las pruebas</button>
        <button type="button" class="btn btn-amber btn-sm" data-nav-phase="5">Ver pistas</button>
      </div>

      <div id="tests-output-area" style="margin-top: 0.85rem;">
        ${
          lastTestResults
            ? renderTestResultsHtml(lastTestResults)
            : `<div class="callout callout-statement" style="margin-top: 0.75rem;">
                Pulsa <strong>Ejecutar todas las pruebas</strong> para validar tu programa automáticamente.
              </div>`
        }
      </div>
    `;

    const runTestsBtn = sidePanel.querySelector('#btn-run-all-tests');
    const testsArea = sidePanel.querySelector('#tests-output-area');

    runTestsBtn.addEventListener('click', async () => {
      runTestsBtn.disabled = true;
      testsArea.innerHTML = '<p class="soft">Ejecutando batería de pruebas en Python...</p>';
      try {
        const res = await runPythonTests(editorInstance.getValue(), challenge.tests);
        if (res.error) {
          testsArea.innerHTML = `<div class="callout callout-fail">${escapeHtml(res.error)}</div>`;
          return;
        }
        lastTestResults = res.results;
        const passed = res.results.filter((r) => r.passed).length;
        const total = res.results.length;
        chState = updateChallengeState(challenge.id, {
          testsPassed: passed,
          testsTotal: total,
          allTestsPassed: passed === total && total > 0,
        });
        syncStepper();
        testsArea.innerHTML = renderTestResultsHtml(res.results);
        sidePanel.querySelector('.panel-header .badge').textContent = `${passed}/${total} superadas`;
        sidePanel.querySelector('.panel-header .badge').className = `badge ${
          chState.allTestsPassed ? 'badge-available' : ''
        }`;
      } finally {
        runTestsBtn.disabled = false;
      }
    });

    sidePanel.querySelectorAll('[data-nav-phase]').forEach((btn) => {
      btn.addEventListener('click', () => goToPhase(Number(btn.dataset.navPhase)));
    });
  }

  function renderPhase7() {
    chState = getChallengeState(challenge.id);
    const refl = chState.reflection || { concepts: [], answers: {} };
    const selectedConcepts = new Set(refl.concepts || []);
    const answers = refl.answers || {};

    singleContainer.innerHTML = `
      <div class="card">
        <h2 style="margin-top: 0;">Fase 7 · Reflexión final</h2>
        <p class="muted">
          Consolidar lo que has aprendido te ayudará a resolver los próximos retos con más autonomía.
        </p>

        ${
          !chState.allTestsPassed
            ? `<div class="callout callout-hint">
                <strong>Nota:</strong> Todavía no has superado todas las pruebas automáticas de la Fase 6 (${chState.testsPassed}/${challenge.tests.length}). Te recomendamos pasarlas antes de dar el reto por completado.
              </div>`
            : `<div class="callout callout-pass">
                <strong>¡Pruebas superadas (${chState.testsPassed}/${chState.testsTotal})!</strong> Completa tu reflexión para cerrar el reto.
              </div>`
        }

        <h3>1. ¿Qué conceptos has utilizado?</h3>
        <div style="margin-bottom: 1rem;">
          ${challenge.reflectionConceptOptions
            .map(
              (opt) => `
            <label class="checklist-row" style="cursor: pointer;">
              <input type="checkbox" class="refl-concept" value="${escapeHtml(opt)}" ${
                selectedConcepts.has(opt) ? 'checked' : ''
              } />
              <span>${escapeHtml(opt)}</span>
            </label>
          `
            )
            .join('')}
        </div>

        ${challenge.reflectionQuestions
          .map(
            (q) => `
          <div style="margin-bottom: 1rem;">
            <label for="refl-${escapeHtml(q.id)}" style="display:block; font-weight:600; margin-bottom:0.35rem;">
              ${escapeHtml(q.label)}
            </label>
            <textarea
              id="refl-${escapeHtml(q.id)}"
              class="reflection-area refl-answer"
              data-qid="${escapeHtml(q.id)}"
              rows="3"
              placeholder="Escribe brevemente tu reflexión..."
            >${escapeHtml(answers[q.id] || '')}</textarea>
          </div>
        `
          )
          .join('')}

        <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap; margin-top: 1rem;">
          <button type="button" class="btn btn-success" id="btn-complete-challenge">
            ${chState.completed ? 'Reto marcado como completado ✔' : 'Marcar reto como completado'}
          </button>
          <span class="soft" id="complete-feedback" style="font-size: 0.88rem;"></span>
        </div>

        ${
          chState.allTestsPassed && challenge.referenceSolution
            ? `<details style="margin-top: 1.25rem;">
                <summary style="cursor: pointer; font-weight: 600; color: var(--accent);">
                  Comparar con una posible solución de nivel de clase
                </summary>
                ${renderSolutionDetailsHtml(challenge.referenceSolution)}
              </details>`
            : ''
        }

        <div class="phase-footer">
          ${renderFooterButtons(7)}
        </div>
      </div>
    `;

    singleContainer.querySelectorAll('.refl-concept').forEach((cb) => {
      cb.addEventListener('change', () => {
        const current = getChallengeState(challenge.id).reflection || { concepts: [], answers: {} };
        const set = new Set(current.concepts || []);
        if (cb.checked) set.add(cb.value);
        else set.delete(cb.value);
        chState = updateChallengeState(challenge.id, {
          reflection: { ...current, concepts: Array.from(set) },
        });
      });
    });

    singleContainer.querySelectorAll('.refl-answer').forEach((ta) => {
      ta.addEventListener('input', () => {
        const current = getChallengeState(challenge.id).reflection || { concepts: [], answers: {} };
        chState = updateChallengeState(challenge.id, {
          reflection: {
            ...current,
            answers: { ...(current.answers || {}), [ta.dataset.qid]: ta.value },
          },
        });
      });
    });

    singleContainer.querySelector('#btn-complete-challenge').addEventListener('click', () => {
      chState = updateChallengeState(challenge.id, { completed: true });
      syncStepper();
      const btn = singleContainer.querySelector('#btn-complete-challenge');
      const fb = singleContainer.querySelector('#complete-feedback');
      btn.textContent = 'Reto marcado como completado ✔';
      fb.textContent = '¡Progreso guardado! Puedes volver al mapa de retos cuando quieras.';
    });

    attachFooterNav(singleContainer);
  }

  function goToPhase(phaseNum) {
    activePhase = phaseNum;
    chState = updateChallengeState(challenge.id, { currentPhase: phaseNum });
    syncStepper();

    if (phaseNum >= 4 && phaseNum <= 6) {
      singleContainer.classList.add('hidden');
      singleContainer.innerHTML = '';
      workspaceContainer.classList.remove('hidden');
      ensureEditor();

      if (phaseNum === 4) renderPhase4Side();
      else if (phaseNum === 5) renderPhase5Side();
      else renderPhase6Side();

      workspaceFooter.innerHTML = renderFooterButtons(phaseNum);
      attachFooterNav(workspaceFooter);
    } else {
      workspaceContainer.classList.add('hidden');
      singleContainer.classList.remove('hidden');

      if (phaseNum === 1) renderPhase1();
      else if (phaseNum === 2) renderPhase2();
      else if (phaseNum === 3) renderPhase3();
      else renderPhase7();
    }
  }

  root.querySelectorAll('.step-btn').forEach((btn) => {
    btn.addEventListener('click', () => goToPhase(Number(btn.dataset.phase)));
  });

  goToPhase(activePhase);

  return () => {
    if (editorInstance) {
      editorInstance.destroy();
      editorInstance = null;
    }
  };
}
