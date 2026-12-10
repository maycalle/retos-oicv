/* Reto 9: Código secreto (OICV 2026) */

export const reto09CodigoSecreto = {
  id: 'reto-09-codigo-secreto',
  order: 9,
  title: 'Código secreto',
  year: 2026,
  edition: 'V Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-2',
  difficulty: 3,
  prevConcepts: ['repaso-cadenas-bucles', 'repaso-listas-basico'],
  newConcepts: ['aritmetica-modular-circular', 'diccionarios-python'],

  statement: {
    introHtml: `
      <p>En el CNI te piden crear un programa para codificar y descodificar mensajes mediante <strong>cifrado por sustitución</strong> sobre el alfabeto estándar <code>ABCDEFGHIJKLMNOPQRSTUVWXYZ</code>.</p>
      <p>Para generar el <strong>alfabeto de sustitución</strong> dado un número natural <code>n &ge; 1</code>:</p>
      <ol>
        <li>Partir del alfabeto estándar <code>A ... Z</code>.</li>
        <li>Empezando por la <code>A</code>, contar <code>n</code> letras.</li>
        <li>Eliminar la letra seleccionada: esa letra pasa a ser la siguiente del alfabeto de sustitución. Si era la última del alfabeto restante, nos posicionamos al inicio de éste.</li>
        <li>Empezando donde habíamos parado, volver a contar <code>n</code> letras de forma circular hasta seleccionar las 26 letras.</li>
      </ol>
      <p>Por ejemplo, si <code>n = 5</code>, las letras del alfabeto de sustitución empiezan por <code>E, J, O, T, Y, D, K, Q, W, ...</code></p>
      <p>Para <strong>encriptar</strong>, antes se eliminan todos los espacios, comas (<code>,</code>) y puntos (<code>.</code>) de la frase (puede empezar o terminar en un separador) y luego cada letra del alfabeto original se sustituye por su equivalente en la misma posición del alfabeto de sustitución.</p>
      <p>Para <strong>desencriptar</strong>, la primera línea trae <code>0 n2</code> (donde <code>n2</code> es el valor que se usó para cifrar) y la segunda el mensaje cifrado sin separadores.</p>
    `,
    inputHtml: `
      <p>Dos líneas:</p>
      <ul>
        <li>Primera línea: <code>n</code> (para encriptar, <code>1 &le; n &le; 1000</code>) o <code>0 n2</code> (para desencriptar, <code>1 &le; n2 &le; 1000</code>).</li>
        <li>Segunda línea: frase a encriptar o desencriptar (<code>1 &le; longitud &le; 1000</code>).</li>
      </ul>
    `,
    outputHtml: `
      <p>La frase encriptada o desencriptada en una sola línea.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (10 puntos):</strong> <code>n = 1</code>, única palabra.</li>
        <li><strong>Test 2 (40 puntos):</strong> <code>n &ge; 1</code>, única palabra.</li>
        <li><strong>Test 3 (30 puntos):</strong> <code>n = 0</code> (desencriptar) sin separadores.</li>
        <li><strong>Test 4 (20 puntos):</strong> <code>n &ge; 1</code> con varias palabras separadas por espacios, comas y/o puntos.</li>
      </ul>
    `,
    examples: [
      { title: 'Ejemplo 1 (n = 1)', input: '1\nABCD', output: 'ABCD' },
      { title: 'Ejemplo 2 (n = 5)', input: '5\nABCD', output: 'EJOT' },
      {
        title: 'Ejemplo 3 (n = 5 con separadores)',
        input: '5\nCUIDADO, ESTO ES UN SECRETO.',
        output: 'OZWTETUYRHUYRZIRYOBYHU',
      },
      {
        title: 'Ejemplo 4 (Desencriptar 0 5)',
        input: '0 5\nOZWTETUYRHUYRZIRYOBYHU',
        output: 'CUIDADOESTOESUNSECRETO',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'Cuando contamos n = 5 letras desde A (A=1, B=2, C=3, D=4, E=5), ¿qué índice (empezando en 0) corresponde a E?',
      options: ['Índice 5.', 'Índice 4 (es decir, n - 1).', 'Índice 6.'],
      correctIndex: 1,
      explanation: '¡Exacto! Porque la primera letra A ya cuenta como 1, así que avanzar hasta la n-ésima suma n - 1 posiciones.',
    },
    {
      question: 'Tras borrar E (índice 4) con .pop(4), la letra F pasa a ocupar el índice 4. ¿Desde qué índice empezamos a contar las siguientes 5 letras?',
      options: [
        'Desde 0 siempre.',
        'Desde el mismo índice 4 (o 0 si borramos la última letra de la lista).',
        'Desde índice 5.',
      ],
      correctIndex: 1,
      explanation: '¡Correcto! Al borrar con .pop(idx), el siguiente elemento cae en idx (y haciendo idx = idx % len(alfa) vuelve a 0 si era el último).',
    },
    {
      question: 'Si para cifrar pasamos de alfabeto_original[i] a alfabeto_sust[i], ¿cómo desciframos una letra?',
      options: [
        'Buscando esa letra en alfabeto_sust para obtener su posición i y leyendo alfabeto_original[i].',
        'Contando hacia atrás con n negativo.',
        'Volviendo a cifrar con el mismo n.',
      ],
      correctIndex: 0,
      explanation: '¡Bien! Construyendo un diccionario inverso sustitucion[i] -> original[i] descifras en una línea.',
    },
  ],

  designPrompts: [
    {
      id: 'd-alfa',
      label: '¿Cómo construyes la lista de 26 letras del alfabeto de sustitución?',
      hint: 'Partes de lista = list("ABCDEFGHIJKLMNOPQRSTUVWXYZ") y pos = 0. Mientras quede alguna letra: pos = (pos + n - 1) % len(lista), extraes con lista.pop(pos) y actualizas pos = pos % len(lista) si aún quedan letras.',
    },
    {
      id: 'd-clean',
      label: '¿Cómo eliminas espacios, comas y puntos antes de encriptar?',
      hint: 'Puedes usar .replace(" ", "").replace(",", "").replace(".", "") o filtrar los caracteres que estén en el alfabeto.',
    },
    {
      id: 'd-mode',
      label: '¿Cómo detectas si debes encriptar o desencriptar en la primera línea?',
      hint: 'Separando la primera línea con .split(): si partes[0] == "0", entonces desencriptas usando int(partes[1]).',
    },
  ],

  pseudocodePlaceholder: `1. Leer primera línea y segunda línea
2. Si primer número es 0 -> modo desencriptar con n = segundo número; si no, encriptar con n = primer número
3. Generar alfabeto_sustitucion eliminando cíclicamente cada n-ésima letra de A..Z
4. Si encriptamos: limpiar espacios, comas y puntos, y mapear original -> sustitución
5. Si desencriptamos: mapear sustitución -> original
6. Imprimir el resultado`,

  starterCode: `ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def generar_sustitucion(n):
    disponibles = list(ALFABETO)
    sustitucion = []
    # Elimina cíclicamente cada n-ésima letra y devuélvelo
    return sustitucion

cabecera = input().split()
frase = input()
# Resuelve encriptado o desencriptado según cabecera[0]
`,

  defaultStdin: '5\nCUIDADO, ESTO ES UN SECRETO.',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Antes de cifrar o descifrar, concéntrate en generar bien la lista de 26 letras del alfabeto de sustitución para cualquier <code>n</code>. Pruébalo con <code>n = 5</code> y comprueba que empieza por <code>E, J, O, T, Y, D, K, Q, W</code>.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Mantén una lista mutable <code>disponibles = list("ABCDEFGHIJKLMNOPQRSTUVWXYZ")</code> y un índice <code>pos = 0</code>. En cada paso avanza <code>n - 1</code> posiciones de forma circular: <code>pos = (pos + n - 1) % len(disponibles)</code>.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Extrae la letra con <code>letra = disponibles.pop(pos)</code> y añádela a <code>sustitucion</code>. Si todavía quedan letras en <code>disponibles</code>, ajusta <code>pos = pos % len(disponibles)</code> (así si borraste la última, vuelve automáticamente al índice <code>0</code>).',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Una vez tengas <code>sustitucion</code>, crea un diccionario <code>tabla = {}</code>. Si estás encriptando, <code>tabla[ALFABETO[i]] = sustitucion[i]</code>; si estás desencriptando, <code>tabla[sustitucion[i]] = ALFABETO[i]</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa los huecos (<code>___</code>):
        <pre><code>def generar_sustitucion(n):
    disponibles = list(ALFABETO)
    sustitucion = []
    pos = 0
    while len(disponibles) > 0:
        pos = (pos + n - ___) % len(disponibles)
        sustitucion.append(disponibles.pop(pos))
        if len(disponibles) > 0:
            pos = pos % len(disponibles)
    return sustitucion

# Limpieza de separadores al encriptar:
limpia = frase.replace(" ", "").replace(",", "").replace(".", "")</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Aritmética modular circular con % sobre lista decreciente con .pop()',
      'Limpieza de cadenas con .replace()',
      'Diccionario de sustitución directo o inverso según el modo',
    ],
    code: `ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def generar_sustitucion(n):
    disponibles = list(ALFABETO)
    sustitucion = []
    pos = 0
    while len(disponibles) > 0:
        pos = (pos + n - 1) % len(disponibles)
        sustitucion.append(disponibles.pop(pos))
        if len(disponibles) > 0:
            pos = pos % len(disponibles)
    return sustitucion


cabecera = input().split()
frase = input().strip()

if cabecera[0] == "0":
    modo_desencriptar = True
    n = int(cabecera[1])
else:
    modo_desencriptar = False
    n = int(cabecera[0])

sustitucion = generar_sustitucion(n)

tabla = {}
for i in range(len(ALFABETO)):
    if modo_desencriptar:
        tabla[sustitucion[i]] = ALFABETO[i]
    else:
        tabla[ALFABETO[i]] = sustitucion[i]

if not modo_desencriptar:
    frase = frase.replace(" ", "").replace(",", "").replace(".", "")

resultado = []
for ch in frase:
    resultado.append(tabla[ch])

print("".join(resultado))`,
    explanationHtml: `
      <ul>
        <li><strong>Cálculo circular exacto:</strong> <code>(pos + n - 1) % len(disponibles)</code> funciona incluso cuando <code>n</code> es mucho mayor que <code>26</code> (hasta <code>1000</code>).</li>
        <li><strong>Reajuste tras <code>.pop(pos)</code>:</strong> al sacar un elemento, los siguientes se desplazan a la izquierda, así que la posición donde paramos ya apunta al siguiente elemento; <code>pos % len(disponibles)</code> solo actúa si sacamos el último para volver al inicio.</li>
        <li><strong>Un único bucle de traducción:</strong> cambiando el sentido del diccionario <code>tabla</code> reutilizamos exactamente el mismo código para cifrar y descifrar.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r9-ej1',
      name: 'Ejemplo 1 oficial · n = 1',
      category: 'Enunciado',
      visible: true,
      input: '1\nABCD',
      expected: 'ABCD',
    },
    {
      id: 'r9-ej2',
      name: 'Ejemplo 2 oficial · n = 5',
      category: 'Enunciado',
      visible: true,
      input: '5\nABCD',
      expected: 'EJOT',
    },
    {
      id: 'r9-ej3',
      name: 'Ejemplo 3 oficial · Frase con espacios, coma y punto',
      category: 'Enunciado',
      visible: true,
      input: '5\nCUIDADO, ESTO ES UN SECRETO.',
      expected: 'OZWTETUYRHUYRZIRYOBYHU',
    },
    {
      id: 'r9-ej4',
      name: 'Ejemplo 4 oficial · Desencriptar 0 5',
      category: 'Enunciado',
      visible: true,
      input: '0 5\nOZWTETUYRHUYRZIRYOBYHU',
      expected: 'CUIDADOESTOESUNSECRETO',
    },
    {
      id: 'r9-separadores-extremos',
      name: 'Caso límite · Separadores al inicio/fin y n > 26',
      category: 'Casos límite',
      visible: true,
      input: '30\n. HOLA, MUNDO .',
      expected: 'QNTDXKFVN',
    },
    {
      id: 'r9-oculta',
      name: 'Prueba oculta · Desencriptado con n2 = 30',
      category: 'Oculta',
      visible: false,
      input: '0 30\nQNTDXKFVN',
      expected: 'HOLAMUNDO',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa el índice circular al eliminar letras (pos + n - 1) % len, la eliminación de comas/puntos/espacios al inicio o final, y el modo "0 n2" para desencriptar.';
  },

  reflectionConceptOptions: [
    'Aritmética modular circular (%)',
    'Eliminación en lista dinámica con .pop()',
    'Diccionario directo e inverso',
    'Limpieza de separadores con .replace()',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte te resultó más difícil: construir el alfabeto circular o el cifrado/descifrado?' },
    { id: 'bug', label: '¿Tuviste algún fallo de "uno de más / uno de menos" al contar n letras?' },
    { id: 'alternative', label: '¿Cómo habría sido la solución usando .index() sobre una lista en lugar de un diccionario?' },
    { id: 'efficiency', label: '¿Funciona igual de rápido tu solución si n = 1000?' },
  ],
};
