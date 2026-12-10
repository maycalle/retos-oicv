/* Reto 5: Streamer Stats Challenge (IV Olimpíada Informàtica Comunitat Valenciana, 2025) */

export const reto05StreamerStats = {
  id: 'reto-05-streamer-stats',
  order: 5,
  title: 'Streamer Stats Challenge',
  year: 2025,
  edition: 'IV Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-2',
  difficulty: 2,
  prevConcepts: ['repaso-listas-basico'],
  newConcepts: ['entrada-salida-olimpiada', 'simulacion-doble-estado'],

  statement: {
    introHtml: `
      <p>TheGrefg y su equipo necesitan analizar los datos de los streamers nominados a los Premios ESLAND usando dos métricas recopiladas en distintos momentos: <strong>número de espectadores (viewers)</strong> y <strong>cantidad de mensajes en el chat</strong>.</p>
      <p>Tu programa debe calcular:</p>
      <ol>
        <li>Para cada streamer:
          <ul>
            <li>Su pico máximo de espectadores (<code>MAX=</code>).</li>
            <li>El <strong>"momento más hypeado"</strong> empezando a contar desde <code>1</code> (cuando la ratio <code>mensajes / espectadores</code> fue más alta) junto a esa ratio entre paréntesis con 2 decimales (<code>HYPE=</code>).</li>
            <li>La <strong>racha más larga</strong> donde los espectadores fueron aumentando estrictamente de una medición a la siguiente (<code>RACHA=</code>).</li>
          </ul>
        </li>
        <li>Al final, los 3 premios globales:
          <ul>
            <li><strong>PREMIO AUDIENCIA:</strong> streamer con el pico más alto de viewers.</li>
            <li><strong>PREMIO RATIO:</strong> streamer con la mejor ratio promedio de <code>mensajes / viewers</code> respecto a todas sus mediciones.</li>
            <li><strong>PREMIO CONSTANTE:</strong> streamer con menor variación porcentual según la fórmula <code>((MAX(viewers) - MIN(viewers)) * 100) / MAX(viewers)</code>.</li>
          </ul>
        </li>
      </ol>
      <p><strong>Notas del enunciado:</strong> Los ratios y porcentajes se muestran redondeados a 2 decimales. En caso de empate (tanto en momentos de hype como en los premios), se queda el primero que aparezca.</p>
      <p><em>Aclaración sobre el formato:</em> en los tres ejemplos oficiales del PDF, los tres premios finales llevan paréntesis alrededor del valor y hay una línea en blanco entre cada bloque de salida (aunque el esquema resumen omitía dos paréntesis). Las pruebas siguen exactamente el formato de los ejemplos oficiales.</p>
    `,
    inputHtml: `
      <p>Primera línea: <code>N</code> (<code>1 &le; N &le; 100</code>), número de streamers.</p>
      <p>Siguientes <code>N</code> líneas: <code>Nombre M e1 m1 e2 m2 ... eM mM</code>, donde <code>Nombre</code> es una palabra, <code>M</code> (<code>1 &le; M &le; 50</code>) el número de mediciones, y siguen <code>M</code> pares de enteros (espectadores y mensajes).</p>
    `,
    outputHtml: `
      <p>Para cada streamer (seguido de una línea en blanco):</p>
      <pre><code>[Nombre]
MAX= [pico]
HYPE= [n] ([ratio])
RACHA= [n]</code></pre>
      <p>Y al final:</p>
      <pre><code>PREMIOS ESLAND
PREMIO AUDIENCIA [nombre] ([viewers])
PREMIO RATIO [nombre] ([ratio])
PREMIO CONSTANTE [nombre] ([porcentaje])</code></pre>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (60 puntos):</strong> Múltiples streamers y múltiples medidas.</li>
        <li><strong>Test 2 (40 puntos):</strong> Un único streamer y múltiples medidas.</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo 1 oficial · Múltiples streamers',
        input:
          '3\nRubius 4 1000 500 1500 800 2000 1200 1800 1000\nIbai 3 2500 1500 3000 2000 2800 1800\nAuronplay 5 1200 600 1300 700 1100 500 1400 800 1600 1000',
        output:
          'Rubius\nMAX= 2000\nHYPE= 3 (0.60)\nRACHA= 3\n\nIbai\nMAX= 3000\nHYPE= 2 (0.67)\nRACHA= 2\n\nAuronplay\nMAX= 1600\nHYPE= 5 (0.62)\nRACHA= 3\n\nPREMIOS ESLAND\nPREMIO AUDIENCIA Ibai (3000)\nPREMIO RATIO Ibai (0.64)\nPREMIO CONSTANTE Ibai (16.67)',
      },
      {
        title: 'Ejemplo 3 oficial · Alta variación',
        input: '1\nIbai 4 5000 1000 1000 800 8000 2000 2000 1000',
        output:
          'Ibai\nMAX= 8000\nHYPE= 2 (0.80)\nRACHA= 2\n\nPREMIOS ESLAND\nPREMIO AUDIENCIA Ibai (8000)\nPREMIO RATIO Ibai (0.44)\nPREMIO CONSTANTE Ibai (87.50)',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En el Ejemplo 3, los espectadores de Ibai son 5000, 1000, 8000, 2000. ¿Por qué RACHA= 2?',
      options: [
        'Porque de 1000 sube a 8000 (2 mediciones crecientes seguidas).',
        'Porque hay 2 caídas.',
        'Porque 8000 / 4000 = 2.',
      ],
      correctIndex: 0,
      explanation: 'Correcto: una racha de 1 medición empieza en longitud 1; cada subida estricta consecutiva suma 1 (1000 -> 8000 son 2 mediciones).',
    },
    {
      question: '¿Cómo se calcula el PREMIO RATIO de un streamer?',
      options: [
        'Es el mayor valor de HYPE de ese streamer.',
        'Es la media aritmética de las M ratios (mensajes / espectadores) de ese streamer.',
        'Suma de todos los mensajes dividida entre suma de espectadores.',
      ],
      correctIndex: 1,
      explanation: '¡Exacto! En el Ejemplo 1, Ibai tiene ratios 0.60, 0.6667 y 0.6429, cuya media es 0.6365 -> 0.64.',
    },
    {
      question: 'En caso de empate en cualquiera de los premios, ¿qué streamer gana?',
      options: [
        'El último en aparecer.',
        'El que esté antes alfabéticamente.',
        'El que aparezca primero en la entrada (por eso usamos > o < estricto, nunca >= o <=).',
      ],
      correctIndex: 2,
      explanation: '¡Bien! Usando comparación estricta (> o <) al actualizar ganadores nunca sustituimos un empate.',
    },
  ],

  designPrompts: [
    {
      id: 'd-parse',
      label: '¿Cómo separas el nombre, M y los M pares (espectadores, mensajes) de una línea?',
      hint: 'partes[0] es nombre, int(partes[1]) es M, y luego recorres j de 0 a M - 1 leyendo partes[2 + 2*j] y partes[3 + 2*j].',
    },
    {
      id: 'd-racha',
      label: '¿Cómo llevas la racha creciente más larga?',
      hint: 'Inicializa racha_actual = 1 y mejor_racha = 1. Desde j = 1, si viewers[j] > viewers[j - 1], suma 1; si no, reinicia a 1.',
    },
    {
      id: 'd-premios',
      label: '¿Qué variables globales guardan a los 3 ganadores de los ESLAND?',
      hint: 'Para cada premio guarda el mejor valor y el nombre del ganador; inicialízalos con el primer streamer o con un centinela.',
    },
  ],

  pseudocodePlaceholder: `1. Leer N
2. Para cada streamer:
   - Extraer nombre, M, listas de viewers y mensajes
   - Calcular max_v, min_v, mejor_hype (1-indexado), racha más larga y ratio_medio
   - Imprimir el bloque del streamer + línea en blanco
   - Actualizar los 3 premios globales si mejora estrictamente
3. Imprimir PREMIOS ESLAND y las 3 líneas de ganadores`,

  starterCode: `n = int(input())

# Variables para los premios globales

for i in range(n):
    partes = input().split()
    nombre = partes[0]
    m = int(partes[1])
    # Extrae las M mediciones, calcula estadísticas y actualiza los premios
`,

  defaultStdin:
    '3\nRubius 4 1000 500 1500 800 2000 1200 1800 1000\nIbai 3 2500 1500 3000 2000 2800 1800\nAuronplay 5 1200 600 1300 700 1100 500 1400 800 1600 1000',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Cada línea de streamer contiene toda su información: primero el nombre (<code>partes[0]</code>), luego <code>m = int(partes[1])</code> y después <code>2 * m</code> números alternando espectadores y mensajes.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Construye una lista <code>viewers</code> y otra <code>mensajes</code> para el streamer actual. Con ellas es muy directo hallar <code>max(viewers)</code>, <code>min(viewers)</code>, la mejor ratio individual y la racha creciente.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Cuidado con el formato exacto de salida: <code>MAX= 2000</code> (sin espacio antes del <code>=</code>, y con un espacio después), igual para <code>HYPE=</code> y <code>RACHA=</code>, y una línea en blanco (<code>print()</code>) después de cada streamer.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Para la constancia: <code>variacion = ((pico - minimo) * 100) / pico</code>. Gana quien tenga la <strong>menor</strong> variación. Para evitar empates, actualiza solo si <code>variacion &lt; mejor_constante</code> (y en los otros dos premios usa <code>&gt;</code> estricto).',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Revisa cómo extraer las listas y calcular el hype/ratio promedio:
        <pre><code>viewers = []
mensajes = []
for j in range(m):
    viewers.append(int(partes[2 + 2 * j]))
    mensajes.append(int(partes[3 + 2 * j]))

suma_ratios = 0.0
mejor_hype_val = -1.0
mejor_hype_pos = 1
for j in range(m):
    ratio = mensajes[j] / viewers[j]
    suma_ratios = suma_ratios + ratio
    if ratio > mejor_hype_val:
        mejor_hype_val = ratio
        mejor_hype_pos = j + 1</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Listas sincronizadas viewers y mensajes leídas con paso 2*j',
      'Cálculo de rachas consecutivas estrictamente crecientes',
      'f-strings con :.2f y comparación estricta (> / <) para respetar empates',
    ],
    code: `n = int(input())

ganador_aud = ""
mejor_aud = -1

ganador_ratio = ""
mejor_ratio_prom = -1.0

ganador_const = ""
mejor_const = 1000.0

for i in range(n):
    partes = input().split()
    nombre = partes[0]
    m = int(partes[1])

    viewers = []
    mensajes = []
    for j in range(m):
        viewers.append(int(partes[2 + 2 * j]))
        mensajes.append(int(partes[3 + 2 * j]))

    pico = max(viewers)
    minimo = min(viewers)

    suma_ratios = 0.0
    mejor_hype_val = -1.0
    mejor_hype_pos = 1

    for j in range(m):
        r = mensajes[j] / viewers[j]
        suma_ratios = suma_ratios + r
        if r > mejor_hype_val:
            mejor_hype_val = r
            mejor_hype_pos = j + 1

    racha_actual = 1
    mejor_racha = 1
    for j in range(1, m):
        if viewers[j] > viewers[j - 1]:
            racha_actual = racha_actual + 1
            if racha_actual > mejor_racha:
                mejor_racha = racha_actual
        else:
            racha_actual = 1

    ratio_medio = suma_ratios / m
    constancia = ((pico - minimo) * 100) / pico

    print(nombre)
    print(f"MAX= {pico}")
    print(f"HYPE= {mejor_hype_pos} ({mejor_hype_val:.2f})")
    print(f"RACHA= {mejor_racha}")
    print()

    if pico > mejor_aud:
        mejor_aud = pico
        ganador_aud = nombre
    if ratio_medio > mejor_ratio_prom:
        mejor_ratio_prom = ratio_medio
        ganador_ratio = nombre
    if constancia < mejor_const:
        mejor_const = constancia
        ganador_const = nombre

print("PREMIOS ESLAND")
print(f"PREMIO AUDIENCIA {ganador_aud} ({mejor_aud})")
print(f"PREMIO RATIO {ganador_ratio} ({mejor_ratio_prom:.2f})")
print(f"PREMIO CONSTANTE {ganador_const} ({mejor_const:.2f})")`,
    explanationHtml: `
      <ul>
        <li><strong>Lectura por pares:</strong> cada medición <code>j</code> ocupa las posiciones <code>2 + 2 * j</code> (espectadores) y <code>3 + 2 * j</code> (mensajes) dentro de <code>partes</code>.</li>
        <li><strong>Hype 1-indexado:</strong> guardamos <code>j + 1</code> para empezar a contar momentos desde <code>1</code>, y solo actualizamos con <code>&gt;</code> estricto.</li>
        <li><strong>Racha creciente:</strong> una sola medición tiene longitud <code>1</code>; solo se incrementa cuando <code>viewers[j] &gt; viewers[j - 1]</code> y en caso contrario vuelve a <code>1</code>.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r5-ej1',
      name: 'Ejemplo 1 oficial · 3 streamers',
      category: 'Enunciado',
      visible: true,
      input:
        '3\nRubius 4 1000 500 1500 800 2000 1200 1800 1000\nIbai 3 2500 1500 3000 2000 2800 1800\nAuronplay 5 1200 600 1300 700 1100 500 1400 800 1600 1000',
      expected:
        'Rubius\nMAX= 2000\nHYPE= 3 (0.60)\nRACHA= 3\n\nIbai\nMAX= 3000\nHYPE= 2 (0.67)\nRACHA= 2\n\nAuronplay\nMAX= 1600\nHYPE= 5 (0.62)\nRACHA= 3\n\nPREMIOS ESLAND\nPREMIO AUDIENCIA Ibai (3000)\nPREMIO RATIO Ibai (0.64)\nPREMIO CONSTANTE Ibai (16.67)',
    },
    {
      id: 'r5-ej2',
      name: 'Ejemplo 2 oficial · Racha completa de 5',
      category: 'Enunciado',
      visible: true,
      input: '1\nElRubius 5 1000 100 1500 200 2000 300 2500 400 3000 500',
      expected:
        'ElRubius\nMAX= 3000\nHYPE= 5 (0.17)\nRACHA= 5\n\nPREMIOS ESLAND\nPREMIO AUDIENCIA ElRubius (3000)\nPREMIO RATIO ElRubius (0.14)\nPREMIO CONSTANTE ElRubius (66.67)',
    },
    {
      id: 'r5-ej3',
      name: 'Ejemplo 3 oficial · Alta variación',
      category: 'Enunciado',
      visible: true,
      input: '1\nIbai 4 5000 1000 1000 800 8000 2000 2000 1000',
      expected:
        'Ibai\nMAX= 8000\nHYPE= 2 (0.80)\nRACHA= 2\n\nPREMIOS ESLAND\nPREMIO AUDIENCIA Ibai (8000)\nPREMIO RATIO Ibai (0.44)\nPREMIO CONSTANTE Ibai (87.50)',
    },
    {
      id: 'r5-empate-y-m1',
      name: 'Casos límite · Empates y M = 1',
      category: 'Casos límite',
      visible: true,
      input: '2\nPrimero 1 500 250\nSegundo 1 500 250',
      expected:
        'Primero\nMAX= 500\nHYPE= 1 (0.50)\nRACHA= 1\n\nSegundo\nMAX= 500\nHYPE= 1 (0.50)\nRACHA= 1\n\nPREMIOS ESLAND\nPREMIO AUDIENCIA Primero (500)\nPREMIO RATIO Primero (0.50)\nPREMIO CONSTANTE Primero (0.00)',
    },
    {
      id: 'r5-oculta',
      name: 'Prueba oculta · Empate de hype y racha con meseta igual',
      category: 'Oculta',
      visible: false,
      input: '2\nAlpha 4 100 50 100 50 200 20 300 30\nBeta 3 400 100 350 70 400 80',
      expected:
        'Alpha\nMAX= 300\nHYPE= 1 (0.50)\nRACHA= 3\n\nBeta\nMAX= 400\nHYPE= 1 (0.25)\nRACHA= 2\n\nPREMIOS ESLAND\nPREMIO AUDIENCIA Beta (400)\nPREMIO RATIO Alpha (0.30)\nPREMIO CONSTANTE Beta (12.50)',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) la línea en blanco tras cada streamer; 2) los paréntesis en los 3 premios y 2 decimales (:.2f); 3) que la racha empieza en 1 y exige subida estricta (>); 4) que en empates gana el primero.';
  },

  reflectionConceptOptions: [
    'Lectura de pares de datos desde .split()',
    'Cálculo de rachas crecientes consecutivas',
    'Formato exacto con f-strings (:.2f)',
    'Comparación estricta para resolver empates',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué métrica o detalle de formato te costó más cuadrar?' },
    { id: 'bug', label: '¿Tuviste algún fallo con los empates, la racha o los paréntesis?' },
    { id: 'alternative', label: '¿Almacenaste los datos en listas o lo calculaste sobre la marcha?' },
    { id: 'efficiency', label: '¿Qué pasaría si un streamer tuviera viewers = 0 (en caso de no cumplirse la restricción práctica)?' },
  ],
};
