/* Reto 15: Laberinto aritmético (III Olimpíada Informàtica Comunitat Valenciana, 2024) */

export const reto15LaberintoAritmetico = {
  id: 'reto-15-laberinto-aritmetico',
  order: 15,
  title: 'Laberinto aritmético',
  year: 2024,
  edition: 'III Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-3',
  difficulty: 4,
  prevConcepts: ['repaso-bucles-funciones'],
  newConcepts: ['matrices-2d', 'conjuntos-y-ciclos', 'bfs-oleadas'],

  statement: {
    introHtml: `
      <p>En un laberinto aritmético de <code>N &times; M</code> casillas, empezamos en la casilla de salida indicada (donde siempre hay una flecha) y seguimos su dirección en línea recta. Cuando encontramos una flecha (<code>^</code>, <code>v</code>, <code>&lt;</code>, <code>&gt;</code>), cambiamos la dirección en ese sentido y continuamos hasta llegar a la casilla final <code>@</code>.</p>
      <p>Por el camino vamos encontrando números (del <code>1</code> al <code>9</code>) y operaciones (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>=</code>) que debemos ir evaluando <strong>a medida que avanzamos</strong> (de izquierda a derecha, sin precedencia de operadores). Es posible pasar más de una vez por la misma casilla (por ejemplo, primero verticalmente y luego horizontalmente).</p>
      <p>Un tablero no tiene solución (<code>SIN SOLUCION</code>) cuando:</p>
      <ul>
        <li>Siguiendo las flechas nos salimos del tablero.</li>
        <li>Entramos en un bucle infinito y nunca llegamos a <code>@</code>.</li>
        <li>La secuencia encontrada no alterna operandos y operadores empezando y terminando por un operando seguido del signo <code>=</code> (y finalmente <code>@</code>). La secuencia correcta más corta posible es un dígito seguido de <code>=</code> y luego <code>@</code>.</li>
      </ul>
    `,
    inputHtml: `
      <ul>
        <li>Primera línea: <code>N</code> y <code>M</code> (<code>3 &le; N, M &le; 10</code>).</li>
        <li>Segunda línea: coordenadas <code>fila columna</code> de la casilla de salida (<code>(0, 0)</code> es la esquina superior izquierda).</li>
        <li>Siguientes <code>N</code> líneas: <code>M</code> caracteres sin espacios (<code>^</code>, <code>v</code>, <code>&lt;</code>, <code>&gt;</code>, dígitos <code>1..9</code>, operadores <code>+ - * / =</code>, final <code>@</code> o casilla vacía <code>0</code>).</li>
      </ul>
    `,
    outputHtml: `
      <p>Una única línea con el resultado entero (positivo, cero o negativo) de las operaciones, o <code>SIN SOLUCION</code> si el tablero no tiene solución.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (10 puntos):</strong> Todos los tableros tienen solución.</li>
        <li><strong>Test 2 (20 puntos):</strong> Hay tableros sin solución por salirse del tablero.</li>
        <li><strong>Test 3 (30 puntos):</strong> También hay secuencias de operaciones incorrectas al llegar a <code>@</code>.</li>
        <li><strong>Test 4 (40 puntos):</strong> También hay tableros que ciclan indefinidamente sin salir ni llegar a <code>@</code>.</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo oficial del enunciado: (3 + 4) * 2 = 14',
        input: '5 6\n0 1\n0>03v0\n>v00+0\n=0v40<\n0@*0>^\n^2<000',
        output: '14',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En el ejemplo oficial, aparece 3 + 4 * 2. ¿Por qué da 14 y no 11?',
      options: [
        'Porque evaluamos las operaciones en el orden en que las encontramos por el camino: (3 + 4) * 2 = 14.',
        'Porque la multiplicación siempre va antes.',
        'Porque hay paréntesis ocultos.',
      ],
      correctIndex: 0,
      explanation: '¡Exacto! Se opera secuencialmente según avanzas por el laberinto.',
    },
    {
      question: 'Si pasamos por la casilla (2, 4) primero hacia abajo y más tarde hacia la izquierda, ¿eso es un ciclo infinito?',
      options: [
        'Sí, si repetimos (fila, col) siempre hay bucle.',
        'No: solo hay ciclo infinito si repetimos la misma casilla (fila, col) llevando ADEMÁS la misma dirección (df, dc).',
        'Depende de si la casilla es 0.',
      ],
      correctIndex: 1,
      explanation: '¡Clave fundamental! Un cruce perpendicular tiene direcciones distintas y es totalmente válido.',
    },
    {
      question: '¿Para qué sirve el carácter "0" en la entrada del tablero?',
      options: [
        'Es el número cero de la operación.',
        'Representa una casilla vacía (se atraviesa sin hacer nada).',
        'Detiene el recorrido.',
      ],
      correctIndex: 1,
      explanation: 'Correcto: los números operables son del 1 al 9, mientras que "0" es una casilla vacía.',
    },
  ],

  designPrompts: [
    {
      id: 'd-cycle',
      label: '¿Cómo detectas si el recorrido entra en un bucle infinito sin impedir cruces válidos?',
      hint: 'Guardas estados (fila, col, df, dc) en un conjunto visitados = set(). Si vuelves a entrar en un estado ya visto -> SIN SOLUCION.',
    },
    {
      id: 'd-lex',
      label: '¿Cómo validas que la secuencia alterna operando y operador hasta "=" y "@"?',
      hint: 'Llevas una variable estado que espera primero "num" (1..9), luego "op_o_igual" (+, -, *, /, =). Tras "=", pasa a "fin", donde solo admite "@" (y flechas o 0).',
    },
    {
      id: 'd-div',
      label: '¿Cómo evalúas la división entera aunque el resultado acumulado sea negativo?',
      hint: 'Si b == 0 -> SIN SOLUCION; si no, int(resultado / b) trunca exactamente hacia cero.',
    },
  ],

  pseudocodePlaceholder: `1. Leer N, M, coordenadas iniciales (f, c) y el tablero
2. Diccionario de flechas: "^": (-1,0), "v": (1,0), "<": (0,-1), ">": (0,1)
3. visitados = set(); estado = "num"; resultado = None; op = None
4. Bucle mientras 0 <= f < N y 0 <= c < M:
   - Leer celda = tablero[f][c]
   - Si celda es flecha -> cambiar (df, dc)
   - Comprobar si (f, c, df, dc) ya está en visitados -> SIN SOLUCION
   - Añadir (f, c, df, dc) a visitados
   - Según celda ("0", dígito, operador, "=", "@"): validar y actualizar estado/resultado
   - Avanzar f = f + df, c = c + dc
5. Si salió del tablero -> SIN SOLUCION`,

  starterCode: `primera = input().split()
n = int(primera[0])
m = int(primera[1])

inicio = input().split()
f = int(inicio[0])
c = int(inicio[1])

tablero = []
for _ in range(n):
    tablero.append(input().strip())

# Simula el recorrido detectando límites, ciclos (f, c, df, dc) y validando la expresión
`,

  defaultStdin: '5 6\n0 1\n0>03v0\n>v00+0\n=0v40<\n0@*0>^\n^2<000',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Separa mentalmente dos problemas en cada paso: 1) <strong>movimiento</strong> (flechas, salirse del tablero, ciclos); 2) <strong>evaluación de la expresión</strong> (alternar dígito y operador hasta <code>=</code> y después <code>@</code>).',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Usa un diccionario <code>flechas = {"^": (-1, 0), "v": (1, 0), "&lt;": (0, -1), "&gt;": (0, 1)}</code>. En cada casilla, si hay flecha actualizas <code>df, dc</code> antes de guardar el estado <code>(f, c, df, dc)</code> en <code>visitados = set()</code>.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Usa una variable <code>esperado</code> con 3 posibles valores: <code>"num"</code> (al principio y tras <code>+ - * /</code>), <code>"op"</code> (tras leer un dígito <code>1..9</code>; aquí acepta <code>+ - * /</code> o <code>=</code>) y <code>"fin"</code> (tras leer <code>=</code>; aquí solo acepta <code>@</code> para terminar con éxito).',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Cuidado con el carácter <code>"0"</code>: siempre es una casilla vacía y nunca cambia <code>esperado</code>. Si aparece un carácter que no encaja con lo que toca según <code>esperado</code> (por ejemplo llegar a <code>@</code> antes de ver <code>=</code>, o encontrar dos dígitos seguidos), imprime <code>SIN SOLUCION</code> y termina.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Revisa cómo manejar las transiciones en cada casilla:
        <pre><code>if celda in flechas:
    df, dc = flechas[celda]
    if (f, c, df, dc) in visitados:
        # Ciclo infinito -> SIN SOLUCION
        ...
    visitados.add((f, c, df, dc))
elif celda == "0":
    if (f, c, df, dc) in visitados:
        ...
    visitados.add((f, c, df, dc))
elif celda in "123456789":
    if esperado != "num": # Error de secuencia
        ...
    # Aplicar op pendiente o inicializar resultado, y pasar esperado = "op"</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Matriz 2D de caracteres y diccionario de direcciones para flechas',
      'Conjunto set() con tuplas (f, c, df, dc) para detectar ciclos sin prohibir cruces',
      'Máquina de estados ("num", "op", "fin") para validar la expresión',
    ],
    code: `flechas = {
    "^": (-1, 0),
    "v": (1, 0),
    "<": (0, -1),
    ">": (0, 1),
}

primera = input().split()
n = int(primera[0])
m = int(primera[1])

inicio = input().split()
f = int(inicio[0])
c = int(inicio[1])

tablero = []
for _ in range(n):
    tablero.append(input().strip())

df, dc = flechas[tablero[f][c]]
visitados = set()

esperado = "num"
resultado = 0
op_pendiente = "+"
resuelto = False

while 0 <= f < n and 0 <= c < m:
    celda = tablero[f][c]

    if celda in flechas:
        df, dc = flechas[celda]

    estado = (f, c, df, dc)
    if estado in visitados:
        break
    visitados.add(estado)

    if celda == "0" or celda in flechas:
        pass
    elif celda in "123456789":
        if esperado != "num":
            break
        valor = int(celda)
        if op_pendiente == "+":
            resultado = resultado + valor
        elif op_pendiente == "-":
            resultado = resultado - valor
        elif op_pendiente == "*":
            resultado = resultado * valor
        elif op_pendiente == "/":
            if valor == 0:
                break
            resultado = int(resultado / valor)
        esperado = "op"
    elif celda in "+-*/":
        if esperado != "op":
            break
        op_pendiente = celda
        esperado = "num"
    elif celda == "=":
        if esperado != "op":
            break
        esperado = "fin"
    elif celda == "@":
        if esperado == "fin":
            resuelto = True
        break
    else:
        break

    f = f + df
    c = c + dc

if resuelto:
    print(resultado)
else:
    print("SIN SOLUCION")`,
    explanationHtml: `
      <ul>
        <li><strong>Estado completo <code>(f, c, df, dc)</code>:</strong> actualizar <code>df, dc</code> antes de registrar el estado permite pasar por la misma casilla en otra dirección sin falsos positivos de ciclo.</li>
        <li><strong>Evaluación directa:</strong> iniciando <code>resultado = 0</code> y <code>op_pendiente = "+"</code>, el primer dígito hace <code>0 + valor</code> automáticamente sin necesidad de casos especiales.</li>
        <li><strong>Validación estricta:</strong> llegar a <code>@</code> solo marca <code>resuelto = True</code> si antes ya leímos un operando y el signo <code>=</code> (<code>esperado == "fin"</code>).</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r15-ej1',
      name: 'Ejemplo oficial · (3 + 4) * 2 = 14',
      category: 'Enunciado',
      visible: true,
      input: '5 6\n0 1\n0>03v0\n>v00+0\n=0v40<\n0@*0>^\n^2<000',
      expected: '14',
    },
    {
      id: 'r15-corto',
      name: 'Secuencia mínima válida (5=@)',
      category: 'Básico',
      visible: true,
      input: '3 4\n0 0\n>5=@\n0000\n0000',
      expected: '5',
    },
    {
      id: 'r15-salida',
      name: 'Test 2 · Se sale del tablero -> SIN SOLUCION',
      category: 'Casos límite',
      visible: true,
      input: '3 3\n0 0\n>30\n000\n00@',
      expected: 'SIN SOLUCION',
    },
    {
      id: 'r15-sintaxis',
      name: 'Test 3 · Llega a @ sin = o con operadores seguidos -> SIN SOLUCION',
      category: 'Casos límite',
      visible: true,
      input: '3 5\n0 0\n>3+*@\n00000\n00000',
      expected: 'SIN SOLUCION',
    },
    {
      id: 'r15-ciclo',
      name: 'Test 4 · Bucle infinito entre flechas -> SIN SOLUCION',
      category: 'Casos límite',
      visible: true,
      input: '3 3\n0 0\n>v0\n^<0\n00@',
      expected: 'SIN SOLUCION',
    },
    {
      id: 'r15-oculta',
      name: 'Prueba oculta · Resultado negativo y división (-3)',
      category: 'Oculta',
      visible: false,
      input: '4 5\n0 0\n>30v0\n>@0-0\n=0090\n^2/<0',
      expected: '-3',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) evaluar de izquierda a derecha sin precedencia; 2) guardar (f, c, df, dc) en el conjunto de visitados; 3) exigir operando -> = -> @ (permitiendo ceros o flechas entre = y @).';
  },

  reflectionConceptOptions: [
    'Matriz 2D de caracteres',
    'Conjunto set() con estados (f, c, df, dc)',
    'Máquina de estados para validar sintaxis',
    'Diccionario de direcciones para flechas',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte te costó más: la detección de ciclos o validar la secuencia?' },
    { id: 'bug', label: '¿Qué pasaba si guardabas solo (f, c) en lugar de (f, c, df, dc)?' },
    { id: 'alternative', label: '¿Cómo controlarías que un tablero de 10x10 tenga un ciclo muy largo?' },
    { id: 'efficiency', label: '¿Cuántos estados distintos (f, c, df, dc) existen como máximo en un tablero de 10x10?' },
  ],
};
