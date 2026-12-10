/* Reto 3: Incidencia acumulada de virus (OICV 2026) */

export const reto03IncidenciaVirus = {
  id: 'reto-03-incidencia-virus',
  order: 3,
  title: 'Incidencia acumulada de virus',
  year: 2026,
  edition: 'V Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-1',
  difficulty: 2,
  prevConcepts: ['repaso-listas-basico'],
  newConcepts: ['precision-numerica'],

  statement: {
    introHtml: `
      <p>El sistema público de salud requiere indicadores sobre la incidencia acumulada de un virus. Para ello registra los nuevos casos diarios y necesita calcular promedios controlados por el primer valor de entrada, denominado <code>n</code>:</p>
      <ul>
        <li>Si <code>n &le; 0</code>, se indicará el siguiente mensaje de salida: <code>VALOR INICIAL NO VALIDO</code>.</li>
        <li>Si <code>n = 1</code>, se calculará la <strong>media acumulada desde el inicio</strong>.</li>
        <li>Si <code>n &ge; 2</code>, se calculará la <strong>media móvil considerando los últimos <code>n</code> días</strong> (para los primeros <code>n - 1</code> días, como aún no hay <code>n</code> días previos, se calcula la media desde el inicio).</li>
      </ul>
    `,
    inputHtml: `
      <p>La primera línea contiene <code>n</code> (modo de cálculo). La segunda línea contiene el número de días registrados (un entero <code>&ge; 1</code>). A continuación, línea a línea, se incluyen los nuevos casos diarios (un entero <code>&ge; 0</code> por línea).</p>
    `,
    outputHtml: `
      <p>Si <code>n &le; 0</code>, imprime una única línea: <code>VALOR INICIAL NO VALIDO</code> (sin tilde).</p>
      <p>En caso contrario, imprime para cada día registrado un número real <strong>truncado a dos decimales</strong> en su propia línea.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Apartado 1 (35 puntos):</strong> Modo <code>n = 1</code> (media acumulada) y detección de <code>n &le; 0</code>.</li>
        <li><strong>Apartado 2 (65 puntos):</strong> Modo <code>n &ge; 2</code> (media móvil flotante de los últimos <code>n</code> días).</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo 1 (Apartado 1 · n = 1)',
        input: '1\n4\n1\n3\n4\n7',
        output: '1.00\n2.00\n2.66\n3.75',
      },
      {
        title: 'Ejemplo 2 (Valor inicial no válido · n = 0)',
        input: '0\n3\n2\n2\n2',
        output: 'VALOR INICIAL NO VALIDO',
      },
      {
        title: 'Ejemplo 3 (Apartado 2 · Media móvil n = 5)',
        input: '5\n10\n1\n3\n4\n7\n9\n12\n15\n16\n14\n10',
        output: '1.00\n2.00\n2.66\n3.75\n4.80\n7.00\n9.40\n11.80\n13.20\n13.40',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En el Ejemplo 1 (día 3, casos acumulados 1 + 3 + 4 = 8 entre 3 días = 2.666...), ¿por qué la salida es 2.66 y no 2.67?',
      options: [
        'Porque es una errata del ejemplo.',
        'Porque el enunciado pide un número truncado a dos decimales, no redondeado.',
        'Porque siempre se resta 0.01.',
      ],
      correctIndex: 1,
      explanation: '¡Exacto! Truncar corta los decimales a partir del tercero sin redondear.',
    },
    {
      question: 'Cuando n = 5 y vamos por el día 2 (solo hay 2 datos), ¿qué días entran en el promedio?',
      options: [
        'Se divide la suma entre 5 igualmente.',
        'Solo los 2 días disponibles desde el inicio.',
        'No se imprime nada hasta el día 5.',
      ],
      correctIndex: 1,
      explanation: 'Correcto: durante los primeros n - 1 días se calcula la media desde el primer día hasta el actual.',
    },
    {
      question: 'Si n <= 0, ¿debemos seguir imprimiendo medias después del mensaje de error?',
      options: [
        'No, solo se imprime VALOR INICIAL NO VALIDO.',
        'Sí, después de avisar se usa n = 1.',
        'Se imprime con tilde en VÁLIDO.',
      ],
      correctIndex: 0,
      explanation: 'Exacto: únicamente VALOR INICIAL NO VALIDO (en mayúsculas y sin tilde).',
    },
  ],

  designPrompts: [
    {
      id: 'd-valid',
      label: '¿Qué compruebas primero tras leer n?',
      hint: 'Si n <= 0, muestras VALOR INICIAL NO VALIDO y terminas.',
    },
    {
      id: 'd-window',
      label: '¿Cómo seleccionas los datos de los últimos n días (o todos si n == 1)?',
      hint: 'Si guardas los casos en una lista, para n >= 2 la ventana son los últimos n elementos (slicing [-n:]).',
    },
    {
      id: 'd-trunc',
      label: '¿Cómo truncas a 2 decimales sin usar :.2f directamente sobre un float?',
      hint: 'Calcula centesimas = (suma * 100) // cantidad y muestra f"{centesimas // 100}.{centesimas % 100:02d}".',
    },
  ],

  pseudocodePlaceholder: `1. Leer n y num_datos
2. Si n <= 0 -> imprimir "VALOR INICIAL NO VALIDO"
3. Si no:
   - Crear lista vacía casos
   - Repetir num_datos veces:
     * Añadir nuevo dato a casos
     * Elegir sublista (toda si n == 1, o últimos n días si n >= 2)
     * Calcular media truncada a 2 decimales e imprimir`,

  starterCode: `n = int(input())
num_datos = int(input())

# Comprueba si n <= 0; si es válido, ve leyendo los datos diarios y calculando la media truncada
`,

  defaultStdin: '5\n10\n1\n3\n4\n7\n9\n12\n15\n16\n14\n10',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Ten mucho cuidado con <code>f"{media:.2f}"</code> o <code>round()</code>: ambos <strong>redondean</strong> y convertirán <code>2.6666</code> en <code>2.67</code> en lugar de <code>2.66</code>.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Si <code>n &lt;= 0</code> imprime <code>VALOR INICIAL NO VALIDO</code>. En caso contrario, ve guardando cada nuevo dato en una lista <code>casos</code>. En cada día, toma la porción de lista que toca (toda la lista si <code>n == 1</code>, o los últimos <code>n</code> elementos si <code>n &gt;= 2</code>).',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Con <code>ventana = casos[-n:]</code> en Python: si <code>casos</code> tiene menos de <code>n</code> elementos, <code>casos[-n:]</code> devuelve automáticamente todos los elementos desde el inicio sin dar error. Luego suma la ventana con <code>sum(ventana)</code> y su tamaño con <code>len(ventana)</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Para truncar exactamente a 2 decimales usa enteros: <code>centesimas = (sum(ventana) * 100) // len(ventana)</code>. Después imprímelo con <code>print(f"{centesimas // 100}.{centesimas % 100:02d}")</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa los huecos (<code>___</code>):
        <pre><code>n = int(input())
num_datos = int(input())

if n <= 0:
    print("VALOR INICIAL NO VALIDO")
else:
    casos = []
    for i in range(num_datos):
        casos.append(int(input()))
        if n == 1:
            ventana = casos
        else:
            ventana = casos[-___:]
        centesimas = (sum(ventana) * 100) // len(___)
        print(f"{centesimas // 100}.{centesimas % 100:02d}")</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Listas dinámicas con .append(), slicing [-n:], sum() y len()',
      'Truncado exacto a 2 decimales con división entera // y módulo %',
      'Formato :02d en f-string para conservar ceros decimales (ej. 1.00)',
    ],
    code: `n = int(input())
num_datos = int(input())

if n <= 0:
    print("VALOR INICIAL NO VALIDO")
else:
    casos = []
    for i in range(num_datos):
        nuevo = int(input())
        casos.append(nuevo)

        # Si n == 1 usamos todos los días; si n >= 2 solo los últimos n días
        if n == 1:
            ventana = casos
        else:
            ventana = casos[-n:]

        # Truncamos a 2 decimales multiplicando por 100 antes de dividir entre enteros
        centesimas = (sum(ventana) * 100) // len(ventana)
        entera = centesimas // 100
        decimales = centesimas % 100
        print(f"{entera}.{decimales:02d}")`,
    explanationHtml: `
      <ul>
        <li><strong>Control inicial:</strong> si <code>n &le; 0</code> se muestra exactamente <code>VALOR INICIAL NO VALIDO</code> sin procesar salidas numéricas.</li>
        <li><strong>Ventana flotante con slicing:</strong> <code>casos[-n:]</code> devuelve los últimos <code>n</code> elementos cuando ya hay suficientes días y toda la lista durante los <code>n - 1</code> primeros días.</li>
        <li><strong>Truncado exacto:</strong> multiplicar <code>sum(ventana) * 100</code> antes de usar <code>//</code> evita tanto el redondeo como las imprecisiones de los decimales binarios (<code>float</code>).</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r3-ej1',
      name: 'Apartado 1 · Media acumulada (n = 1)',
      category: 'Enunciado',
      visible: true,
      input: '1\n4\n1\n3\n4\n7',
      expected: '1.00\n2.00\n2.66\n3.75',
    },
    {
      id: 'r3-ej2',
      name: 'Valor inicial 0 -> VALOR INICIAL NO VALIDO',
      category: 'Enunciado',
      visible: true,
      input: '0\n3\n2\n2\n2',
      expected: 'VALOR INICIAL NO VALIDO',
    },
    {
      id: 'r3-ej3',
      name: 'Apartado 2 · Media móvil (n = 5)',
      category: 'Enunciado',
      visible: true,
      input: '5\n10\n1\n3\n4\n7\n9\n12\n15\n16\n14\n10',
      expected: '1.00\n2.00\n2.66\n3.75\n4.80\n7.00\n9.40\n11.80\n13.20\n13.40',
    },
    {
      id: 'r3-neg',
      name: 'Caso límite · n negativo (-3)',
      category: 'Casos límite',
      visible: true,
      input: '-3\n2\n5\n8',
      expected: 'VALOR INICIAL NO VALIDO',
    },
    {
      id: 'r3-ceros-ventana-grande',
      name: 'Casos límite · Ceros y n mayor que total de días',
      category: 'Casos límite',
      visible: true,
      input: '6\n3\n0\n0\n2',
      expected: '0.00\n0.00\n0.66',
    },
    {
      id: 'r3-oculta',
      name: 'Prueba oculta · Media móvil n = 3 con decimales periódicos',
      category: 'Oculta',
      visible: false,
      input: '3\n5\n10\n0\n0\n1\n2',
      expected: '10.00\n5.00\n3.33\n0.33\n1.00',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    const actual = testResult.actual || '';
    if (actual.includes('2.67') || actual.includes('0.67')) {
      return 'Estás redondeando en lugar de truncar (2.666... debe dar 2.66, no 2.67). Usa aritmética entera (suma * 100) // cantidad.';
    }
    if (actual.includes('VÁLIDO')) {
      return 'El mensaje de error no lleva tilde: debe ser exactamente VALOR INICIAL NO VALIDO.';
    }
    return 'Revisa el tamaño de ventana en los primeros días y asegúrate de mostrar siempre 2 decimales (:02d).';
  },

  reflectionConceptOptions: [
    'Listas con .append() y slicing [-n:]',
    'Truncado exacto con // y %',
    'Formato :02d en f-strings',
    'Condicionales para validar la entrada',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué te costó más: la ventana móvil o el truncado a 2 decimales?' },
    { id: 'bug', label: '¿Llegaste a confundir truncado con redondeo (:.2f)?' },
    { id: 'alternative', label: '¿Podrías hacerlo manteniendo una variable suma_ventana sin sumar toda la sublista cada día?' },
    { id: 'efficiency', label: '¿Cómo afecta al rendimiento si n fuera 10.000 y num_datos 100.000?' },
  ],
};
