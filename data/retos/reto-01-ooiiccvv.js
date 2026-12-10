/* Reto 1: OOIICCVV (II Olimpíada Informàtica Comunitat Valenciana, 2023) */

export const reto01Ooiiccvv = {
  id: 'reto-01-ooiiccvv',
  order: 1,
  title: 'OOIICCVV',
  year: 2023,
  edition: 'II Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-1',
  difficulty: 1,
  prevConcepts: ['repaso-cadenas-bucles'],
  newConcepts: ['entrada-salida-olimpiada'],

  /* Fase 2: Comprensión del problema */
  statement: {
    introHtml: `
      <p>Queremos hacer un programa que muestre nuestra alegría de que llega la OICV y permita imprimir esas siglas con distintos números de letras.</p>
      <p>Tendremos cuatro números enteros <code>no</code>, <code>ni</code>, <code>nc</code> y <code>nv</code> que indicarán el número de <code>"O"</code>s, el número de <code>"I"</code>s, el número de <code>"C"</code>s y el número de <code>"V"</code>s.</p>
      <p>Por ejemplo, si los números son:</p>
      <ul>
        <li><code>no = 2</code></li>
        <li><code>ni = 1</code></li>
        <li><code>nc = 3</code></li>
        <li><code>nv = 2</code></li>
      </ul>
      <p>deberemos escribir la palabra <code>OOICCCVV</code> que tiene 2 <code>"O"</code>s, 1 <code>"I"</code>, 3 <code>"C"</code>s y 2 <code>"V"</code>s.</p>
      <p>Leeremos esos cuatro números y tendremos que escribir la palabra resultante.</p>
    `,
    inputHtml: `
      <p>La entrada comienza con un número <code>t</code> que indica el número de casos a procesar. Cada una de las siguientes líneas contiene los enteros <code>no</code>, <code>ni</code>, <code>nc</code> y <code>nv</code> de aquel caso.</p>
      <ul>
        <li><code>0 &le; t &le; 1000</code></li>
        <li><code>0 &le; no, ni, nc, nv &le; 100</code></li>
      </ul>
    `,
    outputHtml: `
      <p>Para cada caso escribid una línea con la palabra codificada por los cuatro enteros.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (10 puntos):</strong> <code>no = ni = nc = nv = 1</code></li>
        <li><strong>Test 2 (20 puntos):</strong> <code>1 &le; no = ni = nc = nv &le; 10</code></li>
        <li><strong>Test 3 (50 puntos):</strong> <code>1 &le; no, ni, nc, nv &le; 100</code></li>
        <li><strong>Test 4 (20 puntos):</strong> <code>0 &le; no, ni, nc, nv &le; 100</code> (algunos o todos los enteros pueden ser 0)</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo oficial del enunciado',
        input: '4\n1 1 1 1\n2 2 2 2\n1 3 4 2\n0 2 0 1',
        output: 'OICV\nOOIICCVV\nOIIICCCCVV\nIIV',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: '¿Qué indica el primer número de la entrada (t)?',
      options: [
        'La cantidad de letras "O" del primer caso.',
        'Cuántas líneas (casos de prueba) vienen después para procesar.',
        'El número máximo de letras permitidas en toda la salida.',
      ],
      correctIndex: 1,
      explanation:
        'Correcto. En el ejemplo oficial, t = 4 indica que a continuación hay 4 líneas, cada una con cuatro enteros.',
    },
    {
      question: 'Según las restricciones (0 <= t <= 1000), ¿qué debería ocurrir si t vale 0?',
      options: [
        'El programa no tiene casos que procesar y no debe imprimir nada.',
        'Debe imprimir "OICV" una vez por defecto.',
        'Debe imprimir "0".',
      ],
      correctIndex: 0,
      explanation:
        'Exacto. Si t = 0 hay cero casos, así que un bucle for i in range(t) dará 0 vueltas y no imprimirá nada.',
    },
    {
      question: 'En el cuarto caso del ejemplo (0 2 0 1), ¿por qué la salida es "IIV" sin espacios?',
      options: [
        'Porque cuando una cantidad es 0, esa letra aparece 0 veces (texto vacío) y las demás van seguidas.',
        'Porque la letra "O" y la "C" se sustituyen por espacios que luego se borran.',
        'Porque solo se imprimen las letras impares.',
      ],
      correctIndex: 0,
      explanation:
        '¡Bien visto! "O" * 0 es "", así que al concatenar "" + "II" + "" + "V" obtenemos exactamente "IIV".',
    },
    {
      question: 'Si alguien hiciera print("O" * no, "I" * ni, "C" * nc, "V" * nv) usando comas, ¿qué fallaría?',
      options: [
        'Python daría SyntaxError.',
        'Python añadiría espacios entre cada grupo de letras, imprimiendo "O I C V" en lugar de "OICV".',
        'No fallaría, las comas y el signo + hacen exactamente lo mismo.',
      ],
      correctIndex: 1,
      explanation:
        'Correcto. print() con comas separa los argumentos con espacios; en este reto todas las letras deben ir pegadas.',
    },
  ],

  /* Fase 3: Diseño de la solución */
  designPrompts: [
    {
      id: 'd-input',
      label: '¿Cómo leo el número de casos t y cada línea de 4 números?',
      hint: 'Recuerda: t es un único entero; cada caso trae 4 números en la misma línea separados por espacios.',
    },
    {
      id: 'd-vars',
      label: '¿Qué variables necesito en cada iteración y de qué tipo son?',
      hint: 'Necesitas guardar las 4 cantidades (no, ni, nc, nv) convertidas a int.',
    },
    {
      id: 'd-ops',
      label: '¿Qué operación convierte una cantidad entera en esa letra repetida?',
      hint: 'Multiplicar una cadena de 1 carácter por un entero >= 0.',
    },
    {
      id: 'd-join',
      label: '¿Cómo uno las 4 partes en una sola palabra sin espacios antes de imprimir?',
      hint: 'El operador + une cadenas directamente sin añadir espacios.',
    },
  ],

  pseudocodePlaceholder: `Escribe aquí tu plan paso a paso antes de programar. Por ejemplo:
1. Leer ...
2. Repetir ... veces:
   a) Leer la línea y ...
   b) Convertir los cuatro valores a ...
   c) Formar la palabra uniendo ...
   d) Mostrar la palabra por pantalla`,

  /* Fase 4: Plantilla limpia (sin revelar la solución) */
  starterCode: `# Lee aquí el número de casos t (sin texto dentro de input())


# Repite t veces para procesar cada caso:
    # Lee los 4 enteros de la línea y construye la palabra resultante
`,

  defaultStdin: '4\n1 1 1 1\n2 2 2 2\n1 3 4 2\n0 2 0 1',

  /* Fase 5: Sistema progresivo de 5 pistas */
  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Cada línea después de la primera es un caso independiente: no necesitas guardar todos los casos en una lista gigante. Puedes leer un caso, calcular su palabra, imprimirla y pasar al siguiente.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Empieza leyendo <code>t = int(input())</code>. Luego usa un bucle <code>for i in range(t):</code>. Dentro del bucle, lee la línea del caso con <code>input().split()</code> para obtener una lista de 4 textos.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml: `
        Divide lo que ocurre dentro del bucle <code>for</code> en tres pasos sencillos:
        <ol>
          <li>Separar la línea en <code>partes = input().split()</code>.</li>
          <li>Convertir a entero las posiciones <code>0</code>, <code>1</code>, <code>2</code> y <code>3</code> de <code>partes</code>.</li>
          <li>Calcular el texto de cada letra (<code>"O"</code>, <code>"I"</code>, <code>"C"</code>, <code>"V"</code>) y mostrarlos juntos.</li>
        </ol>
      `,
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Recuerda que en Python <code>"C" * nc</code> repite la letra <code>"C"</code> tantas veces como valga <code>nc</code> (si vale <code>0</code> devuelve <code>""</code>). Para unir las 4 letras sin espacios usa el operador <code>+</code> dentro de <code>print(...)</code>, no comas.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa los huecos (<code>___</code>) de esta estructura respetando la indentación de 4 espacios:
        <pre><code>t = int(input())
for i in range(___):
    partes = input().split()
    no = int(partes[0])
    ni = int(partes[___])
    nc = int(partes[___])
    nv = int(partes[___])
    palabra = "O" * ___ + "I" * ___ + "C" * ___ + "V" * ___
    print(palabra)</code></pre>
      `,
    },
  ],

  /* Fase 5 (complemento): Posible solución comentada con nivel de clase */
  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Lectura de enteros con int(input()) y bucle for i in range(t)',
      'Separar varios datos en una línea con .split() y acceder por índice [0..3]',
      'Repetición de cadenas con * y concatenación sin espacios con +',
    ],
    code: `# Leemos el número de casos sin escribir mensajes dentro de input()
numero_casos = int(input())

# Procesamos cada caso uno por uno
for i in range(numero_casos):
    # Cortamos la línea por los espacios: obtenemos 4 textos
    partes = input().split()

    # Convertimos cada cantidad a número entero
    no = int(partes[0])
    ni = int(partes[1])
    nc = int(partes[2])
    nv = int(partes[3])

    # Construimos la palabra repitiendo cada letra y uniéndolas con +
    palabra = "O" * no + "I" * ni + "C" * nc + "V" * nv

    # Mostramos el resultado del caso en su propia línea
    print(palabra)`,
    explanationHtml: `
      <ul>
        <li><strong>Si <code>numero_casos</code> es 0:</strong> el bucle <code>for i in range(0):</code> no se ejecuta ni una vez y el programa termina sin imprimir nada, tal como pide el enunciado.</li>
        <li><strong>Separación con <code>.split()</code>:</strong> al cortar la línea por los espacios, <code>partes</code> es una lista de 4 cadenas, que convertimos una a una con <code>int()</code> usando sus índices <code>0</code>, <code>1</code>, <code>2</code> y <code>3</code>.</li>
        <li><strong>Repetición con <code>*</code> y unión con <code>+</code>:</strong> si alguna cantidad es <code>0</code>, multiplicar esa letra por <code>0</code> produce <code>""</code> (texto vacío). Al unir con <code>+</code> no se añaden espacios, y en el caso <code>0 0 0 0</code> se imprime una línea vacía con <code>print("")</code>.</li>
      </ul>
    `,
  },

  /* Fase 6: Pruebas automáticas */
  tests: [
    {
      id: 't1-ejemplo',
      name: 'Ejemplo oficial del enunciado',
      category: 'Enunciado',
      visible: true,
      input: '4\n1 1 1 1\n2 2 2 2\n1 3 4 2\n0 2 0 1',
      expected: 'OICV\nOOIICCVV\nOIIICCCCVV\nIIV',
    },
    {
      id: 't2-test1',
      name: 'Test 1 · Todas las letras iguales a 1',
      category: 'Básico',
      visible: true,
      input: '2\n1 1 1 1\n1 1 1 1',
      expected: 'OICV\nOICV',
    },
    {
      id: 't3-test2',
      name: 'Test 2 · Cantidades iguales hasta 10',
      category: 'Básico',
      visible: true,
      input: '2\n3 3 3 3\n10 10 10 10',
      expected: 'OOOIIICCCVVV\nOOOOOOOOOOIIIIIIIIIICCCCCCCCCCVVVVVVVVVV',
    },
    {
      id: 't4-variado',
      name: 'Cantidades distintas entre 1 y 100',
      category: 'Adicional',
      visible: true,
      input: '3\n5 1 2 4\n3 1 5 2\n7 2 1 4',
      expected: 'OOOOOICCVVVV\nOOOICCCCCVV\nOOOOOOOIICVVVV',
    },
    {
      id: 't5-ceros-parciales',
      name: 'Test 4 · Algunos valores son 0',
      category: 'Casos límite',
      visible: true,
      input: '4\n3 0 0 0\n0 0 4 0\n0 0 0 5\n2 0 3 0',
      expected: 'OOO\nCCCC\nVVVVV\nOOCCC',
    },
    {
      id: 't6-todos-ceros',
      name: 'Caso límite · Todos los enteros son 0 (0 0 0 0)',
      category: 'Casos límite',
      visible: true,
      input: '1\n0 0 0 0',
      expected: '\n',
    },
    {
      id: 't7-t-cero',
      name: 'Caso límite · Sin casos (t = 0)',
      category: 'Casos límite',
      visible: true,
      input: '0',
      expected: '',
    },
    {
      id: 't8-maximo',
      name: 'Prueba oculta · Máximos (hasta 100 por letra)',
      category: 'Oculta',
      visible: false,
      input: `2\n100 100 100 100\n0 10 0 10`,
      expected: `${'O'.repeat(100)}${'I'.repeat(100)}${'C'.repeat(100)}${'V'.repeat(100)}\n${'I'.repeat(10)}${'V'.repeat(10)}`,
    },
  ],

  diagnoseFailure(testResult, code) {
    if (!testResult.ok) {
      return testResult.friendlyError;
    }
    const actual = testResult.actual || '';
    if (/input\s*\(\s*['"]/.test(code)) {
      return 'Parece que pusiste texto dentro de input("..."). En Olimpiada Informática input() debe ir vacío, porque si no ese texto aparece en la salida.';
    }
    if (actual.includes(' ')) {
      return 'Tu salida contiene espacios en blanco. Si usaste comas en print("O"*no, "I"*ni, ...), cámbialas por el operador + para pegar las letras sin espacios.';
    }
    if (/[oicv]/.test(actual)) {
      return 'Detectamos letras minúsculas en tu salida. Asegúrate de usar las mayúsculas "O", "I", "C" y "V".';
    }
    if (testResult.id === 't7-t-cero' && actual !== '') {
      return 'Cuando t vale 0 no debería imprimirse ninguna línea. Revisa que no tengas ningún print() fuera del bucle.';
    }
    if (testResult.id === 't6-todos-ceros' && actual === '') {
      return 'Cuando hay 1 caso con valores 0 0 0 0 debe imprimirse una línea vacía (un salto de línea). Si tienes un if que evita hacer print("") cuando la palabra está vacía, quítalo.';
    }
    return 'Compara la salida de tu programa con la esperada: revisa el orden O, I, C, V y los índices partes[0]..partes[3].';
  },

  /* Fase 7: Reflexión final */
  reflectionConceptOptions: [
    'Lectura de t casos con for y range()',
    'Separar datos de una línea con .split()',
    'Conversión de texto a entero con int()',
    'Repetición de cadenas con *',
    'Concatenación sin espacios con +',
    'Manejo de casos límite (0)',
  ],

  reflectionQuestions: [
    {
      id: 'hardest',
      label: '¿Qué parte del reto te ha resultado más difícil?',
    },
    {
      id: 'bug',
      label: '¿Qué error tuviste que corregir durante las pruebas (o qué detalle tuviste que cuidar)?',
    },
    {
      id: 'alternative',
      label: '¿Se te ocurre otra forma válida de resolverlo?',
    },
    {
      id: 'efficiency',
      label: '¿Podrías mejorar la claridad o la eficiencia de tu solución?',
    },
  ],
};
