/* Web Worker para ejecutar Python real con Pyodide en un entorno aislado */
importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js');

let pyodide = null;
let readyPromise = null;

async function ensurePyodide() {
  if (pyodide) return pyodide;
  if (!readyPromise) {
    readyPromise = (async () => {
      pyodide = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/',
      });
      await pyodide.runPythonAsync(`
import sys
import io
import builtins
import traceback

def _oicv_exec(user_code, stdin_text):
    lines = stdin_text.replace('\\r\\n', '\\n').split('\\n')
    if len(lines) > 0 and lines[-1] == '':
        lines = lines[:-1]
    idx = [0]

    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()

    orig_stdout = sys.stdout
    orig_stderr = sys.stderr
    orig_stdin = sys.stdin
    orig_input = builtins.input

    def custom_input(prompt=''):
        if prompt:
            stdout_buf.write(str(prompt))
        if idx[0] >= len(lines):
            raise EOFError('No hay más datos en la entrada estándar')
        val = lines[idx[0]]
        idx[0] += 1
        return val

    sys.stdout = stdout_buf
    sys.stderr = stderr_buf
    sys.stdin = io.StringIO(stdin_text)
    builtins.input = custom_input

    ok = True
    err_type = ''
    err_msg = ''
    err_line = None

    try:
        compiled = compile(user_code, '<programa>', 'exec')
        ns = {'__name__': '__main__'}
        exec(compiled, ns)
    except BaseException as exc:
        ok = False
        err_type = type(exc).__name__
        err_msg = str(exc)
        tb = traceback.extract_tb(exc.__traceback__)
        for frame in reversed(tb):
            if frame.filename == '<programa>':
                err_line = frame.lineno
                break
        if err_line is None and hasattr(exc, 'lineno'):
            err_line = exc.lineno
        traceback.print_exc(file=stderr_buf)
    finally:
        sys.stdout = orig_stdout
        sys.stderr = orig_stderr
        sys.stdin = orig_stdin
        builtins.input = orig_input

    return {
        'ok': ok,
        'stdout': stdout_buf.getvalue(),
        'stderr': stderr_buf.getvalue(),
        'errorType': err_type,
        'errorMsg': err_msg,
        'errorLine': err_line,
    }
`);
      return pyodide;
    })();
  }
  return readyPromise;
}

function translateError(errorType, errorMsg, errorLine) {
  const loc = errorLine ? `en la línea ${errorLine}` : 'en tu programa';
  switch (errorType) {
    case 'SyntaxError':
      return `Error de sintaxis ${loc}: revisa si falta algún paréntesis, comillas o los dos puntos ":" al final de un if, for o while.`;
    case 'IndentationError':
      return `Error de sangría (indentación) ${loc}: en Python las instrucciones dentro de un if, for, while o def deben ir alineadas con 4 espacios.`;
    case 'NameError': {
      const match = /name '([^']+)' is not defined/.exec(errorMsg || '');
      const varName = match ? match[1] : '';
      return varName
        ? `Variable o función no definida ${loc}: "${varName}" no existe todavía. Revisa si la has escrito exactamente igual o si la creaste antes de usarla.`
        : `Nombre no definido ${loc}: estás usando una variable o función que no existe.`;
    }
    case 'ValueError':
      return `Error de valor ${loc}: intentaste convertir o usar un dato con formato incompatible (por ejemplo, int() sobre un texto que no es un número entero, o separar demasiadas/pocas partes).`;
    case 'TypeError':
      return `Error de tipos ${loc}: estás mezclando tipos incompatibles (por ejemplo, sumar texto y número sin str(), o multiplicar texto por texto).`;
    case 'IndexError':
      return `Índice fuera de rango ${loc}: intentaste acceder a una posición de una lista o texto que no existe (recuerda que los índices empiezan en 0).`;
    case 'EOFError':
      return `Faltan datos en la entrada ${loc}: tu programa llamó a input() más veces de las líneas disponibles en la entrada estándar.`;
    case 'ZeroDivisionError':
      return `División por cero ${loc}: intentaste dividir entre 0.`;
    default:
      return `${errorType || 'Error'} ${loc}: ${errorMsg || 'revisa esa línea.'}`;
  }
}

function toLines(text) {
  const norm = String(text ?? '').replace(/\r\n/g, '\n');
  if (norm === '') return [];
  const trimmedEnd = norm.endsWith('\n') ? norm.slice(0, -1) : norm;
  return trimmedEnd.split('\n');
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function runSingle(py, code, stdin) {
  const execFn = py.globals.get('_oicv_exec');
  const t0 = performance.now();
  const proxy = execFn(code, stdin || '');
  const res = proxy.toJs({ dict_converter: Object.fromEntries });
  proxy.destroy();
  const durationMs = Math.round(performance.now() - t0);
  return {
    ...res,
    durationMs,
    friendlyError: res.ok ? '' : translateError(res.errorType, res.errorMsg, res.errorLine),
  };
}

self.onmessage = async (event) => {
  const msg = event.data || {};
  if (msg.type === 'init') {
    try {
      await ensurePyodide();
      self.postMessage({ type: 'ready' });
    } catch (err) {
      self.postMessage({
        type: 'init_error',
        message: err && err.message ? err.message : String(err),
      });
    }
    return;
  }

  if (msg.type === 'run') {
    try {
      const py = await ensurePyodide();
      const result = runSingle(py, msg.code || '', msg.stdin || '');
      self.postMessage({ type: 'result', id: msg.id, ...result });
    } catch (err) {
      self.postMessage({
        type: 'result',
        id: msg.id,
        ok: false,
        stdout: '',
        stderr: String(err),
        errorType: 'RuntimeError',
        errorLine: null,
        friendlyError: 'No se pudo ejecutar el código Python en el navegador.',
        durationMs: 0,
      });
    }
    return;
  }

  if (msg.type === 'run_tests') {
    try {
      const py = await ensurePyodide();
      const tests = Array.isArray(msg.tests) ? msg.tests : [];
      const results = [];
      for (const tc of tests) {
        const res = runSingle(py, msg.code || '', tc.input || '');
        const expectedLines = toLines(tc.expected || '');
        const actualLines = toLines(res.stdout || '');
        const passed = res.ok && arraysEqual(actualLines, expectedLines);
        results.push({
          id: tc.id,
          name: tc.name,
          category: tc.category || 'general',
          visible: tc.visible !== false,
          input: tc.input || '',
          expected: tc.expected || '',
          actual: res.stdout || '',
          ok: res.ok,
          passed,
          friendlyError: res.friendlyError,
          stderr: res.stderr || '',
          durationMs: res.durationMs,
        });
      }
      self.postMessage({ type: 'test_results', id: msg.id, results });
    } catch (err) {
      self.postMessage({
        type: 'test_results',
        id: msg.id,
        error: err && err.message ? err.message : String(err),
        results: [],
      });
    }
  }
};
