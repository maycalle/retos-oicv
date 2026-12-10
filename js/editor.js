/* Wrapper reutilizable para CodeMirror 5 con fallback a textarea */

export function createEditor(container, { initialCode = '', onChange = null, compact = false } = {}) {
  container.innerHTML = '';
  const host = document.createElement('div');
  host.className = `cm-host${compact ? ' cm-compact' : ''}`;
  container.appendChild(host);

  if (typeof window.CodeMirror === 'function') {
    const cm = window.CodeMirror(host, {
      value: initialCode,
      mode: 'python',
      lineNumbers: true,
      indentUnit: 4,
      tabSize: 4,
      indentWithTabs: false,
      autoCloseBrackets: true,
      matchBrackets: true,
      extraKeys: {
        Tab(instance) {
          if (instance.somethingSelected()) {
            instance.indentSelection('add');
          } else {
            instance.replaceSelection('    ', 'end');
          }
        },
        'Shift-Tab'(instance) {
          instance.indentSelection('subtract');
        },
      },
    });

    if (onChange) {
      cm.on('change', () => onChange(cm.getValue()));
    }

    return {
      getValue: () => cm.getValue(),
      setValue: (val) => cm.setValue(val ?? ''),
      refresh: () => setTimeout(() => cm.refresh(), 0),
      focus: () => cm.focus(),
      destroy: () => {
        host.remove();
      },
    };
  }

  // Fallback limpio si CodeMirror no está disponible
  const textarea = document.createElement('textarea');
  textarea.className = 'code-fallback';
  textarea.value = initialCode;
  textarea.spellcheck = false;
  textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value =
        textarea.value.substring(0, start) + '    ' + textarea.value.substring(end);
      textarea.selectionStart = textarea.selectionEnd = start + 4;
      if (onChange) onChange(textarea.value);
    }
  });
  if (onChange) {
    textarea.addEventListener('input', () => onChange(textarea.value));
  }
  host.appendChild(textarea);

  return {
    getValue: () => textarea.value,
    setValue: (val) => {
      textarea.value = val ?? '';
    },
    refresh: () => {},
    focus: () => textarea.focus(),
    destroy: () => {
      host.remove();
    },
  };
}
