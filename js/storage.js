const STORAGE_KEY = 'oicv_cuaderno_v1';

const DEFAULT_STATE = {
  theme: 'light',
  studentName: '',
  lastChallengeId: null,
  lastExportedAt: null,
  dirtySinceExport: false,
  concepts: {},
  challenges: {},
};

let memoryState = null;
const storageListeners = new Set();

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function notifyStorage() {
  for (const cb of storageListeners) {
    try {
      cb(memoryState);
    } catch {
      // Ignore subscriber errors
    }
  }
}

export function subscribeStorage(cb) {
  storageListeners.add(cb);
  cb(loadState());
  return () => storageListeners.delete(cb);
}

export function loadState() {
  if (memoryState) return memoryState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      memoryState = clone(DEFAULT_STATE);
      return memoryState;
    }
    const parsed = JSON.parse(raw);
    memoryState = {
      ...clone(DEFAULT_STATE),
      ...parsed,
      concepts: parsed.concepts && typeof parsed.concepts === 'object' ? parsed.concepts : {},
      challenges: parsed.challenges && typeof parsed.challenges === 'object' ? parsed.challenges : {},
    };
  } catch {
    memoryState = clone(DEFAULT_STATE);
  }
  return memoryState;
}

export function saveState(state = loadState()) {
  memoryState = state;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors safely
  }
  notifyStorage();
}

export function getTheme() {
  return loadState().theme || 'light';
}

export function setTheme(theme) {
  const state = loadState();
  state.theme = theme === 'dark' ? 'dark' : 'light';
  saveState(state);
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.setAttribute('data-theme', state.theme);
  }
  return state.theme;
}

export function getStudentName() {
  return loadState().studentName || '';
}

export function setStudentName(name) {
  const state = loadState();
  state.studentName = String(name ?? '').trim();
  saveState(state);
  return state.studentName;
}

export function isDirtySinceExport() {
  return Boolean(loadState().dirtySinceExport);
}

export function getLastExportedAt() {
  return loadState().lastExportedAt || null;
}

export function getConceptState(conceptId) {
  const state = loadState();
  if (!state.concepts[conceptId]) {
    state.concepts[conceptId] = {
      viewed: false,
      exercisePassed: false,
      code: '',
    };
  }
  return state.concepts[conceptId];
}

export function updateConceptState(conceptId, patch) {
  const state = loadState();
  const current = getConceptState(conceptId);
  state.concepts[conceptId] = {
    ...current,
    ...patch,
  };
  state.dirtySinceExport = true;
  saveState(state);
  return state.concepts[conceptId];
}

export function getChallengeState(challengeId, templateCode = '', defaultStdin = '') {
  const state = loadState();
  if (!state.challenges[challengeId]) {
    state.challenges[challengeId] = {
      started: false,
      completed: false,
      currentPhase: 1,
      comprehensionChecked: {},
      designChecked: {},
      pseudocode: '',
      code: templateCode,
      customStdin: defaultStdin,
      hintsUnlocked: 0,
      solutionViewed: false,
      testsPassed: 0,
      testsTotal: 0,
      allTestsPassed: false,
      reflection: {
        concepts: [],
        answers: {},
      },
      updatedAt: null,
    };
  }
  return state.challenges[challengeId];
}

export function updateChallengeState(challengeId, patch) {
  const state = loadState();
  const current = getChallengeState(challengeId);
  state.challenges[challengeId] = {
    ...current,
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  if (patch.started !== false) {
    state.lastChallengeId = challengeId;
  }
  state.dirtySinceExport = true;
  saveState(state);
  return state.challenges[challengeId];
}

export function resetChallengeCode(challengeId, templateCode) {
  return updateChallengeState(challengeId, {
    code: templateCode,
  });
}

export function getGlobalStats(catalog, customState = null) {
  const state = customState || loadState();
  const availableChallenges = catalog.challenges.filter((c) => c.status === 'available');
  const totalChallenges = catalog.challenges.length;

  let startedCount = 0;
  let completedCount = 0;
  let totalHintsUsed = 0;
  let testsPassedTotal = 0;
  let solutionsViewedCount = 0;

  for (const ch of availableChallenges) {
    const cs = state.challenges ? state.challenges[ch.id] : null;
    if (cs) {
      if (cs.started) startedCount += 1;
      if (cs.completed) completedCount += 1;
      totalHintsUsed += cs.hintsUnlocked || 0;
      testsPassedTotal += cs.testsPassed || 0;
      if (cs.solutionViewed) solutionsViewedCount += 1;
    }
  }

  const allConcepts = [...catalog.reviews, ...catalog.newConcepts];
  const availableConcepts = allConcepts.filter((c) => c.status === 'available');
  let conceptsViewed = 0;
  let conceptsPassed = 0;

  for (const co of availableConcepts) {
    const st = state.concepts ? state.concepts[co.id] : null;
    if (st && st.viewed) conceptsViewed += 1;
    if (st && st.exercisePassed) conceptsPassed += 1;
  }

  return {
    totalChallenges,
    availableChallengesCount: availableChallenges.length,
    startedCount,
    completedCount,
    totalHintsUsed,
    testsPassedTotal,
    solutionsViewedCount,
    conceptsViewed,
    conceptsPassed,
    availableConceptsCount: availableConcepts.length,
    lastChallengeId: state.lastChallengeId || null,
  };
}

export function buildExportPayload() {
  const state = loadState();
  const exportedAt = new Date().toISOString();
  return {
    schema: 'oicv-cuaderno-progress',
    version: 1,
    exportedAt,
    studentName: state.studentName || '',
    data: {
      lastChallengeId: state.lastChallengeId || null,
      concepts: clone(state.concepts || {}),
      challenges: clone(state.challenges || {}),
    },
  };
}

export function makeExportFilename(studentName = getStudentName(), date = new Date()) {
  const isoDay = date.toISOString().slice(0, 10);
  const slug = String(studentName || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);

  return slug ? `progreso-oicv-${slug}-${isoDay}.json` : `progreso-oicv-${isoDay}.json`;
}

export function downloadProgressFile() {
  const payload = buildExportPayload();
  const json = JSON.stringify(payload, null, 2);
  const filename = makeExportFilename(payload.studentName);

  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  const state = loadState();
  state.lastExportedAt = payload.exportedAt;
  state.dirtySinceExport = false;
  saveState(state);

  return { filename, exportedAt: payload.exportedAt };
}

export function validateProgressPayload(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'El archivo no contiene un objeto JSON válido.' };
  }
  if (parsed.schema !== 'oicv-cuaderno-progress') {
    return {
      ok: false,
      error: 'Este archivo no corresponde a una copia de progreso del Cuaderno OICV.',
    };
  }
  if (parsed.version !== 1) {
    return {
      ok: false,
      error: `Versión de copia no compatible (${String(parsed.version)}).`,
    };
  }
  if (!parsed.data || typeof parsed.data !== 'object' || Array.isArray(parsed.data)) {
    return { ok: false, error: 'Falta el bloque "data" dentro del archivo de progreso.' };
  }
  const { concepts, challenges, lastChallengeId } = parsed.data;
  if (!concepts || typeof concepts !== 'object' || Array.isArray(concepts)) {
    return { ok: false, error: 'El campo "data.concepts" no tiene un formato válido.' };
  }
  if (!challenges || typeof challenges !== 'object' || Array.isArray(challenges)) {
    return { ok: false, error: 'El campo "data.challenges" no tiene un formato válido.' };
  }

  return {
    ok: true,
    normalized: {
      schema: 'oicv-cuaderno-progress',
      version: 1,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null,
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName.trim() : '',
      data: {
        lastChallengeId: typeof lastChallengeId === 'string' ? lastChallengeId : null,
        concepts: clone(concepts),
        challenges: clone(challenges),
      },
    },
  };
}

export function importProgressFromText(jsonText, catalog = null) {
  let parsed;
  try {
    parsed = JSON.parse(String(jsonText ?? ''));
  } catch {
    return { ok: false, error: 'El archivo no es un JSON válido (revisa que no esté dañado).' };
  }

  const check = validateProgressPayload(parsed);
  if (!check.ok) return check;

  const { normalized } = check;
  const currentTheme = getTheme();
  memoryState = {
    ...clone(DEFAULT_STATE),
    theme: currentTheme,
    studentName: normalized.studentName,
    lastChallengeId: normalized.data.lastChallengeId,
    lastExportedAt: normalized.exportedAt,
    dirtySinceExport: false,
    concepts: normalized.data.concepts,
    challenges: normalized.data.challenges,
  };
  saveState(memoryState);

  return {
    ok: true,
    studentName: memoryState.studentName,
    exportedAt: memoryState.lastExportedAt,
    statsSummary: catalog ? getGlobalStats(catalog, memoryState) : null,
  };
}

export function hasAnySavedProgress() {
  const state = loadState();
  return (
    Object.keys(state.concepts || {}).length > 0 ||
    Object.keys(state.challenges || {}).length > 0
  );
}

export function resetAllProgress() {
  const currentTheme = getTheme();
  memoryState = {
    ...clone(DEFAULT_STATE),
    theme: currentTheme,
  };
  saveState(memoryState);
  return memoryState;
}
