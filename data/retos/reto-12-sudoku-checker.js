/* Reto 12: Sudoku Checker (IV Olimpíada Informàtica Comunitat Valenciana, 2025) */

export const reto12SudokuChecker = {
  id: 'reto-12-sudoku-checker',
  order: 12,
  title: 'Sudoku Checker',
  year: 2025,
  edition: 'IV Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-3',
  difficulty: 3,
  prevConcepts: ['repaso-listas-basico', 'repaso-bucles-funciones'],
  newConcepts: ['matrices-2d'],

  statement: {
    introHtml: `
      <p>Debes implementar un programa que compruebe si una solución de Sudoku (matriz de <code>9 &times; 9</code> dígitos del <code>0</code> al <code>9</code>, donde <code>0</code> indica casilla vacía) es válida o no.</p>
      <p>Para considerar una solución como válida:</p>
      <ul>
        <li>No puede contener casillas vacías (ceros).</li>
        <li>No puede haber dos o más dígitos del <code>1</code> al <code>9</code> iguales en una misma <strong>fila</strong>, <strong>columna</strong> o <strong>bloque de 3&times;3</strong>.</li>
      </ul>
    `,
    inputHtml: `
      <p>Primera línea: modo de funcionamiento (<code>1</code> o <code>2</code>).</p>
      <p>A continuación aparecen 9 líneas, cada una con 9 dígitos entre <code>0</code> y <code>9</code> separados por espacios.</p>
    `,
    outputHtml: `
      <ul>
        <li><strong>Modo 1:</strong> imprime <code>OK</code> si la solución es válida y <code>ERROR</code> si no lo es.</li>
        <li><strong>Modo 2:</strong> imprime <code>OK</code> si es válida y <code>ERROR</code> si no lo es; además, si es <code>ERROR</code>, imprime una cuadrícula 9&times;9 (dígitos separados por espacios) revelando las celdas que invalidan el sudoku (las vacías <code>0</code> y las que tienen dígitos repetidos en su fila, columna o bloque 3&times;3). Las celdas válidas aparecerán como un punto (<code>.</code>).</li>
      </ul>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (30 puntos):</strong> Modo de funcionamiento 1.</li>
        <li><strong>Test 2 (70 puntos):</strong> Modo de funcionamiento 2.</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo 1 · Solución válida (Modo 1)',
        input:
          '1\n9 2 3 7 6 1 8 4 5\n5 4 6 8 9 2 3 7 1\n8 1 7 5 4 3 9 6 2\n7 6 9 2 5 4 1 3 8\n1 3 5 9 8 6 4 2 7\n4 8 2 1 3 7 6 5 9\n2 7 4 3 1 9 5 8 6\n6 9 8 4 7 5 2 1 3\n3 5 1 6 2 8 7 9 4',
        output: 'OK',
      },
      {
        title: 'Ejemplo 2 · Solución no válida (Modo 2)',
        input:
          '2\n1 2 3 4 5 6 7 8 9\n2 0 4 5 6 7 8 9 1\n3 4 5 0 7 8 9 1 2\n4 5 6 7 8 9 1 2 3\n5 6 7 8 9 1 9 3 4\n6 7 8 9 1 0 3 4 5\n7 8 9 1 2 3 4 1 6\n8 9 1 2 3 4 5 6 7\n9 1 2 3 4 5 6 7 8',
        output:
          'ERROR\n. 2 3 . 5 6 . 8 9\n2 0 4 5 6 7 8 9 1\n3 4 . 0 7 . 9 1 .\n. 5 6 . 8 9 . . 3\n5 6 7 8 9 1 9 3 4\n6 7 . 9 1 0 3 4 .\n. 8 9 1 2 3 . 1 6\n8 9 1 2 3 4 . 6 7\n9 1 . 3 4 . 6 7 .',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En el Ejemplo 2, si en una fila aparece el dígito 9 dos veces, ¿cuál de los dos 9 se muestra y cuál se convierte en punto?',
      options: [
        'Solo el segundo 9.',
        'Ambos 9 invalidan la fila, así que los dos se muestran como 9 en la salida.',
        'Ambos se convierten en punto.',
      ],
      correctIndex: 1,
      explanation: '¡Exacto! Observa la fila 5 del Ejemplo 2 ("5 6 7 8 9 1 9 3 4"): aparecen los dos 9 porque ambos están duplicados.',
    },
    {
      question: 'En el Modo 2, ¿cómo aparece una celda que contenía un 0?',
      options: ['Como punto (.).', 'Como 0 (porque un 0 invalida el sudoku).', 'Como X.'],
      correctIndex: 1,
      explanation: 'Correcto: las celdas vacías (0) no son válidas y se imprimen como 0.',
    },
    {
      question: 'En el Modo 2, si la solución SÍ es válida, ¿hay que imprimir una cuadrícula llena de puntos debajo de OK?',
      options: [
        'Sí, siempre.',
        'No: el enunciado dice que la cuadrícula solo se imprime si la solución NO es válida.',
        'Se imprimen los números originales.',
      ],
      correctIndex: 1,
      explanation: '¡Bien leído! Si es válida, en ambos modos se imprime únicamente OK.',
    },
  ],

  designPrompts: [
    {
      id: 'd-grid',
      label: '¿Cómo almacenas el tablero y registras qué celdas son inválidas?',
      hint: 'Una matriz tablero[9][9] de enteros y otra matriz booleana invalida[9][9] inicializada en False.',
    },
    {
      id: 'd-dup',
      label: '¿Cómo decides si una celda (f, c) tiene su dígito repetido?',
      hint: 'Para una celda con valor v != 0, compruebas si aparece más de una vez en la fila f, en la columna c o en su bloque 3x3.',
    },
    {
      id: 'd-block',
      label: '¿Cómo recorres exactamente el bloque 3x3 al que pertenece la celda (f, c)?',
      hint: 'inicio_f = (f // 3) * 3 e inicio_c = (c // 3) * 3, con dos bucles de 0 a 2.',
    },
  ],

  pseudocodePlaceholder: `1. Leer modo (1 o 2) y la matriz 9x9
2. Crear matriz booleana invalida 9x9 con False
3. Para cada celda (f, c):
   - Si tablero[f][c] == 0 -> invalida[f][c] = True
   - Si tablero[f][c] aparece >1 vez en fila f, columna c o bloque 3x3 -> invalida[f][c] = True
4. Si ninguna celda es invalida -> imprimir OK
5. Si no -> imprimir ERROR, y si modo == 2 imprimir cada fila mostrando el dígito si invalida o "." si válida`,

  starterCode: `modo = int(input())
tablero = []
for f in range(9):
    fila = []
    for x in input().split():
        fila.append(int(x))
    tablero.append(fila)

# Comprueba ceros y duplicados en filas, columnas y bloques 3x3
`,

  defaultStdin:
    '2\n1 2 3 4 5 6 7 8 9\n2 0 4 5 6 7 8 9 1\n3 4 5 0 7 8 9 1 2\n4 5 6 7 8 9 1 2 3\n5 6 7 8 9 1 9 3 4\n6 7 8 9 1 0 3 4 5\n7 8 9 1 2 3 4 1 6\n8 9 1 2 3 4 5 6 7\n9 1 2 3 4 5 6 7 8',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Para el Modo 2 necesitas saber exactamente <strong>qué celdas</strong> incumplen las reglas. Una matriz auxiliar <code>invalida</code> de <code>9 &times; 9</code> booleanos hace muy limpia esa comprobación.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Escribe una función <code>es_celda_invalida(tablero, f, c)</code> que devuelva <code>True</code> si <code>tablero[f][c] == 0</code>, o si el valor <code>v = tablero[f][c]</code> aparece más de 1 vez en la fila <code>f</code>, en la columna <code>c</code> o en su bloque 3&times;3.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Para contar apariciones en el bloque 3&times;3 de <code>(f, c)</code>: calcula <code>bf = (f // 3) * 3</code> y <code>bc = (c // 3) * 3</code>, y recorre <code>df</code> y <code>dc</code> en <code>range(3)</code> contando cuántas veces aparece <code>v</code> en <code>tablero[bf + df][bc + dc]</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Si alguna celda tiene <code>invalida[f][c] == True</code>, el tablero completo tiene <code>ERROR</code>. Si <code>modo == 2</code>, construye cada fila convirtiendo a <code>str(tablero[f][c])</code> cuando es inválida o a <code>"."</code> cuando es válida, y únelos con <code>" ".join(...)</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa la función de comprobación de celda:
        <pre><code>def es_invalida(tablero, f, c):
    v = tablero[f][c]
    if v == 0:
        return True
    if tablero[f].count(v) > 1:
        return True
    cont_col = 0
    for i in range(9):
        if tablero[i][c] == v:
            cont_col = cont_col + 1
    if cont_col > 1:
        return True
    bf = (f // 3) * 3
    bc = (c // 3) * 3
    cont_bloq = 0
    for df in range(3):
        for dc in range(3):
            if tablero[bf + df][bc + dc] == ___:
                cont_bloq = cont_bloq + 1
    return cont_bloq > ___</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Matriz 2D 9x9 como lista de listas',
      'Cálculo del bloque 3x3 con (f // 3) * 3 y (c // 3) * 3',
      'Matriz booleana auxiliar para el Modo 2',
    ],
    code: `def es_invalida(tablero, f, c):
    v = tablero[f][c]
    if v == 0:
        return True

    if tablero[f].count(v) > 1:
        return True

    cont_col = 0
    for i in range(9):
        if tablero[i][c] == v:
            cont_col = cont_col + 1
    if cont_col > 1:
        return True

    bf = (f // 3) * 3
    bc = (c // 3) * 3
    cont_bloq = 0
    for df in range(3):
        for dc in range(3):
            if tablero[bf + df][bc + dc] == v:
                cont_bloq = cont_bloq + 1

    return cont_bloq > 1


modo = int(input())
tablero = []
for f in range(9):
    fila = []
    for texto in input().split():
        fila.append(int(texto))
    tablero.append(fila)

invalida = []
hay_error = False

for f in range(9):
    fila_inv = []
    for c in range(9):
        inv = es_invalida(tablero, f, c)
        fila_inv.append(inv)
        if inv:
            hay_error = True
    invalida.append(fila_inv)

if not hay_error:
    print("OK")
else:
    print("ERROR")
    if modo == 2:
        for f in range(9):
            salida_fila = []
            for c in range(9):
                if invalida[f][c]:
                    salida_fila.append(str(tablero[f][c]))
                else:
                    salida_fila.append(".")
            print(" ".join(salida_fila))`,
    explanationHtml: `
      <ul>
        <li><strong>Comprobación uniforme celda a celda:</strong> cada celda <code>(f, c)</code> comprueba sus 3 restricciones (fila, columna y bloque). Así, si un número está duplicado, <em>todas</em> sus ocurrencias quedan marcadas automáticamente.</li>
        <li><strong>Ceros conservados:</strong> <code>v == 0</code> devuelve <code>True</code>, por lo que en Modo 2 se imprime <code>"0"</code> y no <code>"."</code>.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r12-ej1',
      name: 'Ejemplo 1 oficial · Sudoku válido (Modo 1)',
      category: 'Enunciado',
      visible: true,
      input:
        '1\n9 2 3 7 6 1 8 4 5\n5 4 6 8 9 2 3 7 1\n8 1 7 5 4 3 9 6 2\n7 6 9 2 5 4 1 3 8\n1 3 5 9 8 6 4 2 7\n4 8 2 1 3 7 6 5 9\n2 7 4 3 1 9 5 8 6\n6 9 8 4 7 5 2 1 3\n3 5 1 6 2 8 7 9 4',
      expected: 'OK',
    },
    {
      id: 'r12-ej2',
      name: 'Ejemplo 2 oficial · Sudoku inválido (Modo 2)',
      category: 'Enunciado',
      visible: true,
      input:
        '2\n1 2 3 4 5 6 7 8 9\n2 0 4 5 6 7 8 9 1\n3 4 5 0 7 8 9 1 2\n4 5 6 7 8 9 1 2 3\n5 6 7 8 9 1 9 3 4\n6 7 8 9 1 0 3 4 5\n7 8 9 1 2 3 4 1 6\n8 9 1 2 3 4 5 6 7\n9 1 2 3 4 5 6 7 8',
      expected:
        'ERROR\n. 2 3 . 5 6 . 8 9\n2 0 4 5 6 7 8 9 1\n3 4 . 0 7 . 9 1 .\n. 5 6 . 8 9 . . 3\n5 6 7 8 9 1 9 3 4\n6 7 . 9 1 0 3 4 .\n. 8 9 1 2 3 . 1 6\n8 9 1 2 3 4 . 6 7\n9 1 . 3 4 . 6 7 .',
    },
    {
      id: 'r12-valido-m2',
      name: 'Caso límite · Sudoku válido en Modo 2 (solo OK)',
      category: 'Casos límite',
      visible: true,
      input:
        '2\n9 2 3 7 6 1 8 4 5\n5 4 6 8 9 2 3 7 1\n8 1 7 5 4 3 9 6 2\n7 6 9 2 5 4 1 3 8\n1 3 5 9 8 6 4 2 7\n4 8 2 1 3 7 6 5 9\n2 7 4 3 1 9 5 8 6\n6 9 8 4 7 5 2 1 3\n3 5 1 6 2 8 7 9 4',
      expected: 'OK',
    },
    {
      id: 'r12-oculta',
      name: 'Prueba oculta · Modo 2 con error solo en bloques 3x3 (filas y columnas sin repetir)',
      category: 'Oculta',
      visible: false,
      input:
        '2\n9 2 7 3 6 1 8 4 5\n5 4 8 6 9 2 3 7 1\n8 1 5 7 4 3 9 6 2\n7 6 2 9 5 4 1 3 8\n1 3 9 5 8 6 4 2 7\n4 8 1 2 3 7 6 5 9\n2 7 3 4 1 9 5 8 6\n6 9 4 8 7 5 2 1 3\n3 5 6 1 2 8 7 9 4',
      expected:
        'ERROR\n. . . 3 6 . . . .\n5 . 8 6 . . . . .\n8 . 5 . . 3 . . .\n. . . . 5 . . . .\n1 . . 5 . . . . .\n. . 1 . . . . . .\n. . 3 . 1 . . . .\n6 . . 8 . . . . .\n3 . 6 1 . 8 . . .',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) en Modo 2 se muestran TODAS las ocurrencias de un número repetido (no solo la segunda); 2) las celdas 0 se muestran como 0; 3) si el sudoku es válido, Modo 2 solo imprime OK.';
  },

  reflectionConceptOptions: [
    'Matriz 9x9 (lista de listas)',
    'Recorrido de filas y columnas',
    'Subbloques 3x3 con división entera //',
    'Matriz booleana auxiliar para formato de salida',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué comprobación te costó más: filas, columnas o bloques 3x3?' },
    { id: 'bug', label: '¿Tuviste algún fallo al distinguir 0 de dígitos válidos en el Modo 2?' },
    { id: 'alternative', label: '¿Cómo comprobarías cada fila, columna y bloque usando un set()?' },
    { id: 'efficiency', label: '¿Qué ventaja tiene comprobar cada celda por separado frente a comprobar bloque por bloque?' },
  ],
};
