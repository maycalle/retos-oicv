/* Reto 11: ¡Están vivos! (II Olimpíada Informàtica Comunitat Valenciana, 2023) */

export const reto11EstanVivos = {
  id: 'reto-11-estan-vivos',
  order: 11,
  title: '¡Están vivos!',
  year: 2023,
  edition: 'II Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-3',
  difficulty: 3,
  prevConcepts: ['repaso-listas-basico', 'repaso-bucles-funciones'],
  newConcepts: ['simulacion-doble-estado'],

  statement: {
    introHtml: `
      <p>En un vector de enteros relleno de ceros (alimento) crece una fauna que pasa por tres fases: <strong>niño (<code>1</code>)</strong>, <strong>adulto (<code>2</code>)</strong> y <strong>adulto con hijos (<code>3</code>)</strong>.</p>
      <p>En cada iteración, recorriendo el vector <strong>de izquierda a derecha</strong> y respetando el orden de los índices (fuera de los límites no hay ni alimento ni individuos), se aplican estas 4 reglas sobre el estado actual:</p>
      <ol>
        <li>Si un niño (<code>1</code>) tiene alimento (<code>0</code>) justo a su izquierda o a su derecha, pasa a adulto (<code>2</code>). En caso contrario, muere (<code>0</code>).</li>
        <li>Si dos adultos adyacentes (<code>2 2</code>) tienen alimento (<code>0</code>) en su casilla izquierda, en dicha casilla nace un niño (<code>1</code>) y ambos pasan a adultos con hijos (<code>3 3</code>).</li>
        <li>Si dos adultos adyacentes (<code>2 2</code>) no tienen alimento a su izquierda pero sí en su casilla derecha, en dicha casilla nace un niño (<code>1</code>) y ambos pasan a adultos con hijos (<code>3 3</code>).</li>
        <li>Si un adulto con hijos (<code>3</code>) tiene comida (<code>0</code>) a una distancia de <strong>1 o 2 casillas</strong> (izquierda o derecha), pasa a adulto (<code>2</code>); si no, muere (<code>0</code>).</li>
      </ol>
    `,
    inputHtml: `
      <p>2 líneas:</p>
      <ul>
        <li>Primera línea: tamaño del vector <code>N</code> (<code>1 &le; N &le; 100</code>) y número de iteraciones <code>It</code> (<code>1 &le; It &le; 100</code>).</li>
        <li>Segunda línea: <code>N</code> números enteros representando el estado inicial del vector.</li>
      </ul>
    `,
    outputHtml: `
      <p><code>It + 1</code> líneas de <code>N</code> números separados por un espacio representando el estado en cada iteración, <strong>incluyendo el estado inicial</strong>.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (10 puntos):</strong> <code>N &ge; 4</code>, <code>It = 1</code>, solo regla 1, con al menos 2 ceros en cada extremo.</li>
        <li><strong>Test 2 (30 puntos):</strong> <code>N &ge; 4</code>, siempre al menos 2 ceros al principio y al final.</li>
        <li><strong>Test 3 (60 puntos):</strong> Sin restricciones (cuidado con los bordes del vector).</li>
      </ul>
    `,
    examples: [
      { title: 'Ejemplo 1 (6 1)', input: '6 1\n0 0 1 2 0 0', output: '0 0 1 2 0 0\n0 0 2 2 0 0' },
      {
        title: 'Ejemplo 2 (10 6)',
        input: '10 6\n0 0 0 0 0 2 2 0 0 0',
        output:
          '0 0 0 0 0 2 2 0 0 0\n0 0 0 0 1 3 3 0 0 0\n0 0 0 0 2 2 2 0 0 0\n0 0 0 1 3 3 2 0 0 0\n0 0 0 2 2 2 2 0 0 0\n0 0 1 3 3 3 3 1 0 0\n0 0 2 2 0 0 2 2 0 0',
      },
      {
        title: 'Ejemplo 3 (12 5)',
        input: '12 5\n2 2 0 0 1 3 3 1 2 2 2 0',
        output:
          '2 2 0 0 1 3 3 1 2 2 2 0\n3 3 1 0 2 2 0 0 2 3 3 1\n0 2 2 1 3 3 0 0 2 2 0 0\n1 3 3 0 2 2 0 1 3 3 0 0\n0 2 2 1 3 3 0 2 2 2 0 0\n1 3 3 0 2 2 1 3 3 2 0 0',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En el Ejemplo 3, cuando aparecen tres adultos seguidos al final (2 2 2 0), ¿qué pareja se reproduce?',
      options: [
        'Los dos primeros (y el tercero también usa al segundo).',
        'Los dos primeros comprueban si tienen comida a su izquierda o derecha; como no tienen, avanzamos al índice siguiente y entonces el segundo y tercero sí tienen comida a la derecha y se reproducen.',
        'Los tres se convierten en 3.',
      ],
      correctIndex: 1,
      explanation: '¡Exacto! Solo cuando una pareja (i, i+1) SE reproduce avanzamos el índice +2 para no reutilizar el mismo adulto; si no se reproduce, avanzamos +1.',
    },
    {
      question: 'Para el estado 0 (inicial) y It iteraciones, ¿cuántas líneas totales debe imprimir el programa?',
      options: ['It líneas.', 'It + 1 líneas (empezando por el estado inicial).', 'It - 1 líneas.'],
      correctIndex: 1,
      explanation: 'Correcto: primero imprimimos el vector inicial y luego imprimimos una línea tras cada una de las It iteraciones.',
    },
    {
      question: 'Si en el estado inicial hay un 1 en la posición 0 (borde izquierdo) y un 2 en la posición 1, ¿el niño en 0 tiene comida a su izquierda?',
      options: [
        'Sí, porque fuera del vector todo son ceros.',
        'No: el enunciado dice que fuera de los límites no hay ni alimento ni individuos.',
        'Da IndexError.',
      ],
      correctIndex: 1,
      explanation: '¡Muy bien! Por eso debemos comprobar 0 <= j < N antes de consultar actual[j].',
    },
  ],

  designPrompts: [
    {
      id: 'd-estado',
      label: '¿Por qué necesitas dos listas (actual y siguiente) y empezar siguiente llena de ceros?',
      hint: 'Para leer siempre del estado actual sin contaminarlo; además, al iniciar siguiente = [0] * N, cuando dos adultos hacen nacer un 1 en i - 1 o i + 2, un 0 posterior no lo borra.',
    },
    {
      id: 'd-indices',
      label: '¿Cómo manejas el índice i dentro de la iteración cuando una pareja (2, 2) se reproduce?',
      hint: 'Usa un bucle while i < n: si (i, i + 1) se reproduce, escribe 3 y 3, escribe 1 en el hueco de comida y suma i = i + 2. En cualquier otro caso suma i = i + 1.',
    },
    {
      id: 'd-edges',
      label: '¿Cómo compruebas de forma segura si hay un 0 a distancia 1 o 2?',
      hint: 'Puedes hacer una función auxiliar hay_cero_en(actual, pos) que devuelva True solo si 0 <= pos < len(actual) y actual[pos] == 0.',
    },
  ],

  pseudocodePlaceholder: `1. Leer N, It y la lista actual
2. Imprimir actual (iteración 0)
3. Repetir It veces:
   - Crear siguiente = [0] * N
   - i = 0; mientras i < N:
     * Si actual[i] == 1: regla 1 -> guardar en siguiente[i], i += 1
     * Si actual[i] == 2: comprobar pareja con actual[i+1] == 2 y comida en i-1 o i+2...
     * Si actual[i] == 3: regla 4 (comida a distancia 1 o 2) -> guardar en siguiente[i], i += 1
     * Si actual[i] == 0: no tocar siguiente[i], i += 1
   - actual = siguiente
   - Imprimir actual`,

  starterCode: `primera = input().split()
n = int(primera[0])
it = int(primera[1])

actual = []
for x in input().split():
    actual.append(int(x))

def imprimir_vector(v):
    textos = []
    for num in v:
        textos.append(str(num))
    print(" ".join(textos))

# Imprime estado inicial y simula It iteraciones con doble estado
`,

  defaultStdin: '10 6\n0 0 0 0 0 2 2 0 0 0',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Escribe una función <code>es_comida(actual, pos)</code> que compruebe <code>0 &lt;= pos &lt; len(actual) and actual[pos] == 0</code>. Eso te evitará cualquier <code>IndexError</code> en los bordes.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Inicializa <code>siguiente = [0] * n</code> al principio de cada iteración. Así, si <code>actual[i] == 0</code>, simplemente haces <code>i = i + 1</code> sin sobreescribir <code>siguiente[i]</code> (por si un par <code>2 2</code> anterior hizo nacer un <code>1</code> justo ahí).',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Para un adulto (<code>actual[i] == 2</code>): comprueba primero si <code>i + 1 &lt; n and actual[i + 1] == 2</code>. Si lo hay y <code>es_comida(actual, i - 1)</code>: pon <code>siguiente[i - 1] = 1</code>, <code>siguiente[i] = 3</code>, <code>siguiente[i + 1] = 3</code> y salta <code>i += 2</code>. Si no, comprueba <code>es_comida(actual, i + 2)</code>. Si tampoco tiene comida, ese adulto sigue siendo <code>siguiente[i] = 2</code> y avanzas <code>i += 1</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Para un adulto con hijos (<code>actual[i] == 3</code>), pasa a <code>2</code> si cumple cualquiera de: <code>es_comida(actual, i - 2)</code>, <code>es_comida(actual, i - 1)</code>, <code>es_comida(actual, i + 1)</code> o <code>es_comida(actual, i + 2)</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Revisa el caso <code>actual[i] == 2</code> dentro del <code>while i &lt; n:</code>:
        <pre><code>elif actual[i] == 2:
    if i + 1 < n and actual[i + 1] == 2 and es_comida(actual, i - 1):
        siguiente[i - 1] = 1
        siguiente[i] = 3
        siguiente[i + 1] = 3
        i = i + 2
    elif i + 1 < n and actual[i + 1] == 2 and es_comida(actual, i + 2):
        siguiente[i + 2] = 1
        siguiente[i] = 3
        siguiente[i + 1] = 3
        i = i + 2
    else:
        siguiente[i] = 2
        i = i + 1</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Simulación con doble estado (actual y siguiente)',
      'Función auxiliar segura para evitar IndexError en bordes',
      'Bucle while con avance variable (i += 1 o i += 2)',
    ],
    code: `def es_comida(vector, pos):
    return 0 <= pos < len(vector) and vector[pos] == 0


def imprimir_vector(vector):
    partes = []
    for num in vector:
        partes.append(str(num))
    print(" ".join(partes))


cabecera = input().split()
n = int(cabecera[0])
it = int(cabecera[1])

actual = []
for texto in input().split():
    actual.append(int(texto))

imprimir_vector(actual)

for _ in range(it):
    siguiente = [0] * n
    i = 0
    while i < n:
        if actual[i] == 1:
            if es_comida(actual, i - 1) or es_comida(actual, i + 1):
                siguiente[i] = 2
            else:
                siguiente[i] = 0
            i = i + 1
        elif actual[i] == 2:
            if i + 1 < n and actual[i + 1] == 2 and es_comida(actual, i - 1):
                siguiente[i - 1] = 1
                siguiente[i] = 3
                siguiente[i + 1] = 3
                i = i + 2
            elif i + 1 < n and actual[i + 1] == 2 and es_comida(actual, i + 2):
                siguiente[i + 2] = 1
                siguiente[i] = 3
                siguiente[i + 1] = 3
                i = i + 2
            else:
                siguiente[i] = 2
                i = i + 1
        elif actual[i] == 3:
            tiene_comida = (
                es_comida(actual, i - 2)
                or es_comida(actual, i - 1)
                or es_comida(actual, i + 1)
                or es_comida(actual, i + 2)
            )
            if tiene_comida:
                siguiente[i] = 2
            else:
                siguiente[i] = 0
            i = i + 1
        else:
            i = i + 1

    actual = siguiente
    imprimir_vector(actual)`,
    explanationHtml: `
      <ul>
        <li><strong>Doble estado limpio:</strong> iniciar <code>siguiente = [0] * n</code> y no pisar los <code>0</code>s evita borrar un niño recién nacido en <code>i + 2</code> cuando después el bucle pasa por la posición <code>i + 2</code>.</li>
        <li><strong>Parejas exclusivas:</strong> el salto <code>i = i + 2</code> tras reproducirse asegura que el segundo adulto no vuelva a emparejarse con un tercero a su derecha.</li>
        <li><strong>Bordes seguros:</strong> <code>es_comida</code> devuelve <code>False</code> automáticamente para índices <code>&lt; 0</code> o <code>&ge; n</code>.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r11-ej1',
      name: 'Ejemplo 1 oficial · Test 1 (6 1)',
      category: 'Enunciado',
      visible: true,
      input: '6 1\n0 0 1 2 0 0',
      expected: '0 0 1 2 0 0\n0 0 2 2 0 0',
    },
    {
      id: 'r11-ej2',
      name: 'Ejemplo 2 oficial · 6 iteraciones (10 6)',
      category: 'Enunciado',
      visible: true,
      input: '10 6\n0 0 0 0 0 2 2 0 0 0',
      expected:
        '0 0 0 0 0 2 2 0 0 0\n0 0 0 0 1 3 3 0 0 0\n0 0 0 0 2 2 2 0 0 0\n0 0 0 1 3 3 2 0 0 0\n0 0 0 2 2 2 2 0 0 0\n0 0 1 3 3 3 3 1 0 0\n0 0 2 2 0 0 2 2 0 0',
    },
    {
      id: 'r11-ej3',
      name: 'Ejemplo 3 oficial · Test 3 sin bordes de ceros (12 5)',
      category: 'Enunciado',
      visible: true,
      input: '12 5\n2 2 0 0 1 3 3 1 2 2 2 0',
      expected:
        '2 2 0 0 1 3 3 1 2 2 2 0\n3 3 1 0 2 2 0 0 2 3 3 1\n0 2 2 1 3 3 0 0 2 2 0 0\n1 3 3 0 2 2 0 1 3 3 0 0\n0 2 2 1 3 3 0 2 2 2 0 0\n1 3 3 0 2 2 1 3 3 2 0 0',
    },
    {
      id: 'r11-bordes',
      name: 'Casos límite · Vector pequeño sin comida',
      category: 'Casos límite',
      visible: true,
      input: '3 2\n1 3 1',
      expected: '1 3 1\n0 0 0\n0 0 0',
    },
    {
      id: 'r11-oculta',
      name: 'Prueba oculta · Nacimiento en i+2 y muerte sin alimento',
      category: 'Oculta',
      visible: false,
      input: '6 2\n2 2 0 3 2 2',
      expected: '2 2 0 3 2 2\n3 3 1 2 2 2\n0 0 0 2 2 2',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Comprueba: 1) imprimir también el estado inicial (It + 1 líneas); 2) avanzar i + 2 tras reproducirse una pareja 2 2; 3) no pisar con 0 un niño nacido en i + 2; 4) fuera de límites no hay comida.';
  },

  reflectionConceptOptions: [
    'Doble estado con listas actual y siguiente',
    'Bucle while con avance i + 1 o i + 2',
    'Función auxiliar para controlar bordes',
    'Simulación por pasos desde estado inicial',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué regla fue la más delicada de implementar?' },
    { id: 'bug', label: '¿Qué pasaba si usabas un bucle for en vez de while al reproducirse dos adultos?' },
    { id: 'alternative', label: '¿Por qué no funciona modificar la lista directamente sin usar una lista siguiente?' },
    { id: 'efficiency', label: '¿Cómo cambia la complejidad si N = 100 e It = 100?' },
  ],
};
