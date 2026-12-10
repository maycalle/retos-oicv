/* Reto 2: Números Perfectos y Ambiciosos (I Olimpíada Informàtica Comunitat Valenciana, 2022) */

export const reto02PerfectosAmbiciosos = {
  id: 'reto-02-perfectos-ambiciosos',
  order: 2,
  title: 'Números Perfectos y Ambiciosos',
  year: 2022,
  edition: 'I Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-1',
  difficulty: 2,
  prevConcepts: ['repaso-bucles-funciones'],
  newConcepts: ['entrada-salida-olimpiada'],

  statement: {
    introHtml: `
      <p>Se dice que un número entero positivo <code>n</code> es un <strong>número perfecto</strong> si la suma de sus divisores propios es igual al mismo número <code>n</code>. Los divisores propios de un número son los divisores positivos de ese número, excepto el propio número. Por ejemplo, el número <code>6</code> es perfecto porque sus divisores propios son <code>1, 2, 3</code> y <code>1 + 2 + 3 = 6</code>. De la misma forma <code>28</code> también es perfecto (<code>1 + 2 + 4 + 7 + 14 = 28</code>).</p>
      <p>Se definen también los <strong>números ambiciosos</strong> como aquellos números enteros positivos que <u>no son perfectos</u>, pero que "aspiran" a serlo al cumplir que su <strong>secuencia alícuota (SA)</strong> —formada empezando con el propio número, seguido de la suma de sus divisores propios, y de la suma de los divisores propios de esa suma, y así sucesivamente— acaba en un número perfecto. Por ejemplo, <code>95</code> es ambicioso: <code>95 &rarr; 25 &rarr; 6</code>.</p>
      <p>Si la SA alcanza el valor <code>1</code> (como <code>15 &rarr; 9 &rarr; 4 &rarr; 3 &rarr; 1</code>), se repite periódicamente o supera el límite, no es ambicioso. <strong>No será considerado ambicioso ningún número cuya secuencia alícuota tenga más de 10 términos.</strong></p>
      <p><em>Nota documental:</em> en el PDF original la página 3 de ejemplos adicionales quedó en blanco, por lo que los casos de muestra recogen los ejemplos descritos en el propio enunciado.</p>
    `,
    inputHtml: `
      <p>La entrada consta de una secuencia de números enteros positivos. El primer número indica el tamaño <code>t</code> (<code>t &gt; 0</code>). A continuación siguen <code>t</code> líneas, cada una con un entero positivo (<code>0 &lt; n &lt; 1000</code>).</p>
    `,
    outputHtml: `
      <p>Debes imprimir <code>t</code> líneas de salida, correspondientes a cada número en el mismo orden:</p>
      <ul>
        <li><code>P</code> si el número es <strong>perfecto</strong>.</li>
        <li><code>A</code> si el número es <strong>ambicioso</strong> (en como máximo 10 términos de su SA).</li>
        <li><code>N</code> si no es ni perfecto ni ambicioso.</li>
      </ul>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (30 puntos):</strong> No hay ningún número ambicioso (solo <code>P</code> o <code>N</code>).</li>
        <li><strong>Test 2 (70 puntos):</strong> Puede haber cualquier tipo (<code>P</code>, <code>A</code> o <code>N</code>).</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo construido con los casos del enunciado (6, 28, 95, 15)',
        input: '4\n6\n28\n95\n15',
        output: 'P\nP\nA\nN',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: '¿El propio número n cuenta como divisor propio suyo?',
      options: [
        'Sí, todos los divisores cuentan.',
        'No, los divisores propios son los positivos menores que n.',
        'Solo si n es par.',
      ],
      correctIndex: 1,
      explanation: 'Correcto. Para calcular divisores propios recorremos d desde 1 hasta n - 1 (o hasta n // 2).',
    },
    {
      question: 'Si el número de entrada es 6 (que es perfecto), ¿qué letra se debe imprimir?',
      options: ['A, porque su SA contiene a 6.', 'P, porque un número perfecto no se considera ambicioso.', 'N.'],
      correctIndex: 1,
      explanation: 'Exacto: el enunciado define los ambiciosos como números que NO son perfectos pero llegan a uno.',
    },
    {
      question: '¿Por qué es importante limitar la longitud de la secuencia alícuota a 10 términos?',
      options: [
        'Para evitar bucles infinitos en números cuya SA se repite (como 220 -> 284 -> 220) o crece sin parar.',
        'Porque Python solo permite listas de 10 elementos.',
        'Porque ningún número menor que 1000 tiene más de 10 divisores.',
      ],
      correctIndex: 0,
      explanation: '¡Bien! Hay números como 220 y 284 que forman ciclos infinitos, y el límite de 10 términos corta la búsqueda.',
    },
  ],

  designPrompts: [
    {
      id: 'd-func',
      label: '¿Qué función auxiliar conviene escribir primero?',
      hint: 'Una función suma_divisores_propios(n) que devuelva la suma de los divisores positivos menores que n.',
    },
    {
      id: 'd-perfect',
      label: '¿Cómo compruebas en primer lugar si n es perfecto?',
      hint: 'Si suma_divisores_propios(n) == n (para n > 0).',
    },
    {
      id: 'd-sa',
      label: '¿Cómo cuentas los términos de la secuencia alícuota (SA) hasta un máximo de 10?',
      hint: 'El propio n es el término 1. En cada paso calculas el siguiente término; si llegas a un perfecto antes de superar 10 términos, es "A".',
    },
  ],

  pseudocodePlaceholder: `1. Definir suma_divisores(n)
2. Leer t
3. Repetir t veces:
   - Leer n
   - Si suma_divisores(n) == n -> imprimir "P"
   - Si no, avanzar términos de la SA hasta 10 términos...`,

  starterCode: `def suma_divisores_propios(n):
    # Calcula y devuelve la suma de los divisores positivos menores que n
    return 0

t = int(input())
for i in range(t):
    n = int(input())
    # Clasifica n como "P", "A" o "N"
`,

  defaultStdin: '4\n6\n28\n95\n15',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Todo el problema gira alrededor de una única operación repetida: dada una cantidad <code>x</code>, calcular la suma de sus divisores propios. Conviene separarla en una función <code>suma_divisores_propios(x)</code>.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Para cada <code>n</code>, comprueba primero si es perfecto (<code>suma_divisores_propios(n) == n</code>). Si no lo es, simula la secuencia alícuota guardando cuántos términos llevas (empezando en <code>terminos = 1</code> con <code>actual = n</code>).',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'En cada paso de la secuencia calculas <code>siguiente = suma_divisores_propios(actual)</code> y sumas <code>1</code> a <code>terminos</code>. Si <code>siguiente &lt;= 1</code>, ya sabes que es <code>"N"</code>. Si <code>suma_divisores_propios(siguiente) == siguiente</code> (¡y <code>siguiente &gt; 0</code>!), has llegado a un perfecto.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'El propio número cuenta como el 1.º término. Por ejemplo, <code>95 &rarr; 25 &rarr; 6</code> tiene 3 términos. Un bucle <code>while terminos &lt; 10:</code> permite generar hasta el término 10 incluido sin pasarse.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa los huecos (<code>___</code>):
        <pre><code>def suma_divisores_propios(n):
    suma = 0
    for d in range(1, n):
        if n % d == 0:
            suma = suma + d
    return suma

# Dentro del bucle para cada n:
if suma_divisores_propios(n) == n:
    print("P")
else:
    actual = n
    terminos = 1
    tipo = "N"
    while terminos < 10 and actual > 1:
        siguiente = suma_divisores_propios(actual)
        terminos = terminos + 1
        if siguiente > 0 and suma_divisores_propios(siguiente) == ___:
            tipo = ___
            break
        actual = siguiente
    print(tipo)</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Función auxiliar con def y return para sumar divisores propios usando %',
      'Bucle while acotado a un máximo de 10 términos con break al encontrar resultado',
      'Lectura de t casos enteros con int(input()) y for',
    ],
    code: `def suma_divisores_propios(n):
    suma = 0
    for d in range(1, n):
        if n % d == 0:
            suma = suma + d
    return suma


t = int(input())

for i in range(t):
    n = int(input())

    # Primero comprobamos si n es perfecto
    if suma_divisores_propios(n) == n:
        print("P")
    else:
        # Si no es perfecto, recorremos su secuencia alícuota (máximo 10 términos)
        actual = n
        terminos = 1
        resultado = "N"

        while terminos < 10 and actual > 1:
            siguiente = suma_divisores_propios(actual)
            terminos = terminos + 1
            if siguiente <= 1:
                break
            if suma_divisores_propios(siguiente) == siguiente:
                resultado = "A"
                break
            actual = siguiente

        print(resultado)`,
    explanationHtml: `
      <ul>
        <li><strong>Función <code>suma_divisores_propios(n)</code>:</strong> prueba los enteros de <code>1</code> a <code>n - 1</code> y suma aquellos cuyo resto es <code>0</code>. Para <code>n = 1</code> devuelve <code>0</code>.</li>
        <li><strong>Separación de casos:</strong> si <code>n</code> es perfecto imprime <code>"P"</code>; si no, inicia la secuencia en <code>terminos = 1</code> y genera como máximo hasta el término 10.</li>
        <li><strong>Parada temprana:</strong> si llega a <code>1</code> (o <code>0</code>) se detiene como <code>"N"</code>; si el nuevo término es perfecto, cambia a <code>"A"</code> y sale del bucle.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r2-enunciado',
      name: 'Casos del enunciado (6, 28, 95, 15)',
      category: 'Enunciado',
      visible: true,
      input: '4\n6\n28\n95\n15',
      expected: 'P\nP\nA\nN',
    },
    {
      id: 'r2-test1',
      name: 'Test 1 · Solo perfectos y no ambiciosos',
      category: 'Básico',
      visible: true,
      input: '4\n1\n6\n496\n12',
      expected: 'N\nP\nP\nN',
    },
    {
      id: 'r2-ambiciosos',
      name: 'Test 2 · Varios números ambiciosos (25, 119, 143, 417)',
      category: 'Adicional',
      visible: true,
      input: '4\n25\n119\n143\n417',
      expected: 'A\nA\nA\nA',
    },
    {
      id: 'r2-ciclos-largos',
      name: 'Casos límite · Números amigos (220, 284) y secuencia larga (276)',
      category: 'Casos límite',
      visible: true,
      input: '3\n220\n284\n276',
      expected: 'N\nN\nN',
    },
    {
      id: 'r2-oculta',
      name: 'Prueba oculta · Mezcla variada hasta 999',
      category: 'Oculta',
      visible: false,
      input: '6\n28\n95\n2\n496\n913\n220',
      expected: 'P\nA\nN\nP\nA\nN',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa si contaste el propio número n como divisor propio, si marcaste un número perfecto como "A", o si contaste bien el límite de 10 términos.';
  },

  reflectionConceptOptions: [
    'Función auxiliar def con return',
    'Operador módulo (%) para divisores',
    'Bucle while con límite de pasos',
    'Condicionales if / else y break',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte del reto te ha resultado más difícil?' },
    { id: 'bug', label: '¿Tuviste algún fallo con el caso n=1, los números perfectos o el límite de 10 términos?' },
    { id: 'alternative', label: '¿Cómo podrías acelerar la función suma_divisores_propios para números más grandes?' },
    { id: 'efficiency', label: '¿Qué pasaría si quitaras el límite de 10 términos con el número 220?' },
  ],
};
