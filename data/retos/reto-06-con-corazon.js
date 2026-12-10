/* Reto 6: Con corazón (III Olimpíada Informàtica Comunitat Valenciana, 2024) */

export const reto06ConCorazon = {
  id: 'reto-06-con-corazon',
  order: 6,
  title: 'Con corazón',
  year: 2024,
  edition: 'III Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-2',
  difficulty: 2,
  prevConcepts: ['repaso-listas-basico'],
  newConcepts: ['precision-numerica', 'simulacion-doble-estado'],

  statement: {
    introHtml: `
      <p>La señal de un electrocardiograma tiene ruido y necesitamos suavizarla aplicando una <strong>media móvil</strong> de ventana impar <code>K</code>.</p>
      <p>La media móvil en una posición <code>i</code> es la media aritmética de los <code>K</code> datos centrados en <code>i</code>: el propio punto <code>i</code>, los <code>(K - 1) / 2</code> puntos anteriores y los <code>(K - 1) / 2</code> puntos siguientes, <strong>redondeada al entero más próximo</strong>.</p>
      <ul>
        <li><strong>Opción 0 (<code>Op = 0</code>):</strong> la media solo se calcula cuando caben todos los vecinos dentro del vector (<code>(K - 1)//2 &le; i &le; N - 1 - (K - 1)//2</code>). Los elementos de los extremos se quedan sin modificar.</li>
        <li><strong>Opción 1 (<code>Op = 1</code>):</strong> calculamos la media para todas las posiciones (<code>0 &le; i &le; N - 1</code>), considerando que el primer elemento y el último se extienden indefinidamente hacia fuera de los extremos.</li>
      </ul>
      <p>Por ejemplo, con <code>[0, 2, 1, 4]</code> y <code>K = 3</code>: con <code>Op = 0</code> da <code>[0, 1, 2, 4]</code>; con <code>Op = 1</code> da <code>[1, 1, 2, 3]</code>.</p>
    `,
    inputHtml: `
      <p>La entrada consta de 2 líneas:</p>
      <ul>
        <li>Primera línea: <code>Op</code> (<code>0</code> o <code>1</code>), <code>N</code> (<code>1 &le; N &le; 1000</code>) y <code>K</code> (<code>1 &le; K &le; 21</code>, siempre impar).</li>
        <li>Segunda línea: los <code>N</code> números enteros de la señal (entre <code>-1000</code> y <code>1000</code>).</li>
      </ul>
    `,
    outputHtml: `
      <p>Los <code>N</code> números enteros de la señal suavizada separados por un espacio.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (10 puntos):</strong> <code>Op = 0</code>, <code>K = 1</code> (señal idéntica a la original).</li>
        <li><strong>Test 2 (30 puntos):</strong> <code>Op = 0</code>, <code>K &ge; 1</code>.</li>
        <li><strong>Test 3 (60 puntos):</strong> Sin restricciones (<code>Op = 0</code> y <code>Op = 1</code>).</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo 1 (Op = 0, K = 1)',
        input: '0 27 1\n0 2 1 4 16 3 -1 0 1 2 1 -2 -5 3 8 15 30 60 55 40 28 12 -1 -10 -6 -4 1',
        output: '0 2 1 4 16 3 -1 0 1 2 1 -2 -5 3 8 15 30 60 55 40 28 12 -1 -10 -6 -4 1',
      },
      {
        title: 'Ejemplo 2 (Op = 0, K = 3)',
        input: '0 27 3\n0 2 1 4 16 3 -1 0 1 2 1 -2 -5 3 8 15 30 60 55 40 28 12 -1 -10 -6 -4 1',
        output: '0 1 2 7 8 6 1 0 1 1 0 -2 -1 2 9 18 35 48 52 41 27 13 0 -6 -7 -3 1',
      },
      {
        title: 'Ejemplo 3 (Op = 1, K = 3)',
        input: '1 27 3\n0 2 1 4 16 3 -1 0 1 2 1 -2 -5 3 8 15 30 60 55 40 28 12 -1 -10 -6 -4 1',
        output: '1 1 2 7 8 6 1 0 1 1 0 -2 -1 2 9 18 35 48 52 41 27 13 0 -6 -7 -3 -1',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'Si modificamos la lista original mientras calculamos las medias de izquierda a derecha, ¿qué ocurre?',
      options: [
        'Nada, da el mismo resultado.',
        'La media de la posición i + 1 usará el valor ya suavizado de i en lugar del original, dando un resultado erróneo.',
        'Python da IndexError.',
      ],
      correctIndex: 1,
      explanation: '¡Exacto! Por eso debemos guardar los resultados en una lista nueva sin alterar la original.',
    },
    {
      question: 'En Op = 1, si la señal es [0, 2, 1, 4] y K = 5 (radio 2), ¿qué valores hay a la izquierda del índice 0?',
      options: [
        'Dos ceros extra inventados (siempre 0).',
        'Se repite el primer elemento de la señal tantas veces como haga falta (en este caso, 0 y 0).',
        'Se ignoran y se divide entre 3.',
      ],
      correctIndex: 1,
      explanation: 'Correcto: si la señal empezara en 10, se extendería con 10, no con 0. Siempre se repite senal[0] por la izquierda y senal[N - 1] por la derecha.',
    },
    {
      question: '¿Qué pasa en Op = 0 si K > N?',
      options: [
        'Ninguna posición tiene suficientes vecinos a ambos lados, por lo que toda la señal queda intacta.',
        'Da error matemático.',
        'Se cambia K a 1.',
      ],
      correctIndex: 0,
      explanation: '¡Bien pensado! Con el rango adecuado de índices, ningún elemento cumple ambos límites y la copia permanece igual.',
    },
  ],

  designPrompts: [
    {
      id: 'd-radio',
      label: '¿Cuántos vecinos hay a cada lado de una posición i?',
      hint: 'radio = (K - 1) // 2.',
    },
    {
      id: 'd-doble',
      label: '¿Cómo evitas mezclar valores originales con valores ya suavizados?',
      hint: 'Creas una lista resultado = list(senal) donde solo escribes, leyendo siempre de senal.',
    },
    {
      id: 'd-clamp',
      label: 'En Op = 1, ¿cómo puedes obtener el valor en una posición j que puede ser < 0 o >= N?',
      hint: 'Si j < 0 usas el índice 0; si j >= N usas el índice N - 1.',
    },
  ],

  pseudocodePlaceholder: `1. Leer Op, N, K y la lista senal
2. Calcular radio = (K - 1) // 2
3. Crear resultado = list(senal)
4. Para cada posición i:
   - Si Op == 0 y está fuera de [radio, N - 1 - radio], no tocar
   - Si no, sumar los K vecinos desde i - radio hasta i + radio (acotando j entre 0 y N - 1)
   - Redondear suma / K y guardar en resultado[i]
5. Imprimir resultado separado por espacios`,

  starterCode: `primera = input().split()
op = int(primera[0])
n = int(primera[1])
k = int(primera[2])

senal = []
for x in input().split():
    senal.append(int(x))

# Calcula la media móvil según op y guarda en una lista nueva
`,

  defaultStdin: '1 27 3\n0 2 1 4 16 3 -1 0 1 2 1 -2 -5 3 8 15 30 60 55 40 28 12 -1 -10 -6 -4 1',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Guarda la señal en una lista <code>senal</code> y crea una copia independiente <code>suavizada = list(senal)</code> para ir guardando el resultado.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Calcula <code>radio = (k - 1) // 2</code>. Si <code>op == 0</code>, solo modificas las posiciones desde <code>i = radio</code> hasta <code>n - 1 - radio</code>. Si <code>op == 1</code>, recorres todas desde <code>0</code> hasta <code>n - 1</code>.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Para una posición <code>i</code>, suma los elementos en el rango <code>j</code> desde <code>i - radio</code> hasta <code>i + radio</code> (incluido). Si <code>j &lt; 0</code> suma <code>senal[0]</code>; si <code>j &gt;= n</code> suma <code>senal[n - 1]</code>; en otro caso suma <code>senal[j]</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'En Python <code>round(suma / k)</code> devuelve directamente un entero redondeado al más cercano (a diferencia de otros lenguajes, también con negativos).',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa los huecos (<code>___</code>):
        <pre><code>radio = (k - 1) // 2
suavizada = list(senal)

inicio = radio if op == 0 else 0
fin = n - radio if op == 0 else n

for i in range(inicio, fin):
    suma = 0
    for j in range(i - radio, i + radio + 1):
        if j < 0:
            suma = suma + senal[___]
        elif j >= n:
            suma = suma + senal[___]
        else:
            suma = suma + senal[j]
    suavizada[i] = round(suma / ___)</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Doble estado con copia independiente list(senal)',
      'Acotación (clamping) de índices fuera de rango a 0 y N - 1',
      'Redondeo al entero más próximo con round(suma / k)',
    ],
    code: `primera = input().split()
op = int(primera[0])
n = int(primera[1])
k = int(primera[2])

senal = []
for texto in input().split():
    senal.append(int(texto))

radio = (k - 1) // 2
suavizada = list(senal)

if op == 0:
    inicio = radio
    fin = n - radio
else:
    inicio = 0
    fin = n

for i in range(inicio, fin):
    suma = 0
    for j in range(i - radio, i + radio + 1):
        if j < 0:
            suma = suma + senal[0]
        elif j >= n:
            suma = suma + senal[n - 1]
        else:
            suma = suma + senal[j]
    suavizada[i] = round(suma / k)

salida = []
for valor in suavizada:
    salida.append(str(valor))
print(" ".join(salida))`,
    explanationHtml: `
      <ul>
        <li><strong>Doble estado:</strong> <code>suavizada = list(senal)</code> protege los bordes cuando <code>Op = 0</code> y evita contaminar los vecinos al leer de <code>senal</code>.</li>
        <li><strong>Extensión de extremos:</strong> para <code>Op = 1</code>, cualquier desplazamiento <code>j</code> que salga por la izquierda toma <code>senal[0]</code> y por la derecha toma <code>senal[n - 1]</code>.</li>
        <li><strong>Caso <code>Op = 0</code> y <code>K &gt; N</code>:</strong> como <code>inicio &gt;= fin</code>, el bucle <code>for i in range(inicio, fin)</code> da 0 vueltas y la señal queda igual.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r6-ej1',
      name: 'Ejemplo 1 · Op = 0, K = 1',
      category: 'Enunciado',
      visible: true,
      input: '0 27 1\n0 2 1 4 16 3 -1 0 1 2 1 -2 -5 3 8 15 30 60 55 40 28 12 -1 -10 -6 -4 1',
      expected: '0 2 1 4 16 3 -1 0 1 2 1 -2 -5 3 8 15 30 60 55 40 28 12 -1 -10 -6 -4 1',
    },
    {
      id: 'r6-ej2',
      name: 'Ejemplo 2 · Op = 0, K = 3',
      category: 'Enunciado',
      visible: true,
      input: '0 27 3\n0 2 1 4 16 3 -1 0 1 2 1 -2 -5 3 8 15 30 60 55 40 28 12 -1 -10 -6 -4 1',
      expected: '0 1 2 7 8 6 1 0 1 1 0 -2 -1 2 9 18 35 48 52 41 27 13 0 -6 -7 -3 1',
    },
    {
      id: 'r6-ej3',
      name: 'Ejemplo 3 · Op = 1, K = 3',
      category: 'Enunciado',
      visible: true,
      input: '1 27 3\n0 2 1 4 16 3 -1 0 1 2 1 -2 -5 3 8 15 30 60 55 40 28 12 -1 -10 -6 -4 1',
      expected: '1 1 2 7 8 6 1 0 1 1 0 -2 -1 2 9 18 35 48 52 41 27 13 0 -6 -7 -3 -1',
    },
    {
      id: 'r6-pequeno',
      name: 'Ejemplo del texto ([0, 2, 1, 4], Op=0 y Op=1)',
      category: 'Básico',
      visible: true,
      input: '1 4 3\n0 2 1 4',
      expected: '1 1 2 3',
    },
    {
      id: 'r6-k-mayor-n',
      name: 'Caso límite · Op = 1 con K > N y extremos no nulos',
      category: 'Casos límite',
      visible: true,
      input: '1 3 5\n5 10 20',
      expected: '9 12 15',
    },
    {
      id: 'r6-oculta',
      name: 'Prueba oculta · Op = 0 con K = 5 y negativos',
      category: 'Oculta',
      visible: false,
      input: '0 6 5\n-10 -5 0 5 10 20',
      expected: '-10 -5 0 6 10 20',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Comprueba que no modificas la lista original mientras promedias, que redondeas con round(suma / k) y que en Op = 1 extiendes senal[0] y senal[N - 1] (no ceros).';
  },

  reflectionConceptOptions: [
    'Doble estado con copia list(senal)',
    'Acotación de índices en los extremos',
    'Bucles anidados con ventana (K - 1) // 2',
    'Redondeo con round() y unión con .join()',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte te costó más: la extensión en Op = 1 o el manejo de los índices?' },
    { id: 'bug', label: '¿Llegaste a sobrescribir la lista original sin querer?' },
    { id: 'alternative', label: '¿Cómo acotarías los índices usando min() y max() en lugar de if/elif?' },
    { id: 'efficiency', label: '¿Qué ocurre si N = 1000 y K = 21? ¿Cuántas sumas hace tu programa?' },
  ],
};
