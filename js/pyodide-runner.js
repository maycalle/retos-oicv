/* Controlador del Web Worker de Pyodide con timeout ante bucles infinitos */

let worker = null;
let status = 'idle'; // 'idle' | 'loading' | 'ready' | 'error'
let statusError = '';
let reqCounter = 0;
const pending = new Map();
const listeners = new Set();

function notify() {
  for (const cb of listeners) {
    try {
      cb(status, statusError);
    } catch {
      // Ignore subscriber errors
    }
  }
}

function setStatus(nextStatus, errMsg = '') {
  status = nextStatus;
  statusError = errMsg;
  notify();
}

function createWorker() {
  if (worker) {
    try {
      worker.terminate();
    } catch {
      // Ignore
    }
  }
  worker = new Worker('./js/pyodide-worker.js');
  worker.onmessage = (event) => {
    const msg = event.data || {};
    if (msg.type === 'ready') {
      setStatus('ready');
      return;
    }
    if (msg.type === 'init_error') {
      setStatus('error', msg.message || 'Error al cargar Pyodide');
      return;
    }
    if (msg.id && pending.has(msg.id)) {
      const entry = pending.get(msg.id);
      pending.delete(msg.id);
      clearTimeout(entry.timer);
      entry.resolve(msg);
    }
  };
  worker.onerror = (err) => {
    const message = err && err.message ? err.message : 'Error en el entorno Python';
    setStatus('error', message);
    for (const [id, entry] of pending.entries()) {
      clearTimeout(entry.timer);
      entry.reject(new Error(message));
      pending.delete(id);
    }
  };
  setStatus('loading');
  worker.postMessage({ type: 'init' });
}

export function initPyodide() {
  if (!worker) {
    createWorker();
  }
}

export function getPyodideStatus() {
  return { status, error: statusError };
}

export function subscribePyodideStatus(cb) {
  listeners.add(cb);
  cb(status, statusError);
  return () => listeners.delete(cb);
}

function sendWithTimeout(payload, timeoutMs, timeoutResultFactory) {
  initPyodide();
  const id = `req_${++reqCounter}`;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      // Reiniciar el worker porque un bucle infinito bloquea el hilo del worker
      createWorker();
      resolve(timeoutResultFactory());
    }, timeoutMs);

    pending.set(id, { resolve, reject, timer });
    worker.postMessage({ ...payload, id });
  });
}

export async function runPython(code, stdin = '', timeoutMs = 5000) {
  return sendWithTimeout(
    { type: 'run', code, stdin },
    timeoutMs,
    () => ({
      ok: false,
      stdout: '',
      stderr: 'TimeoutError: ejecución interrumpida tras superar 5 segundos.',
      errorType: 'TimeoutError',
      errorLine: null,
      friendlyError:
        'Tiempo límite superado (5 s). Es posible que tu programa tenga un bucle infinito: revisa la condición de tu while o los límites de tu for.',
      durationMs: timeoutMs,
    })
  );
}

export async function runPythonTests(code, tests, timeoutMs = 15000) {
  return sendWithTimeout(
    { type: 'run_tests', code, tests },
    timeoutMs,
    () => ({
      error:
        'Tiempo límite superado (15 s) al ejecutar las pruebas. Revisa si tu programa entra en un bucle infinito con alguno de los casos de prueba.',
      results: [],
    })
  );
}
