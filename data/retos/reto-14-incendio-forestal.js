/* Reto 14: Incendio Forestal (IV Olimpíada Informàtica Comunitat Valenciana, 2026) */

export const reto14IncendioForestal = {
  id: 'reto-14-incendio-forestal',
  order: 14,
  title: 'Incendio Forestal',
  year: 2026,
  edition: 'IV Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-3',
  difficulty: 3,
  prevConcepts: ['repaso-cadenas-bucles', 'repaso-listas-basico'],
  newConcepts: ['matrices-2d', 'bfs-oleadas'],

  statement: {
    introHtml: `
      <p>Estamos estudiando el alcance de unos incendios en un bosque representado por una cuadrícula <code>N &times; M</code>, donde cada celda puede ser:</p>
      <ul>
        <li><code>T</code>: árbol.</li>
        <li><code>F</code>: fuego (celda en llamas).</li>
        <li><code>E</code>: espacio vacío / cortafuegos (no puede incendiarse, no propaga).</li>
      </ul>
      <p>En cada paso o iteración, toda celda de árbol (<code>T</code>) conectada <strong>ortogonalmente</strong> (arriba, abajo, izquierda, derecha; nunca en diagonal) a una celda en llamas (<code>F</code>) empieza a arder.</p>
      <p>El modo de operación depende de <code>K</code>:</p>
      <ul>
        <li>Si <code>K = -1</code>: el fuego se propaga hasta que no puedan incendiarse más árboles.</li>
        <li>Si <code>K &gt; 0</code>: el fuego se propaga hasta <code>K</code> iteraciones o hasta que no haya más cambios, lo que ocurra primero.</li>
      </ul>
    `,
    inputHtml: `
      <ul>
        <li>Primera línea: <code>K N M</code> (<code>K = -1</code> o <code>1 &le; K &le; 100</code>; <code>1 &le; N, M &le; 100</code>).</li>
        <li>Siguientes <code>N</code> líneas: <code>M</code> caracteres (<code>T</code>, <code>F</code> o <code>E</code>) sin espacios entre ellos.</li>
      </ul>
    `,
    outputHtml: `
      <ul>
        <li>Primera línea: número total de <strong>árboles (<code>T</code>) alcanzados por el fuego</strong> (es decir, celdas que inicialmente eran <code>T</code> y al final son <code>F</code>; no contar los <code>F</code> iniciales).</li>
        <li>Siguientes <code>N</code> líneas: estado final de la cuadrícula.</li>
      </ul>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (20 puntos):</strong> Sin cortafuegos efectivos y <code>K = -1</code>.</li>
        <li><strong>Test 2 (30 puntos):</strong> Con cortafuegos bloqueantes y <code>K = -1</code>.</li>
        <li><strong>Test 3 (50 puntos):</strong> Con cortafuegos y propagación acotada a <code>K</code> iteraciones.</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo 1 (K = -1)',
        input: '-1 3 4\nTFTT\nTTTT\nTEET',
        output: '9\nFFFF\nFFFF\nFEEF',
      },
      {
        title: 'Ejemplo 2 (K = 3)',
        input: '3 5 5\nTFTTT\nTTTTT\nTEETT\nTETTT\nTTTTT',
        output: '9\nFFFFF\nFFFFT\nFEETT\nTETTT\nTTTTT',
      },
      {
        title: 'Ejemplo 3 (Cortafuegos completo, K = -1)',
        input: '-1 4 5\nFTTTT\nEEEEE\nTTTTT\nTTTTT',
        output: '4\nFFFFF\nEEEEE\nTTTTT\nTTTTT',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En el Ejemplo 1 (-1 3 4), al final hay 10 celdas con "F". ¿Por qué la salida empieza por 9 y no por 10?',
      options: [
        'Porque 1 celda ya era fuego (F) al principio; solo 9 eran árboles (T) que se quemaron.',
        'Porque se resta 1 siempre.',
        'Porque las esquinas no cuentan.',
      ],
      correctIndex: 0,
      explanation: '¡Exacto! El enunciado pide la cantidad de celdas que inicialmente eran T y acabaron siendo F.',
    },
    {
      question: 'Si un árbol en (1, 1) está en diagonal respecto a un fuego en (0, 0), pero separado por "E" en (0, 1) y (1, 0), ¿se quema?',
      options: [
        'Sí, en 2 pasos.',
        'No: el fuego solo se propaga ortogonalmente y nunca en diagonal ni atraviesa E.',
        'Solo si K = -1.',
      ],
      correctIndex: 1,
      explanation: 'Correcto: las 4 direcciones permitidas son únicamente arriba, abajo, izquierda y derecha.',
    },
    {
      question: 'Si en una iteración recorriéramos la matriz de arriba abajo cambiando T por F sobre la marcha, ¿qué error cometeríamos?',
      options: [
        'Ninguno.',
        'Un árbol que acaba de arder en este turno propagaría el fuego a su vecino de abajo en el MISMO turno.',
        'Se apagaría el fuego.',
      ],
      correctIndex: 1,
      explanation: '¡Bien! Por eso usamos una lista frontera con los fuegos del paso actual y solo los vecinos T nuevos pasan a nueva_frontera.',
    },
  ],

  designPrompts: [
    {
      id: 'd-frontera',
      label: '¿Cómo encuentras todos los focos iniciales F antes de empezar a propagar?',
      hint: 'Al leer la matriz de caracteres como listas mutables, guardas todas las coordenadas (f, c) con "F" en la lista frontera.',
    },
    {
      id: 'd-wave',
      label: '¿Qué haces en cada paso de propagación?',
      hint: 'Recorres (f, c) de frontera, miras sus 4 vecinos ortogonales; si alguno es "T", lo cambias a "F", sumas 1 a quemados y lo añades a nueva_frontera.',
    },
    {
      id: 'd-stop',
      label: '¿Cuándo se detiene el bucle?',
      hint: 'Cuando nueva_frontera esté vacía (no quedan árboles alcanzables) o cuando pasos alcance K (si K > 0).',
    },
  ],

  pseudocodePlaceholder: `1. Leer K, N, M y la matriz de listas de caracteres
2. Buscar todas las celdas "F" iniciales y meterlas en frontera; quemados = 0
3. pasos = 0
4. Mientras len(frontera) > 0 y (K == -1 o pasos < K):
   - nueva_frontera = []
   - Para cada (f, c) en frontera:
     * Para cada vecino ortogonal (nf, nc) dentro del mapa:
       si mapa[nf][nc] == "T":
         mapa[nf][nc] = "F"
         quemados += 1
         nueva_frontera.append((nf, nc))
   - frontera = nueva_frontera
   - pasos += 1
5. Imprimir quemados y las N filas del mapa`,

  starterCode: `primera = input().split()
k = int(primera[0])
n = int(primera[1])
m = int(primera[2])

bosque = []
frontera = []
for f in range(n):
    fila = list(input().strip())
    for c in range(m):
        if fila[c] == "F":
            frontera.append((f, c))
    bosque.append(fila)

# Propaga el fuego por oleadas según k y muestra árboles quemados + bosque final
`,

  defaultStdin: '3 5 5\nTFTTT\nTTTTT\nTEETT\nTETTT\nTTTTT',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Las cadenas en Python no se pueden modificar carácter a carácter (<code>fila[c] = "F"</code> falla). Convierte cada fila en lista con <code>list(input().strip())</code> para poder actualizar las celdas fácilmente.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Usa propagación por oleadas (BFS): empieza guardando en <code>frontera</code> las coordenadas <code>(f, c)</code> de todas las <code>"F"</code> iniciales. Solo esos focos pueden quemar árboles vecinos en la iteración siguiente.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'En cada iteración crea <code>nueva_frontera = []</code>. Por cada <code>(f, c)</code> de <code>frontera</code>, prueba las 4 direcciones <code>(-1, 0), (1, 0), (0, -1), (0, 1)</code>. Si <code>0 &lt;= nf &lt; n and 0 &lt;= nc &lt; m and bosque[nf][nc] == "T"</code>, cámbialo al instante a <code>"F"</code>, suma <code>1</code> a <code>quemados</code> y añádelo a <code>nueva_frontera</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Unifica los dos modos <code>K = -1</code> y <code>K &gt; 0</code> en la misma condición del bucle: <code>while len(frontera) &gt; 0 and (k == -1 or pasos &lt; k):</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa el bucle principal y la salida:
        <pre><code>quemados = 0
pasos = 0
direcciones = [(-1, 0), (1, 0), (0, -1), (0, 1)]

while len(frontera) > 0 and (k == -1 or pasos < k):
    nueva_frontera = []
    for f, c in frontera:
        for df, dc in direcciones:
            nf = f + df
            nc = c + dc
            if 0 <= nf < n and 0 <= nc < m and bosque[nf][nc] == "T":
                bosque[nf][nc] = ___
                quemados = quemados + ___
                nueva_frontera.append((nf, nc))
    frontera = nueva_frontera
    pasos = pasos + 1</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Matriz 2D mutable de caracteres con list(linea)',
      'Propagación por oleadas (BFS por capas) con frontera',
      'Condición unificada para K = -1 y K > 0',
    ],
    code: `primera = input().split()
k = int(primera[0])
n = int(primera[1])
m = int(primera[2])

bosque = []
frontera = []
for f in range(n):
    fila = list(input().strip())
    for c in range(m):
        if fila[c] == "F":
            frontera.append((f, c))
    bosque.append(fila)

quemados = 0
pasos = 0
direcciones = [(-1, 0), (1, 0), (0, -1), (0, 1)]

while len(frontera) > 0 and (k == -1 or pasos < k):
    nueva_frontera = []
    for f, c in frontera:
        for df, dc in direcciones:
            nf = f + df
            nc = c + dc
            if 0 <= nf < n and 0 <= nc < m and bosque[nf][nc] == "T":
                bosque[nf][nc] = "F"
                quemados = quemados + 1
                nueva_frontera.append((nf, nc))
    frontera = nueva_frontera
    pasos = pasos + 1

print(quemados)
for fila in bosque:
    print("".join(fila))`,
    explanationHtml: `
      <ul>
        <li><strong>Marcar inmediatamente al encolar:</strong> al poner <code>bosque[nf][nc] = "F"</code> en cuanto encontramos el árbol, evitamos que dos focos vecinos lo añadan dos veces a <code>nueva_frontera</code>.</li>
        <li><strong>Conteo exacto:</strong> <code>quemados</code> solo se incrementa cuando un <code>"T"</code> pasa a <code>"F"</code>, por lo que nunca cuenta las llamas iniciales.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r14-ej1',
      name: 'Ejemplo 1 oficial · K = -1',
      category: 'Enunciado',
      visible: true,
      input: '-1 3 4\nTFTT\nTTTT\nTEET',
      expected: '9\nFFFF\nFFFF\nFEEF',
    },
    {
      id: 'r14-ej2',
      name: 'Ejemplo 2 oficial · K = 3',
      category: 'Enunciado',
      visible: true,
      input: '3 5 5\nTFTTT\nTTTTT\nTEETT\nTETTT\nTTTTT',
      expected: '9\nFFFFF\nFFFFT\nFEETT\nTETTT\nTTTTT',
    },
    {
      id: 'r14-ej3',
      name: 'Ejemplo 3 oficial · Cortafuegos',
      category: 'Enunciado',
      visible: true,
      input: '-1 4 5\nFTTTT\nEEEEE\nTTTTT\nTTTTT',
      expected: '4\nFFFFF\nEEEEE\nTTTTT\nTTTTT',
    },
    {
      id: 'r14-ej4',
      name: 'Ejemplo 4 oficial · 10x10 con varios focos y K = 6',
      category: 'Enunciado',
      visible: true,
      input:
        '6 10 10\nFETTEETTTE\nETTTETTETE\nETTETEETTE\nFETEEEETTT\nTTTETTETTT\nEETTEEEETE\nEETTETTETE\nTETTTETTTF\nTTEEEETETE\nTTEETTEETF',
      expected:
        '29\nFETTEETTTE\nETFTETTETE\nEFFETEETFE\nFEFEEEEFFF\nFFFETTEFFF\nEEFFEEEEFE\nEEFFEFFEFE\nTEFTTEFFFF\nTTEEEEFEFE\nTTEETTEEFF',
    },
    {
      id: 'r14-sin-fuego',
      name: 'Caso límite · Bosque sin fuego inicial',
      category: 'Casos límite',
      visible: true,
      input: '-1 2 3\nTTT\nTET',
      expected: '0\nTTT\nTET',
    },
    {
      id: 'r14-oculta',
      name: 'Prueba oculta · K = 1 con varios focos cercanos',
      category: 'Oculta',
      visible: false,
      input: '1 3 3\nFTF\nTTT\nEEE',
      expected: '3\nFFF\nFTF\nEEE',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) contar solo los árboles T que arden (no las F iniciales); 2) propagar por oleadas sin que un recién quemado propague en la misma iteración; 3) no propagar en diagonal.';
  },

  reflectionConceptOptions: [
    'Matriz 2D mutable con list()',
    'Propagación por oleadas (BFS)',
    '4 vecinos ortogonales dentro de límites',
    'Unión de filas con "".join()',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte del algoritmo te resultó más difícil?' },
    { id: 'bug', label: '¿Llegaste a contar los focos F iniciales o a propagar varias casillas en un mismo paso?' },
    { id: 'alternative', label: '¿Qué pasaría en un mapa 100x100 si no usaras frontera sino que recorrieras toda la matriz en cada paso?' },
    { id: 'efficiency', label: '¿Por qué marcar el árbol como "F" en cuanto entra en nueva_frontera es clave?' },
  ],
};
