/* Reto 4: Primos (III Olimpíada Informàtica Comunitat Valenciana, 2024) */

export const reto04Primos = {
  id: 'reto-04-primos',
  order: 4,
  title: 'Primos',
  year: 2024,
  edition: 'III Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-1',
  difficulty: 2,
  prevConcepts: ['repaso-bucles-funciones'],
  newConcepts: ['entrada-salida-olimpiada', 'primalidad-criba'],

  statement: {
    introHtml: `
      <p>Recuerda que un número entero <code>n</code> es primo cuando sus únicos divisores son el <code>1</code> y el propio número.</p>
      <p>Tendrás que hacer un programa que decida si un número es primo o no y que calcule un número de primos consecutivos.</p>
    `,
    inputHtml: `
      <p>La entrada comienza con un número <code>t</code> que indica el número de casos a procesar. Cada una de las siguientes líneas contiene dos números <code>n</code> y <code>k</code>:</p>
      <ul>
        <li><code>1 &le; t &le; 1000</code></li>
        <li><code>1 &le; n &le; 10000</code></li>
        <li><code>0 &le; k &le; 100</code></li>
      </ul>
      <p>Si el número <code>k</code> es <code>0</code>, el número <code>n</code> indica un número del que debemos calcular si es primo o no. Si <code>k</code> es mayor que <code>0</code>, indica cuántos primos debemos imprimir a partir del número inicial <code>n</code> (estrictamente mayores que <code>n</code>).</p>
    `,
    outputHtml: `
      <p>Se deberá escribir una línea con cada respuesta:</p>
      <ul>
        <li>Cuando <code>k = 0</code>: escribir <code>SI</code> (sin acento) o <code>NO</code> indicando si <code>n</code> es primo o no.</li>
        <li>Cuando <code>k &gt; 0</code>: escribir los <code>k</code> números primos mayores que <code>n</code> separados por un espacio.</li>
      </ul>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (30 puntos):</strong> <code>k = 0</code> (comprobar si un número es o no primo).</li>
        <li><strong>Test 2 (70 puntos):</strong> <code>k &gt; 0</code> (escribir los <code>k</code> números primos mayores que <code>n</code>).</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo oficial del enunciado',
        input: '4\n17 0\n12 0\n12 4\n17 3',
        output: 'SI\nNO\n13 17 19 23\n19 23 29',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En el ejemplo "17 3", ¿por qué la salida empieza en 19 y NO incluye el 17?',
      options: [
        'Porque 17 no es primo.',
        'Porque el enunciado pide los k primos MAYORES que n (estrictamente mayores).',
        'Porque siempre se suma 2 a n.',
      ],
      correctIndex: 1,
      explanation: '¡Bien visto! Aunque 17 sea primo, debemos empezar buscando desde n + 1 = 18.',
    },
    {
      question: 'Si un caso de entrada es "1 0", ¿qué debe responder el programa?',
      options: ['SI', 'NO', '1'],
      correctIndex: 1,
      explanation: 'Correcto: el 1 solo tiene un divisor (él mismo), no dos divisores distintos, por lo que NO es primo.',
    },
    {
      question: 'Para k = 0, si el número sí es primo, ¿cómo debe escribirse exactamente?',
      options: ['SÍ (con tilde)', 'SI (en mayúsculas y sin tilde)', 'Si'],
      correctIndex: 1,
      explanation: 'Exacto: SI en mayúsculas y sin tilde.',
    },
  ],

  designPrompts: [
    {
      id: 'd-primo',
      label: '¿Cómo compruebas de forma rápida si un entero x es primo?',
      hint: 'Descarta x < 2 y pares > 2, y comprueba divisores impares d mientras d * d <= x.',
    },
    {
      id: 'd-k0',
      label: '¿Qué hace tu programa cuando k == 0?',
      hint: 'Llama a es_primo(n) e imprime "SI" o "NO".',
    },
    {
      id: 'd-kpos',
      label: '¿Cómo encuentras los k primos mayores que n cuando k > 0?',
      hint: 'Empieza en candidato = n + 1 y avanza de 1 en 1 con un while hasta juntar k primos en una lista.',
    },
  ],

  pseudocodePlaceholder: `1. Definir es_primo(x)
2. Leer t
3. Para cada caso (n, k):
   - Si k == 0: imprimir SI o NO
   - Si k > 0: buscar k primos desde n + 1 e imprimirlos separados por un espacio`,

  starterCode: `def es_primo(x):
    if x < 2:
        return False
    # Comprueba divisores hasta la raíz cuadrada de x
    return True

t = int(input())
for i in range(t):
    partes = input().split()
    n = int(partes[0])
    k = int(partes[1])
    # Resuelve según k == 0 o k > 0
`,

  defaultStdin: '4\n17 0\n12 0\n12 4\n17 3',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Encapsula la comprobación en <code>es_primo(x)</code>. Asegúrate de que devuelve <code>False</code> para <code>x = 1</code> y <code>True</code> para <code>x = 2</code>.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Dentro del bucle de <code>t</code> casos, lee <code>n</code> y <code>k</code> con <code>input().split()</code>. Si <code>k == 0</code>, imprime <code>"SI"</code> o <code>"NO"</code>. Si <code>k &gt; 0</code>, usa un bucle <code>while len(encontrados) &lt; k:</code> empezando con <code>candidato = n + 1</code>.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Para imprimir la lista de <code>k</code> primos en una sola línea sin espacio sobrante al final, guarda cada primo convertido a texto con <code>str(candidato)</code> en una lista y al final haz <code>print(" ".join(encontrados))</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Como puede haber hasta <code>1000</code> casos, optimiza <code>es_primo(x)</code> parando cuando <code>d * d &gt; x</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa esta estructura:
        <pre><code>if k == 0:
    if es_primo(n):
        print("SI")
    else:
        print("NO")
else:
    encontrados = []
    candidato = n + ___
    while len(encontrados) < ___:
        if es_primo(candidato):
            encontrados.append(str(candidato))
        candidato = candidato + 1
    print(" ".join(encontrados))</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Función es_primo(x) optimizada hasta raíz cuadrada (d * d <= x)',
      'Búsqueda con while hasta reunir k elementos',
      'Conversión con str() y unión con " ".join()',
    ],
    code: `def es_primo(x):
    if x < 2:
        return False
    if x == 2:
        return True
    if x % 2 == 0:
        return False
    d = 3
    while d * d <= x:
        if x % d == 0:
            return False
        d = d + 2
    return True


t = int(input())

for i in range(t):
    partes = input().split()
    n = int(partes[0])
    k = int(partes[1])

    if k == 0:
        if es_primo(n):
            print("SI")
        else:
            print("NO")
    else:
        encontrados = []
        candidato = n + 1
        while len(encontrados) < k:
            if es_primo(candidato):
                encontrados.append(str(candidato))
            candidato = candidato + 1
        print(" ".join(encontrados))`,
    explanationHtml: `
      <ul>
        <li><strong>Primalidad hasta &radic;x:</strong> descartar pares y probar solo divisores impares hasta <code>d * d &le; x</code> hace que cada comprobación cueste muy pocas iteraciones.</li>
        <li><strong>Estrictamente mayores que <code>n</code>:</strong> arrancamos en <code>candidato = n + 1</code> para no incluir nunca al propio <code>n</code>.</li>
        <li><strong>Salida limpia:</strong> al guardar cadenas y usar <code>" ".join(encontrados)</code> evitamos dejar un espacio suelto al final de la línea.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r4-ej',
      name: 'Ejemplo oficial del enunciado',
      category: 'Enunciado',
      visible: true,
      input: '4\n17 0\n12 0\n12 4\n17 3',
      expected: 'SI\nNO\n13 17 19 23\n19 23 29',
    },
    {
      id: 'r4-limites-pequenos',
      name: 'Casos límite · n = 1 y n = 2',
      category: 'Casos límite',
      visible: true,
      input: '4\n1 0\n2 0\n1 3\n2 4',
      expected: 'NO\nSI\n2 3 5\n3 5 7 11',
    },
    {
      id: 'r4-grandes',
      name: 'Primos mayores cercanos a 10000',
      category: 'Adicional',
      visible: true,
      input: '3\n9973 0\n9999 0\n9973 3',
      expected: 'SI\nNO\n10007 10009 10037',
    },
    {
      id: 'r4-oculta',
      name: 'Prueba oculta · Varios casos combinados',
      category: 'Oculta',
      visible: false,
      input: '5\n4 0\n97 0\n100 5\n1 1\n199 2',
      expected: 'NO\nSI\n101 103 107 109 113\n2\n211 223',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    const actual = testResult.actual || '';
    if (actual.includes('SÍ')) {
      return 'Escribe SI sin tilde.';
    }
    if (testResult.id === 'r4-limites-pequenos' && actual.startsWith('SI')) {
      return 'Recuerda que el número 1 NO es primo.';
    }
    return 'Comprueba si incluyes n cuando k > 0 (deben ser estrictamente mayores que n) y si queda algún espacio extra al final de la línea.';
  },

  reflectionConceptOptions: [
    'Función es_primo(x) hasta raíz cuadrada',
    'Bucle while para reunir k resultados',
    'Separación con .split() y unión con .join()',
    'Casos límite (1 y 2)',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte del reto te resultó más difícil?' },
    { id: 'bug', label: '¿Tuviste algún fallo con n=1, "SI" sin tilde o espacios al final?' },
    { id: 'alternative', label: '¿Cómo lo resolverías usando una Criba de Eratóstenes precalculada?' },
    { id: 'efficiency', label: '¿Por qué probar divisores hasta d * d <= x es mucho más rápido que hasta x - 1?' },
  ],
};
