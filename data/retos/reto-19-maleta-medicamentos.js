/* Reto 19: La maleta de medicamentos (II Olimpíada Informàtica Comunitat Valenciana, 2023) */

export const reto19MaletaMedicamentos = {
  id: 'reto-19-maleta-medicamentos',
  order: 19,
  title: 'La maleta de medicamentos',
  year: 2023,
  edition: 'II Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-4',
  difficulty: 5,
  prevConcepts: ['repaso-listas-basico'],
  newConcepts: ['programacion-dinamica-1d'],

  statement: {
    introHtml: `
      <p>Tenemos hasta <code>5</code> tipos de medicamentos y queremos llenar una maleta de capacidad <code>C</code> (en cm&sup3;) maximizando el <strong>valor total</strong> de los medicamentos incluidos.</p>
      <p>Cada tipo de medicamento tiene un <code>volumen</code> por caja, un <code>valor</code> en euros y un <code>número mínimo de cajas</code> obligatorio. La suma de los volúmenes no puede superar la capacidad total de la maleta.</p>
      <p>Por ejemplo, con capacidad <code>10&thinsp;000</code> cm&sup3; y 3 medicamentos (<code>135 cm&sup3;, 8&euro;, mín 10</code>; <code>190 cm&sup3;, 11&euro;, mín 4</code>; <code>20 cm&sup3;, 1&euro;, mín 9</code>), la mejor combinación consigue un valor total de <code>589</code> &euro;.</p>
    `,
    inputHtml: `
      <ul>
        <li>Primera línea: número de medicamentos <code>n</code> (<code>1 &le; n &le; 5</code>) y capacidad de la maleta <code>C</code>.</li>
        <li>Siguientes <code>n</code> líneas: tres enteros por línea: <code>volumen valor minimo</code>.</li>
      </ul>
    `,
    outputHtml: `
      <p>Un único entero indicando el <strong>valor total máximo</strong> de la mejor combinación respetando los mínimos obligatorios.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (10 puntos):</strong> <code>n = 1</code> tipo de medicamento.</li>
        <li><strong>Test 2 (20 puntos):</strong> <code>n = 2</code> tipos de medicamentos.</li>
        <li><strong>Test 3 (70 puntos):</strong> hasta <code>n &le; 5</code> tipos de medicamentos.</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo oficial del enunciado',
        input: '3 10000\n135 8 10\n190 11 4\n20 1 9',
        output: '589',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: '¿Cómo simplificamos el requisito de "número mínimo de cajas" antes de optimizar el resto de la maleta?',
      options: [
        'Lo ignoramos y comprobamos al final.',
        'Metemos primero las cajas mínimas obligatorias: restamos su volumen a la capacidad de la maleta y sumamos su valor a valor_base.',
        'Dividimos el valor por el mínimo.',
      ],
      correctIndex: 1,
      explanation: '¡Exacto! Una vez metidas las cajas obligatorias, el problema se reduce a llenar la capacidad restante libremente.',
    },
    {
      question: '¿Por qué elegir siempre la caja con mayor ratio (valor / volumen) NO garantiza la mejor respuesta?',
      options: [
        'Porque las cajas tienen volúmenes enteros y elegir solo la de mejor ratio puede dejar hueco vacío sin aprovechar donde sí encajaría otra combinación.',
        'Porque Python redondea los ratios.',
        'Siempre funciona el método voraz.',
      ],
      correctIndex: 0,
      explanation: '¡Clave del problema! Por eso usamos Programación Dinámica 1D para probar todas las capacidades óptimas.',
    },
    {
      question: 'En el ejemplo oficial, tras meter las cajas mínimas (10*135 + 4*190 + 9*20 = 2290 cm³), ¿cuánto espacio queda libre?',
      options: ['10000 cm³', '7710 cm³ (y llevamos ya 133 € asegurados).', '2290 cm³'],
      correctIndex: 1,
      explanation: 'Correcto: 10000 - 2290 = 7710 cm³, y 10*8 + 4*11 + 9*1 = 133 €.',
    },
  ],

  designPrompts: [
    {
      id: 'd-base',
      label: '¿Cómo calculas capacidad_restante y valor_base al leer los medicamentos?',
      hint: 'Para cada medicamento restas volumen * minimo a capacidad y sumas valor * minimo a valor_base.',
    },
    {
      id: 'd-dp',
      label: '¿Qué guarda la lista mejor[v] de Programación Dinámica?',
      hint: 'El máximo valor extra que se puede conseguir ocupando como máximo v cm³ con cajas adicionales de cualquier tipo.',
    },
    {
      id: 'd-order',
      label: '¿En qué orden actualizas mejor[v] para permitir repetir cajas del mismo medicamento?',
      hint: 'Para cada medicamento (vol, val), recorres v de izquierda a derecha desde vol hasta capacidad_restante: mejor[v] = max(mejor[v], mejor[v - vol] + val).',
    },
  ],

  pseudocodePlaceholder: `1. Leer n y capacidad
2. valor_base = 0; guardar listas volumenes y valores; restar volumen * minimo a capacidad y sumar valor * minimo a valor_base
3. Crear tabla mejor = [0] * (capacidad + 1)
4. Para cada medicamento i de 0 a n - 1:
   - Para v desde volumenes[i] hasta capacidad:
     mejor[v] = max(mejor[v], mejor[v - volumenes[i]] + valores[i])
5. Imprimir valor_base + mejor[capacidad]`,

  starterCode: `primera = input().split()
n = int(primera[0])
capacidad = int(primera[1])

volumenes = []
valores = []
valor_base = 0

for _ in range(n):
    p = input().split()
    vol = int(p[0])
    val = int(p[1])
    minimo = int(p[2])
    # Descuenta los mínimos obligatorios y guarda vol y val

# Aplica Programación Dinámica 1D sobre la capacidad restante
`,

  defaultStdin: '3 10000\n135 8 10\n190 11 4\n20 1 9',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Las cajas mínimas obligatorias no son opcionales: siempre deben ir dentro de la maleta. Mételas primero restando <code>vol * minimo</code> a la capacidad y sumando <code>val * minimo</code> a <code>valor_base</code>.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Sobre la capacidad libre que queda, puedes añadir 0, 1, 2... cajas adicionales de cualquiera de los <code>n</code> medicamentos. Este es el problema clásico de la <strong>Mochila no acotada</strong> en 1D.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Crea una lista <code>mejor = [0] * (capacidad + 1)</code> donde <code>mejor[v]</code> representa el máximo valor adicional para una capacidad de <code>v</code> cm&sup3;. Al principio vale <code>0</code> para todo <code>v</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Para cada medicamento <code>(vol, val)</code>, recorre <code>for v in range(vol, capacidad + 1):</code>. Si añades una caja de este tipo al mejor resultado de <code>v - vol</code>, obtienes <code>mejor[v - vol] + val</code>. Quédate con el máximo.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa el núcleo de Programación Dinámica:
        <pre><code>mejor = [0] * (capacidad + 1)

for i in range(n):
    vol = volumenes[i]
    val = valores[i]
    for v in range(vol, capacidad + 1):
        candidato = mejor[v - ___] + ___
        if candidato > mejor[v]:
            mejor[v] = candidato

print(valor_base + mejor[___])</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Reducción del problema descontando mínimos obligatorios',
      'Programación Dinámica 1D (Mochila no acotada) con tabla mejor[v]',
    ],
    code: `primera = input().split()
n = int(primera[0])
capacidad = int(primera[1])

volumenes = []
valores = []
valor_base = 0

for _ in range(n):
    partes = input().split()
    vol = int(partes[0])
    val = int(partes[1])
    minimo = int(partes[2])

    capacidad = capacidad - vol * minimo
    valor_base = valor_base + val * minimo
    volumenes.append(vol)
    valores.append(val)

mejor = [0] * (capacidad + 1)

for i in range(n):
    vol = volumenes[i]
    val = valores[i]
    for v in range(vol, capacidad + 1):
        candidato = mejor[v - vol] + val
        if candidato > mejor[v]:
            mejor[v] = candidato

print(valor_base + mejor[capacidad])`,
    explanationHtml: `
      <ul>
        <li><strong>Reducción previa:</strong> descontar los mínimos convierte las restricciones iniciales en un simple valor base asegurado y una capacidad sobrante.</li>
        <li><strong>Por qué supera al algoritmo voraz:</strong> <code>mejor[v]</code> guarda siempre la mejor combinación exacta para cada tamaño <code>v</code>, aprovechando al máximo los huecos restantes de la maleta.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r19-ej1',
      name: 'Ejemplo oficial del enunciado (3 medicamentos, C = 10000)',
      category: 'Enunciado',
      visible: true,
      input: '3 10000\n135 8 10\n190 11 4\n20 1 9',
      expected: '589',
    },
    {
      id: 'r19-test1',
      name: 'Test 1 · Un solo medicamento (n = 1)',
      category: 'Básico',
      visible: true,
      input: '1 100\n15 4 2',
      expected: '24',
    },
    {
      id: 'r19-voraz-falla',
      name: 'Test 2 · Caso donde falla el método voraz (n = 2)',
      category: 'Adicional',
      visible: true,
      input: '2 10\n6 7 0\n5 5 0',
      expected: '10',
    },
    {
      id: 'r19-justo',
      name: 'Caso límite · Capacidad exacta para los mínimos obligatorios',
      category: 'Casos límite',
      visible: true,
      input: '2 50\n10 3 3\n20 7 1',
      expected: '16',
    },
    {
      id: 'r19-oculta',
      name: 'Prueba oculta · 5 medicamentos con mínimos y capacidad 200',
      category: 'Oculta',
      visible: false,
      input: '5 200\n30 12 1\n45 19 1\n25 9 2\n15 5 1\n50 22 0',
      expected: '78',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) si usaste un algoritmo voraz (mayor valor/volumen), puede dejar huecos desaprovechados; usa Programación Dinámica 1D; 2) recuerda sumar el valor de las cajas mínimas obligatorias.';
  },

  reflectionConceptOptions: [
    'Reducción descontando mínimos obligatorios',
    'Programación Dinámica 1D (tabla mejor[v])',
    'Bucles anidados sobre medicamentos y capacidades',
    'Comparación entre método voraz y óptimo',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué te costó más entender de la Programación Dinámica?' },
    { id: 'bug', label: '¿Intentaste primero un método voraz y viste dónde fallaba?' },
    { id: 'alternative', label: '¿Por qué con n <= 5 la búsqueda exhaustiva por cantidad de cajas sería lenta si C = 10000?' },
    { id: 'efficiency', label: '¿Qué pasaría si un medicamento tuviera volumen 0 o si capacidad < suma de mínimos?' },
  ],
};
