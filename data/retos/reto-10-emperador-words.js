/* Reto 10: El emperador de 'words' (IV Olimpíada Informàtica Comunitat Valenciana, 2025) */

export const reto10EmperadorWords = {
  id: 'reto-10-emperador-words',
  order: 10,
  title: "El emperador de 'words'",
  year: 2025,
  edition: 'IV Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-3',
  difficulty: 3,
  prevConcepts: ['repaso-cadenas-bucles', 'repaso-listas-basico'],
  newConcepts: ['conjuntos-y-ciclos', 'tuplas-ordenacion'],

  statement: {
    introHtml: `
      <p>En el concurso <em>words</em>, Andreu propone una palabra original y los concursantes proponen otras palabras relacionadas. Las reglas de puntuación son:</p>
      <ul>
        <li>Por cada letra (1-grama) de la palabra propuesta que esté presente en la palabra original: <strong>1 punto</strong>.</li>
        <li>Por cada secuencia de 2 letras (2-grama) presente en la palabra original: <strong>2 puntos</strong>.</li>
        <li>Por cada secuencia de 3 letras (3-grama) presente en la palabra original: <strong>3 puntos</strong>, y así sucesivamente.</li>
        <li><strong>Cada secuencia única solo puede contar una única vez</strong> (si aparece repetida en la propuesta o en la original, solo puntúa una vez).</li>
        <li><strong>Descalificación (<code>-1</code> puntos):</strong> si la palabra propuesta tiene una secuencia de longitud <code>n</code> (el número de Andreu) presente en la palabra original, o si la palabra propuesta es <strong>más corta que <code>n</code></strong>.</li>
      </ul>
      <p>Por ejemplo, con <code>palabra_original = nevera</code> y <code>tetera</code>: si <code>n = 3</code> queda descalificada (<code>-1</code>) porque comparten <code>"era"</code>; si <code>n = 4</code> obtiene <code>10</code> puntos: 1-gramas (<code>a, e, r</code> = 3), 2-gramas (<code>ra, er</code> = 4) y 3-gramas (<code>era</code> = 3).</p>
    `,
    inputHtml: `
      <p>Una única línea de texto con el número <code>n</code> de Andreu (<code>n &le; 100</code>), seguido de la palabra original y a continuación las palabras propuestas (<code>m &le; 100</code>) separadas por espacios:</p>
      <pre><code>n palabra_original palabra_propuesta_1 palabra_propuesta_2 ...</code></pre>
    `,
    outputHtml: `
      <p>Imprimir en <strong>orden descendente de puntuación</strong> cada palabra propuesta y su puntuación (<code>palabra puntos</code>). En caso de empate, respetar el orden en el que se recibieron las palabras.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (20 puntos):</strong> Puntuación de 1-gramas de 1 palabra.</li>
        <li><strong>Test 2 (30 puntos):</strong> Puntuación de 2-gramas de 1 palabra.</li>
        <li><strong>Test 3 (50 puntos):</strong> Puntuación de n-gramas (<code>n &le; 100</code>) de <code>m</code> palabras (<code>m &le; 100</code>).</li>
      </ul>
    `,
    examples: [
      { title: 'Ejemplo 1 (n = 3, eva)', input: '3 nevera eva', output: 'eva 5' },
      {
        title: 'Ejemplo 2 (Empate)',
        input: '4 nevera tetera tartera',
        output: 'tetera 10\ntartera 10',
      },
      {
        title: 'Ejemplo 3 (Ranking con descalificada)',
        input: '3 nevera tetera frigorifico',
        output: 'frigorifico 1\ntetera -1',
      },
      {
        title: 'Ejemplo 4 (Mismas palabras con n = 4)',
        input: '4 nevera tetera frigorifico',
        output: 'tetera 10\nfrigorifico 1',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En "3 nevera eva", ¿por qué eva obtiene 5 puntos?',
      options: [
        'Porque tiene 1-gramas e, v, a (3 puntos) y el 2-grama ev (2 puntos), todos presentes en "nevera".',
        'Porque eva tiene 3 letras y 3 + 2 = 5.',
        'Porque e aparece dos veces en nevera y cuenta doble.',
      ],
      correctIndex: 0,
      explanation: '¡Exacto! Todas las letras e, v, a están en nevera (+3) y el par "ev" también (+2), sumando 5.',
    },
    {
      question: 'Si una palabra propuesta tiene la letra "e" repetida tres veces, ¿cuántos puntos suma por la "e"?',
      options: ['3 puntos.', '1 punto (cada secuencia solo cuenta una vez).', '0 puntos.'],
      correctIndex: 1,
      explanation: 'Correcto: usar un conjunto (set) con las subcadenas de longitud k elimina automáticamente duplicados.',
    },
    {
      question: 'Si dos palabras empatan a 10 puntos, ¿cuál aparece primero en el ranking?',
      options: [
        'La primera alfabéticamente.',
        'La que apareció antes en la entrada.',
        'La más corta.',
      ],
      correctIndex: 1,
      explanation: '¡Bien! Python garantiza que .sort(key=..., reverse=True) es estable y conserva el orden original en empates.',
    },
  ],

  designPrompts: [
    {
      id: 'd-disq',
      label: '¿Cuándo queda descalificada (-1) una palabra propuesta?',
      hint: 'Cuando len(propuesta) < n o cuando alguna subcadena de longitud n de propuesta está dentro de original.',
    },
    {
      id: 'd-kgram',
      label: '¿Cómo extraes sin repetición todos los k-gramas de una palabra?',
      hint: 'Para i desde 0 hasta len(palabra) - k, añades palabra[i:i + k] a un set().',
    },
    {
      id: 'd-rank',
      label: '¿Cómo ordenas el ranking manteniendo el orden de llegada si hay empate?',
      hint: 'Guarda tuplas (palabra, puntos) y usa resultados.sort(key=sacar_puntos, reverse=True).',
    },
  ],

  pseudocodePlaceholder: `1. Leer la línea: n, palabra_original y lista de propuestas
2. Para cada propuesta:
   - Si len(propuesta) < n -> puntos = -1
   - Comprobar si algún n-grama de propuesta está en original -> puntos = -1
   - Si no, para k de 1 a n - 1: sacar set de k-gramas únicos y sumar k por cada uno presente en original
3. Ordenar de mayor a menor puntuación (estable) e imprimir`,

  starterCode: `partes = input().split()
n = int(partes[0])
original = partes[1]
propuestas = partes[2:]

def puntuar(original, propuesta, n):
    # Devuelve -1 si queda descalificada o los puntos totales
    return 0

# Calcula puntos de cada propuesta, ordena de mayor a menor e imprime
`,

  defaultStdin: '4 nevera tetera frigorifico',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Escribe una función <code>puntuar(original, propuesta, n)</code> que devuelva un entero (<code>-1</code> o la puntuación positiva/cero). Así separarás claramente la lógica de puntuación del ranking.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Primero comprueba si <code>len(propuesta) &lt; n</code> (devuelve <code>-1</code>). Luego revisa todas las subcadenas de longitud <code>n</code> (desde <code>i = 0</code> hasta <code>len(propuesta) - n</code>): si alguna está en <code>original</code>, devuelve <code>-1</code>.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Si no fue descalificada, recorre <code>k</code> desde <code>1</code> hasta <code>n - 1</code>. Para cada <code>k</code>, mete en un conjunto <code>gramas = set()</code> todas las subcadenas <code>propuesta[i:i + k]</code>. Después recorre <code>gramas</code>: por cada <code>g</code> tal que <code>g in original</code>, suma <code>k</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Guarda cada resultado como tupla <code>(propuesta, puntos)</code>. Al hacer <code>resultados.sort(key=sacar_puntos, reverse=True)</code>, aunque uses <code>reverse=True</code>, Python mantiene el orden original entre elementos con igual clave.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa los huecos (<code>___</code>):
        <pre><code>def puntuar(original, propuesta, n):
    if len(propuesta) < n:
        return -1
    for i in range(len(propuesta) - n + 1):
        if propuesta[i:i + n] in original:
            return ___
    total = 0
    for k in range(1, n):
        unicos = set()
        for i in range(len(propuesta) - k + 1):
            unicos.add(propuesta[i:i + k])
        for g in unicos:
            if g in original:
                total = total + ___
    return total</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Conjuntos set() para evitar contar n-gramas repetidos',
      'Slicing de cadenas palabra[i:i + k] y operador in',
      'Tuplas y ordenación estable con .sort(key=..., reverse=True)',
    ],
    code: `def puntuar(original, propuesta, n):
    if len(propuesta) < n:
        return -1

    # Comprobar descalificación por n-grama compartido
    for i in range(len(propuesta) - n + 1):
        if propuesta[i:i + n] in original:
            return -1

    total = 0
    for k in range(1, n):
        unicos = set()
        for i in range(len(propuesta) - k + 1):
            unicos.add(propuesta[i:i + k])
        for grama in unicos:
            if grama in original:
                total = total + k

    return total


def obtener_puntos(item):
    return item[1]


partes = input().split()
n = int(partes[0])
original = partes[1]
propuestas = partes[2:]

ranking = []
for palabra in propuestas:
    puntos = puntuar(original, palabra, n)
    ranking.append((palabra, puntos))

ranking.sort(key=obtener_puntos, reverse=True)

for palabra, puntos in ranking:
    print(palabra, puntos)`,
    explanationHtml: `
      <ul>
        <li><strong>Descalificación temprana:</strong> tanto tener longitud menor que <code>n</code> como compartir una subcadena de longitud <code>n</code> devuelven <code>-1</code> antes de sumar puntos.</li>
        <li><strong>Unicidad con <code>set()</code>:</strong> al guardar cada <code>propuesta[i:i + k]</code> en un conjunto garantizamos que cada secuencia sume como máximo una vez.</li>
        <li><strong>Ordenación estable:</strong> al usar <code>ranking.sort(key=obtener_puntos, reverse=True)</code>, los empates respetan exactamente el orden de entrada.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r10-ej1',
      name: 'Ejemplo oficial · 1 maneras nevera',
      category: 'Enunciado',
      visible: true,
      input: '1 maneras nevera',
      expected: 'nevera -1',
    },
    {
      id: 'r10-ej2',
      name: 'Ejemplo oficial · 2 nevera horno',
      category: 'Enunciado',
      visible: true,
      input: '2 nevera horno',
      expected: 'horno 2',
    },
    {
      id: 'r10-ej3',
      name: 'Ejemplo oficial · 3 nevera eva',
      category: 'Enunciado',
      visible: true,
      input: '3 nevera eva',
      expected: 'eva 5',
    },
    {
      id: 'r10-ej4',
      name: 'Ejemplo oficial · Empate (4 nevera tetera tartera)',
      category: 'Enunciado',
      visible: true,
      input: '4 nevera tetera tartera',
      expected: 'tetera 10\ntartera 10',
    },
    {
      id: 'r10-ej5',
      name: 'Ejemplo oficial · Ranking con n=3 y n=4',
      category: 'Enunciado',
      visible: true,
      input: '3 nevera tetera frigorifico',
      expected: 'frigorifico 1\ntetera -1',
    },
    {
      id: 'r10-corta',
      name: 'Caso límite · Palabra más corta que n',
      category: 'Casos límite',
      visible: true,
      input: '5 nunca sol',
      expected: 'sol -1',
    },
    {
      id: 'r10-oculta',
      name: 'Prueba oculta · Múltiples palabras, cero puntos y empates',
      category: 'Oculta',
      visible: false,
      input: '4 nevera palabra zzzz tetera nevera',
      expected: 'tetera 10\npalabra 4\nzzzz 0\nnevera -1',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) palabras con longitud < n deben dar -1; 2) cada k-grama único solo suma una vez (usa set()); 3) en empates debe mantenerse el orden de entrada.';
  },

  reflectionConceptOptions: [
    'Conjuntos set() para k-gramas únicos',
    'Slicing de subcadenas palabra[i:i + k]',
    'Tuplas y ordenación estable .sort(key=...)',
    'Control de descalificación por longitud o n-grama',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte te resultó más difícil de entender o programar?' },
    { id: 'bug', label: '¿Tuviste algún fallo con secuencias repetidas o empates en el ranking?' },
    { id: 'alternative', label: '¿Cómo comprobarías si un k-grama está en original sin repetir con una lista en vez de set?' },
    { id: 'efficiency', label: '¿Por qué usar set() es mejor que comprobar "if grama not in lista" cuando las palabras son largas?' },
  ],
};
