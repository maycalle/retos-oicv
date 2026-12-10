/* Reto 18: Concierto (III Olimpíada Informàtica Comunitat Valenciana, 2024) */

export const reto18Concierto = {
  id: 'reto-18-concierto',
  order: 18,
  title: 'Concierto',
  year: 2024,
  edition: 'III Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-4',
  difficulty: 4,
  prevConcepts: ['repaso-bucles-funciones'],
  newConcepts: ['aritmetica-modular-circular', 'recursividad-conteo'],

  statement: {
    introHtml: `
      <p>La organización de un festival dispone de una lista circular ordenada de <strong>12 grupos musicales</strong> (<code>Aitana, Bad Bunny, Daddy Yankee, Dorian, La Casa Azul, Lori Meyers, Love of Lesbian, Reincidentes, Ska-P, The Killers, Vetusta Morla, Viva Suecia</code>) y debe elegir grupos para un concierto siguiendo estas reglas:</p>
      <ul>
        <li>El grupo que comienza el concierto repite al final (único que repite): en total se eligen <code>N</code> grupos distintos (<code>2 &le; N &le; 8</code>), lo que da <code>N + 1</code> actuaciones.</li>
        <li>Los grupos se escogen siguiendo el orden circular sin retroceder ni dar más de una vuelta completa.</li>
        <li>Entre un grupo y el siguiente (incluido el salto de vuelta desde el último elegido hasta el inicial) no puede haber más de <code>S</code> posiciones de distancia en la lista circular (<code>2 &le; S &le; 5</code>).</li>
      </ul>
      <p>Por ejemplo, empezando en <code>Aitana</code> con <code>N = 4</code> y <code>S = 3</code>, la única configuración válida es <code>[Aitana, Dorian, Love of Lesbian, The Killers, Aitana]</code> (saltos de <code>3, 3, 3, 3</code> posiciones que suman la vuelta completa de <code>12</code>).</p>
    `,
    inputHtml: `
      <p>Tres líneas:</p>
      <ol>
        <li>Nombre del grupo que comienza el concierto.</li>
        <li>Entero <code>N</code> (<code>2 &le; N &le; 8</code>).</li>
        <li>Entero <code>S</code> (<code>2 &le; S &le; 5</code>).</li>
      </ol>
    `,
    outputHtml: `
      <p>Un único entero con el número de configuraciones válidas posibles (<code>0</code> si no existe ninguna).</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>20 puntos:</strong> <code>S = 2</code> y <code>N = 7</code>.</li>
        <li><strong>30 puntos:</strong> <code>S = 2</code> y cualquier <code>N</code> válido.</li>
        <li><strong>50 puntos:</strong> Cualquier valor válido de <code>N</code> y <code>S</code>.</li>
      </ul>
    `,
    examples: [
      { title: 'Ejemplo oficial (Aitana, N=4, S=3)', input: 'Aitana\n4\n3', output: '1' },
      { title: 'Ejemplo de entrada del enunciado (The Killers, N=8, S=5)', input: 'The Killers\n8\n5', output: '330' },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'Si hay 12 grupos en círculo y empezamos y acabamos en el mismo sin dar más de una vuelta, ¿cuánto deben sumar exactamente los N saltos entre actuaciones consecutivas?',
      options: ['N', '12 (una vuelta completa al círculo).', 'S * N'],
      correctIndex: 1,
      explanation: '¡Exacto! Volver al grupo inicial tras recorrer el círculo una sola vez significa que la suma de las N distancias elegidas vale exactamente 12.',
    },
    {
      question: '¿Cambia el número de configuraciones si empezamos por "Aitana" o por "The Killers" manteniendo los mismos N y S?',
      options: [
        'No: como los 12 grupos forman un círculo simétrico, el número de formas solo depende de N y S.',
        'Sí, porque "The Killers" está más al final de la lista.',
        'Depende de la longitud del nombre.',
      ],
      correctIndex: 0,
      explanation: '¡Gran observación! El grupo inicial fija dónde empieza el giro, pero la cantidad de combinaciones de N saltos que suman 12 es idéntica para todos.',
    },
    {
      question: 'Con N = 2 y S = 5, ¿se puede formar un concierto válido?',
      options: [
        'Sí, 1 forma.',
        'No (salida 0), porque en 2 saltos de máximo 5 como mucho avanzamos 2 * 5 = 10 < 12.',
        'Sí, 2 formas.',
      ],
      correctIndex: 1,
      explanation: 'Correcto: si S * N < 12 es imposible completar la vuelta de 12 posiciones.',
    },
  ],

  designPrompts: [
    {
      id: 'd-red',
      label: '¿A qué problema puramente numérico se reduce la selección de grupos?',
      hint: 'Contar cuántas secuencias de N saltos (cada salto entre 1 y S) suman exactamente 12.',
    },
    {
      id: 'd-rec',
      label: '¿Qué parámetros necesita la función recursiva contar(pasos_restantes, distancia_restante)?',
      hint: 'En cada llamada pruebas cada salto de 1 a S y sumas contar(pasos_restantes - 1, distancia_restante - salto).',
    },
    {
      id: 'd-base',
      label: '¿Cuáles son los casos base (y podas rápidas) de la recursión?',
      hint: 'Si pasos_restantes == 0 devuelve 1 si distancia_restante == 0, si no 0. Si distancia_restante <= 0 o distancia_restante > pasos_restantes * S devuelve 0.',
    },
  ],

  pseudocodePlaceholder: `1. Leer grupo_inicio, N y S
2. Definir contar(faltan_grupos, faltan_posiciones):
   - Si faltan_grupos == 0: devolver 1 si faltan_posiciones == 0, si no 0
   - Si faltan_posiciones <= 0: devolver 0
   - Sumar contar(faltan_grupos - 1, faltan_posiciones - salto) para salto de 1 a S
3. Imprimir contar(N, 12)`,

  starterCode: `grupo_inicio = input().strip()
n = int(input())
s = int(input())

def contar(pasos_restantes, distancia_restante, s):
    # Casos base y recursión probando saltos de 1 a s
    return 0

print(contar(n, 12, s))
`,

  defaultStdin: 'Aitana\n4\n3',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Piensa en las posiciones entre grupos, no en los nombres: si das <code>N</code> saltos hacia adelante alrededor de una rueda de <code>12</code> casillas volviendo al origen, la suma de esos <code>N</code> saltos siempre debe ser <code>12</code>.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Cada salto entre dos grupos consecutivos (incluido el salto desde el último grupo hasta el inicial) debe ser como mínimo <code>1</code> (porque no se puede repetir un grupo intermedio) y como máximo <code>S</code>.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Escribe una función recursiva <code>contar(pasos, dist, s)</code> que devuelva cuántas formas hay de sumar <code>dist</code> en <code>pasos</code> saltos de tamaño entre <code>1</code> y <code>s</code>. La respuesta del problema es <code>contar(n, 12, s)</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Añade podas en el caso base para hacerlo instantáneo: si <code>dist &lt; pasos</code> (ni siquiera dando saltos de 1 llegamos) o <code>dist &gt; pasos * s</code> (ni siquiera dando saltos máximos llegamos), puedes devolver <code>0</code> al instante.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa la función recursiva:
        <pre><code>def contar(pasos, dist, s):
    if pasos == 0:
        if dist == 0:
            return 1
        return 0
    if dist < pasos or dist > pasos * s:
        return 0

    total = 0
    for salto in range(1, s + 1):
        total = total + contar(pasos - ___, dist - ___, s)
    return total</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Reducción del problema circular de 12 grupos a suma de N saltos iguales a 12',
      'Función recursiva contar(pasos, dist, s) con casos base y podas',
    ],
    code: `def contar(pasos_restantes, distancia_restante, s):
    if pasos_restantes == 0:
        if distancia_restante == 0:
            return 1
        return 0

    # Podas rápidas: ni con saltos mínimos (1) ni con saltos máximos (s) es posible
    if distancia_restante < pasos_restantes or distancia_restante > pasos_restantes * s:
        return 0

    total = 0
    for salto in range(1, s + 1):
        total = total + contar(pasos_restantes - 1, distancia_restante - salto, s)
    return total


grupo_inicio = input().strip()
n = int(input())
s = int(input())

print(contar(n, 12, s))`,
    explanationHtml: `
      <ul>
        <li><strong>Simetría del círculo:</strong> aunque leemos <code>grupo_inicio</code> según el formato de entrada, el número de recorridos de <code>N</code> saltos que completan la vuelta de <code>12</code> es exactamente el mismo empieces donde empieces.</li>
        <li><strong>Podas eficientes:</strong> comprobar <code>dist &lt; pasos</code> o <code>dist &gt; pasos * s</code> corta de inmediato las ramas imposibles, haciendo que incluso <code>N = 8, S = 5</code> se calcule al instante.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r18-ej1',
      name: 'Ejemplo oficial · Aitana, N = 4, S = 3',
      category: 'Enunciado',
      visible: true,
      input: 'Aitana\n4\n3',
      expected: '1',
    },
    {
      id: 'r18-ej2',
      name: 'Ejemplo del formato · The Killers, N = 8, S = 5',
      category: 'Enunciado',
      visible: true,
      input: 'The Killers\n8\n5',
      expected: '330',
    },
    {
      id: 'r18-s2-n7',
      name: 'Subcaso de puntuación · S = 2 y N = 7',
      category: 'Básico',
      visible: true,
      input: 'Love of Lesbian\n7\n2',
      expected: '21',
    },
    {
      id: 'r18-imposible',
      name: 'Caso límite · Imposible completar la vuelta (N = 2, S = 5)',
      category: 'Casos límite',
      visible: true,
      input: 'Dorian\n2\n5',
      expected: '0',
    },
    {
      id: 'r18-oculta',
      name: 'Prueba oculta · N = 5, S = 3',
      category: 'Oculta',
      visible: false,
      input: 'La Casa Azul\n5\n3',
      expected: '30',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) son N saltos (incluido el retorno al grupo inicial) que deben sumar 12; 2) cada salto está entre 1 y S (no puede ser 0); 3) devuelve 0 cuando es imposible.';
  },

  reflectionConceptOptions: [
    'Reducción matemática del círculo de 12 posiciones',
    'Recursividad con caso base',
    'Podas para evitar ramas imposibles',
    'Saltos en rango 1..S',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué fue lo más revelador para resolver este problema?' },
    { id: 'bug', label: '¿Llegaste a intentar simular las cadenas con nombres en lugar de distancias?' },
    { id: 'alternative', label: '¿Cómo lo resolverías con una tabla iterativa (sin recursión)?' },
    { id: 'efficiency', label: '¿Cuánto ayudan las dos podas dist < pasos y dist > pasos * s?' },
  ],
};
