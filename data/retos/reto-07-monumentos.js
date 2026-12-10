/* Reto 7: Monumentos (II Olimpíada Informàtica Comunitat Valenciana, 2023) */

export const reto07Monumentos = {
  id: 'reto-07-monumentos',
  order: 7,
  title: 'Monumentos',
  year: 2023,
  edition: 'II Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-2',
  difficulty: 3,
  prevConcepts: ['repaso-cadenas-bucles', 'repaso-listas-basico'],
  newConcepts: ['diccionarios-python', 'tuplas-ordenacion'],

  statement: {
    introHtml: `
      <p>En la ciudad que visitamos hay muchos monumentos con su año de construcción inscrito en <strong>números romanos</strong>. Queremos averiguar cuáles son los monumentos más antiguos.</p>
      <p>En los números romanos se suman los valores de las letras (<code>M=1000</code>, <code>D=500</code>, <code>C=100</code>, <code>L=50</code>, <code>X=10</code>, <code>V=5</code>, <code>I=1</code>), teniendo en cuenta las restas (<code>CM=900</code>, <code>CD=400</code>, <code>XC=90</code>, <code>XL=40</code>, <code>IX=9</code>, <code>IV=4</code>).</p>
      <p>Tu programa leerá un número de versión y una serie de años en números romanos terminada con el texto <code>RIP</code> (siempre después de al menos dos números), y deberá mostrar:</p>
      <ul>
        <li><strong>Versión 0:</strong> el número total de monumentos vistos.</li>
        <li><strong>Versión 1:</strong> el año, en base 10, del monumento más antiguo (asumiendo en esta versión que no hay combinaciones sustractivas).</li>
        <li><strong>Versión 2:</strong> en una sola línea, los años en <strong>números romanos</strong> de los <strong>dos</strong> monumentos más antiguos (el más antiguo primero), para cualquier secuencia de números romanos correctos.</li>
      </ul>
    `,
    inputHtml: `
      <p>Una única línea con el número de versión (<code>0</code>, <code>1</code> o <code>2</code>), seguido de los años en números romanos separados por espacios y terminado por <code>RIP</code>.</p>
    `,
    outputHtml: `
      <p>Una línea con el resultado correspondiente a la versión indicada.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>+10 puntos:</strong> versión 0 correcta.</li>
        <li><strong>+30 puntos:</strong> versión 1 correcta.</li>
        <li><strong>+60 puntos:</strong> versión 2 correcta.</li>
      </ul>
    `,
    examples: [
      { title: 'Ejemplo versión 0', input: '0 MM MCLXVII MDCCXV RIP', output: '3' },
      { title: 'Ejemplo versión 1', input: '1 MM MCLXVII MDCCXV RIP', output: '1167' },
      {
        title: 'Ejemplo versión 2',
        input: '2 MCDXCII MMXXII CMXLIX MCMLXXXIV RIP',
        output: 'CMXLIX MCDXCII',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En la entrada "0 MM MCLXVII MDCCXV RIP", ¿cuáles elementos NO son años de monumentos?',
      options: [
        'Ninguno, todos lo son.',
        'El primer elemento (la versión 0) y el último (la marca RIP).',
        'Solo RIP.',
      ],
      correctIndex: 1,
      explanation: '¡Exacto! Los años están entre partes[1] y partes[-2] (o hasta encontrar "RIP").',
    },
    {
      question: 'En "MCDXCII" (1492), ¿por qué la C delante de la D resta 100 y no suma 100?',
      options: [
        'Porque C vale 100 y la letra inmediatamente siguiente (D = 500) es mayor que C.',
        'Porque es la segunda letra.',
        'Porque todas las C restan siempre.',
      ],
      correctIndex: 0,
      explanation: '¡Regla clave! Una letra romana resta si y solo si tiene a su derecha una letra de mayor valor.',
    },
    {
      question: 'En la versión 2, ¿en qué formato debemos imprimir los dos monumentos más antiguos?',
      options: [
        'En números decimales.',
        'En números romanos, separados por un espacio, primero el más antiguo y luego el segundo más antiguo.',
        'En dos líneas separadas.',
      ],
      correctIndex: 1,
      explanation: 'Correcto: CMXLIX (949) seguido de MCDXCII (1492) en la misma línea.',
    },
  ],

  designPrompts: [
    {
      id: 'd-tokens',
      label: '¿Cómo extraes la versión y la lista de números romanos excluyendo "RIP"?',
      hint: 'Separas la línea con .split(): partes[0] es la versión, y recorres desde el índice 1 hasta que partes[i] == "RIP".',
    },
    {
      id: 'd-romano',
      label: '¿Cómo conviertes cualquier número romano válido a entero con un diccionario?',
      hint: 'Diccionario {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}. Si hay siguiente letra y valor[actual] < valor[siguiente], restas; si no, sumas.',
    },
    {
      id: 'd-orden',
      label: '¿Cómo obtienes los 2 más antiguos conservando tanto su año en decimal como su texto romano?',
      hint: 'Guarda tuplas (anio_decimal, texto_romano) en una lista y ordénala por el año decimal.',
    },
  ],

  pseudocodePlaceholder: `1. Definir diccionario de valores romanos y función romano_a_entero(texto)
2. Leer la línea y partirla en tokens
3. Guardar versión y recoger los romanos hasta "RIP"
4. Si versión == 0: imprimir len(romanos)
5. Convertir cada romano en (anio, texto) y ordenar por anio
6. Si versión == 1: imprimir el primer anio
7. Si versión == 2: imprimir los dos primeros textos romanos separados por espacio`,

  starterCode: `valores = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}

def romano_a_entero(texto):
    # Recorre las letras: si la siguiente vale más, resta; si no, suma
    return 0

partes = input().split()
version = int(partes[0])
# Recoge los años romanos hasta "RIP" y resuelve según la versión
`,

  defaultStdin: '2 MCDXCII MMXXII CMXLIX MCMLXXXIV RIP',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Si resuelves la conversión general de romano a entero (incluyendo restas como <code>CM</code> o <code>IV</code>), esa misma función te servirá tanto para la versión 1 como para la versión 2.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Usa un diccionario <code>valores</code> para las 7 letras romanas. Al convertir un texto <code>s</code>, compara cada letra <code>s[i]</code> con <code>s[i + 1]</code> (cuando <code>i + 1 &lt; len(s)</code>): si <code>valores[s[i]] &lt; valores[s[i + 1]]</code>, resta <code>valores[s[i]]</code>; en caso contrario, súmalo.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Recorre <code>partes[1:]</code> añadiendo cada texto a una lista <code>romanos</code> y deteniéndote con <code>break</code> al llegar a <code>"RIP"</code>. Si <code>version == 0</code>, imprime directamente <code>len(romanos)</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Para no perder el texto romano original al calcular el mínimo, crea tuplas <code>(romano_a_entero(r), r)</code> y ordénalas por su primer elemento con una función clave y <code>.sort(key=...)</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa la función y la selección:
        <pre><code>def romano_a_entero(s):
    total = 0
    for i in range(len(s)):
        v = valores[s[i]]
        if i + 1 < len(s) and v < valores[s[i + 1]]:
            total = total - ___
        else:
            total = total + ___
    return total

def sacar_anio(pareja):
    return pareja[0]

# Lista de tuplas (anio, texto_romano):
pares.sort(key=sacar_anio)
# Versión 1 -> pares[0][0]
# Versión 2 -> pares[0][1], pares[1][1]</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Diccionario de valores romanos',
      'Regla uniforme de suma/resta mirando la letra siguiente',
      'Tuplas (anio, romano) y ordenación estable con .sort(key=...)',
    ],
    code: `valores = {
    "I": 1,
    "V": 5,
    "X": 10,
    "L": 50,
    "C": 100,
    "D": 500,
    "M": 1000,
}


def romano_a_entero(texto):
    total = 0
    for i in range(len(texto)):
        actual = valores[texto[i]]
        if i + 1 < len(texto) and actual < valores[texto[i + 1]]:
            total = total - actual
        else:
            total = total + actual
    return total


def obtener_anio(pareja):
    return pareja[0]


partes = input().split()
version = int(partes[0])

romanos = []
for token in partes[1:]:
    if token == "RIP":
        break
    romanos.append(token)

if version == 0:
    print(len(romanos))
else:
    monumentos = []
    for r in romanos:
        monumentos.append((romano_a_entero(r), r))
    monumentos.sort(key=obtener_anio)

    if version == 1:
        print(monumentos[0][0])
    else:
        print(monumentos[0][1], monumentos[1][1])`,
    explanationHtml: `
      <ul>
        <li><strong>Un solo algoritmo para todos los romanos:</strong> mirar si la letra actual es menor que la siguiente cubre automáticamente <code>IV</code>, <code>IX</code>, <code>XL</code>, <code>XC</code>, <code>CD</code> y <code>CM</code> sin listas de excepciones aparte.</li>
        <li><strong>Centinela <code>RIP</code>:</strong> el bucle corta justo antes de <code>RIP</code>, evitando procesarlo como un año.</li>
        <li><strong>Empates conservados:</strong> al ordenar las tuplas <code>(anio, romano)</code> por <code>anio</code> con <code>sort(key=obtener_anio)</code>, si dos monumentos son del mismo año conserva el orden de entrada.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r7-v0',
      name: 'Ejemplo oficial · Versión 0',
      category: 'Enunciado',
      visible: true,
      input: '0 MM MCLXVII MDCCXV RIP',
      expected: '3',
    },
    {
      id: 'r7-v1',
      name: 'Ejemplo oficial · Versión 1',
      category: 'Enunciado',
      visible: true,
      input: '1 MM MCLXVII MDCCXV RIP',
      expected: '1167',
    },
    {
      id: 'r7-v2',
      name: 'Ejemplo oficial · Versión 2',
      category: 'Enunciado',
      visible: true,
      input: '2 MCDXCII MMXXII CMXLIX MCMLXXXIV RIP',
      expected: 'CMXLIX MCDXCII',
    },
    {
      id: 'r7-sustracciones',
      name: 'Todas las combinaciones sustractivas (IV, IX, XL, XC, CD, CM)',
      category: 'Adicional',
      visible: true,
      input: '2 CMXLIV CDXLIX MCMXCIX XXIV XLII RIP',
      expected: 'XXIV XLII',
    },
    {
      id: 'r7-oculta',
      name: 'Prueba oculta · Solo 2 monumentos con igualdad de año',
      category: 'Oculta',
      visible: false,
      input: '2 MCMLXXX MCMLXXX RIP',
      expected: 'MCMLXXX MCMLXXX',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa si excluiste "RIP" y el número de versión, si gestionas las restas romanas (CM, CD, XC, XL, IX, IV) y si en la versión 2 imprimes en romano (no en decimal).';
  },

  reflectionConceptOptions: [
    'Diccionario de símbolos romanos',
    'Lectura hasta centinela RIP',
    'Tuplas (anio, romano)',
    'Ordenación estable con .sort(key=...)',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte del reto te pareció más complicada?' },
    { id: 'bug', label: '¿Tuviste algún fallo al comparar letras consecutivas o con RIP?' },
    { id: 'alternative', label: '¿Podrías encontrar los dos mínimos en una sola pasada sin ordenar toda la lista?' },
    { id: 'efficiency', label: '¿Por qué ordenar tuplas con .sort(key=...) es más seguro que usar strings directamente?' },
  ],
};
