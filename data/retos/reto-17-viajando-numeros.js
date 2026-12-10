/* Reto 17: Viajando con números en la cabeza (IV Olimpíada Informàtica Comunitat Valenciana, 2025) */

export const reto17ViajandoNumeros = {
  id: 'reto-17-viajando-numeros',
  order: 17,
  title: 'Viajando con números en la cabeza',
  year: 2025,
  edition: 'IV Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-4',
  difficulty: 4,
  prevConcepts: ['repaso-cadenas-bucles', 'repaso-bucles-funciones'],
  newConcepts: ['primalidad-criba', 'conjuntos-y-ciclos'],

  statement: {
    introHtml: `
      <p>Dos jugadores encadenan números de <code>n</code> cifras (entre 2 y 10 cifras; en todos los casos los valores enteros están entre <code>10</code> y <code>2&thinsp;000&thinsp;000</code>, y el número inicial nunca tiene ceros a la izquierda): cada nuevo número debe tener las mismas <code>n</code> cifras (incluyendo ceros a la izquierda si hace falta), comenzar con las <code>n / 2</code> últimas cifras del anterior (redondeado hacia arriba si <code>n</code> es impar) y <strong>no repetir</strong> ninguno ya dicho.</p>
      <p>El programa tiene <strong>3 modos de funcionamiento</strong> indicados en la primera línea:</p>
      <ul>
        <li><strong>Modo 1:</strong> comprobar si cada secuencia cumple las reglas básicas de encadenamiento, longitud fija y no repetición (salida <code>1</code> si es correcta, <code>0</code> si no).</li>
        <li><strong>Modo 2:</strong> además de las reglas del Modo 1, todos los números de la secuencia deben ser <strong>números primos</strong> (salida <code>1</code> o <code>0</code>).</li>
        <li><strong>Modo 3:</strong> dado un número generador inicial, construir la secuencia eligiendo siempre el <strong>mayor número primo posible</strong> (entre 10 y 2&thinsp;000&thinsp;000) que encadene y no haya salido antes. Imprimir la longitud seguida de la secuencia generada. Si el generador no es primo, imprimir únicamente <code>0</code>.</li>
      </ul>
    `,
    inputHtml: `
      <ul>
        <li>Primera línea: modo (<code>1</code>, <code>2</code> o <code>3</code>).</li>
        <li>Segunda línea: número de secuencias (como máximo 10).</li>
        <li>En Modos 1 y 2: cada línea trae <code>tam e1 e2 ... etam</code>.</li>
        <li>En Modo 3: cada línea trae un único número generador (sin ceros a la izquierda).</li>
      </ul>
    `,
    outputHtml: `
      <p>Modos 1 y 2: <code>1</code> o <code>0</code> por secuencia. Modo 3: <code>longitud n1 n2 ...</code> (o <code>0</code> si el generador no es primo).</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (15 puntos):</strong> Modo 1.</li>
        <li><strong>Test 2 (25 puntos):</strong> Modo 2.</li>
        <li><strong>Test 3 (60 puntos):</strong> Modo 3.</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo 1 · Modo 1',
        input:
          '1\n6\n4 236 360 601 018\n4 236 360 601 18\n5 9826 2671 7182 8254 5479\n4 223 231 305 153\n7 9826 2671 7182 8254 5426 2671 7119\n4 9826 2671 718 1821',
        output: '1\n0\n1\n0\n0\n0',
      },
      {
        title: 'Ejemplo 2 · Modo 2',
        input:
          '2\n5\n4 223 233 337 379\n4 223 239 937 373\n7 9829 2939 3929 2939 3911 1103 0311\n5 3929 2939 3911 1103 311\n4 9829 2939 3939 3929',
        output: '1\n0\n0\n0\n0',
      },
      {
        title: 'Ejemplo 3 · Modo 3',
        input: '3\n3\n13\n701\n1234',
        output: '7 13 37 79 97 73 31 19\n11 701 019 199 997 977 773 739 397 971 719 197\n0',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En "236 -> 360" (3 cifras), ¿por qué el siguiente empieza por "36" (2 cifras) y no por "6" (1 cifra)?',
      options: [
        'Porque para n impar, se toma la mitad redondeada hacia arriba: (3 + 1) // 2 = 2.',
        'Porque siempre se cogen 2 cifras.',
        'Porque 236 empieza por 2.',
      ],
      correctIndex: 0,
      explanation: '¡Exacto! Con la fórmula (cifras + 1) // 2 obtenemos la mitad exacta si es par y redondeada hacia arriba si es impar.',
    },
    {
      question: '¿Por qué la secuencia "236 360 601 18" es inválida en el Ejemplo 1?',
      options: [
        'Porque 18 no es primo.',
        'Porque al 18 le falta el cero a la izquierda para tener 3 cifras ("018").',
        'Porque 18 es menor que 20.',
      ],
      correctIndex: 1,
      explanation: '¡Bien! Hay que trabajar con las cadenas de texto para no perder los ceros a la izquierda al hacer int().',
    },
    {
      question: 'En el Modo 3, dado un número actual de c cifras cuyo prefijo requerido es pref, ¿cómo encontramos el mayor primo válido?',
      options: [
        'Probando desde el mayor número posible con ese prefijo hacia abajo hasta hallar el primer primo no usado.',
        'Probando desde 10 hacia arriba.',
        'Sumando 10 al número actual.',
      ],
      correctIndex: 0,
      explanation: 'Correcto: como los números tienen <= 7 cifras y prefijo fijo de al menos mitad de cifras, bajar desde el mayor candidato encuentra el primo enseguida.',
    },
  ],

  designPrompts: [
    {
      id: 'd-half',
      label: '¿Cómo calculas cuántas cifras del final deben coincidir como prefijo del siguiente?',
      hint: 'cifras = len(elementos[0]) y mitad = (cifras + 1) // 2. El prefijo requerido es actual[-mitad:].',
    },
    {
      id: 'd-valid',
      label: '¿Qué 4 comprobaciones garantizan que una secuencia sea válida en Modos 1 y 2?',
      hint: '1) len(s) == cifras; 2) s not in usados; 3) s.startswith(anterior[-mitad:]); 4) en Modo 2, es_primo(int(s)).',
    },
    {
      id: 'd-gen',
      label: 'En Modo 3, ¿entre qué valores buscas el siguiente primo mayor con prefijo pref?',
      hint: 'Si faltan rest = cifras - mitad dígitos, el mayor candidato es int(pref) * (10**rest) + (10**rest - 1) (limitado a 2000000) y el menor es int(pref) * (10**rest).',
    },
  ],

  pseudocodePlaceholder: `1. Definir es_primo(x) optimizada hasta raíz cuadrada
2. Leer modo y num_secuencias
3. Si modo es 1 o 2:
   - Validar longitud fija, no repetido con set(), encadenamiento [-mitad:] y primalidad si modo == 2
   - Imprimir 1 o 0
4. Si modo == 3:
   - Si no es_primo(int(inicial)) -> imprimir 0
   - Si es primo, ir buscando descendentemente el mayor primo no usado con prefijo actual[-mitad:] y formato zfill(cifras)
   - Imprimir len(secuencia) seguido de la secuencia`,

  starterCode: `def es_primo(x):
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

modo = int(input())
num_sec = int(input())

# Resuelve según modo 1, 2 o 3 manteniendo los ceros a la izquierda en las cadenas
`,

  defaultStdin: '3\n3\n13\n701\n1234',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Guarda siempre los números de la secuencia como <strong>cadenas de texto</strong> (<code>"018"</code>, <code>"019"</code>) para conservar los ceros a la izquierda, y usa <code>int(texto)</code> únicamente cuando necesites comprobar si es primo.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Calcula <code>cifras = len(primero)</code> y <code>mitad = (cifras + 1) // 2</code>. El enlace entre dos consecutivos es <code>siguiente.startswith(anterior[-mitad:])</code>. Usa un conjunto <code>usados = set()</code> para detectar repeticiones al instante.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Para el Modo 3: si el generador no es primo, imprime <code>0</code>. Si lo es, en cada paso toma <code>pref = actual[-mitad:]</code> y calcula cuántos dígitos quedan a la derecha (<code>rest = cifras - mitad</code>). El rango numérico de candidatos que empiezan por <code>pref</code> va desde <code>base = int(pref) * (10 ** rest)</code> hasta <code>tope = min(2000000, base + (10 ** rest) - 1)</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Al buscar desde <code>tope</code> hacia <code>max(10, base)</code> en el Modo 3, convierte el candidato a texto rellenado con ceros a la izquierda mediante <code>str(cand).zfill(cifras)</code>. Si no está en <code>usados</code> y cumple <code>es_primo(cand)</code>, ¡es el mayor siguiente!',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Revisa el bucle de búsqueda en Modo 3:
        <pre><code>while True:
    pref = actual[-mitad:]
    base = int(pref) * (10 ** rest)
    tope = min(2000000, base + (10 ** rest) - 1)
    minimo = max(10, base)
    encontrado = ""
    for cand in range(tope, minimo - 1, -1):
        cand_str = str(cand).zfill(cifras)
        if cand_str not in usados and es_primo(cand):
            encontrado = cand_str
            break
    if encontrado == "":
        break
    secuencia.append(encontrado)
    usados.add(encontrado)
    actual = encontrado</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Primalidad eficiente hasta raíz cuadrada (d * d <= x)',
      'Conjuntos set() para evitar repetidos en O(1)',
      'Formateo con .zfill(cifras) y cálculo de mitad redondeada (cifras + 1) // 2',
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


def validar_secuencia(elementos, exigir_primos):
    cifras = len(elementos[0])
    mitad = (cifras + 1) // 2
    usados = set()

    for i in range(len(elementos)):
        s = elementos[i]
        if len(s) != cifras:
            return 0
        if s in usados:
            return 0
        if i > 0:
            prefijo_esperado = elementos[i - 1][-mitad:]
            if not s.startswith(prefijo_esperado):
                return 0
        if exigir_primos and not es_primo(int(s)):
            return 0
        usados.add(s)

    return 1


modo = int(input())
num_sec = int(input())

if modo == 1 or modo == 2:
    exigir_primos = modo == 2
    for _ in range(num_sec):
        partes = input().split()
        elementos = partes[1:]
        print(validar_secuencia(elementos, exigir_primos))
else:
    for _ in range(num_sec):
        inicial = input().strip()
        if not es_primo(int(inicial)):
            print(0)
            continue

        cifras = len(inicial)
        mitad = (cifras + 1) // 2
        restantes = cifras - mitad
        salto_pow = 10 ** restantes

        secuencia = [inicial]
        usados = set()
        usados.add(inicial)
        actual = inicial

        while True:
            pref = actual[-mitad:]
            base = int(pref) * salto_pow
            tope = min(2000000, base + salto_pow - 1)
            minimo = max(10, base)

            encontrado = ""
            for cand in range(tope, minimo - 1, -1):
                cand_str = str(cand).zfill(cifras)
                if cand_str not in usados and es_primo(cand):
                    encontrado = cand_str
                    break

            if encontrado == "":
                break

            secuencia.append(encontrado)
            usados.add(encontrado)
            actual = encontrado

        print(len(secuencia), " ".join(secuencia))`,
    explanationHtml: `
      <ul>
        <li><strong>Cadenas con <code>.zfill(cifras)</code>:</strong> mantiene el ancho exacto incluso cuando un primo empieza por cero (como <code>019</code> tras <code>701</code>).</li>
        <li><strong>Búsqueda descendente inteligente:</strong> al empezar por el candidato más alto posible que empieza por <code>pref</code> y parar en el primer primo no usado, apenas hace unas pocas pruebas por paso y es muy rápido incluso con miles de elementos.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r17-ej1',
      name: 'Ejemplo 1 oficial · Modo 1',
      category: 'Enunciado',
      visible: true,
      input:
        '1\n6\n4 236 360 601 018\n4 236 360 601 18\n5 9826 2671 7182 8254 5479\n4 223 231 305 153\n7 9826 2671 7182 8254 5426 2671 7119\n4 9826 2671 718 1821',
      expected: '1\n0\n1\n0\n0\n0',
    },
    {
      id: 'r17-ej2',
      name: 'Ejemplo 2 oficial · Modo 2',
      category: 'Enunciado',
      visible: true,
      input:
        '2\n5\n4 223 233 337 379\n4 223 239 937 373\n7 9829 2939 3929 2939 3911 1103 0311\n5 3929 2939 3911 1103 311\n4 9829 2939 3939 3929',
      expected: '1\n0\n0\n0\n0',
    },
    {
      id: 'r17-ej3',
      name: 'Ejemplo 3 oficial · Modo 3 (13, 701, 1234)',
      category: 'Enunciado',
      visible: true,
      input: '3\n3\n13\n701\n1234',
      expected: '7 13 37 79 97 73 31 19\n11 701 019 199 997 977 773 739 397 971 719 197\n0',
    },
    {
      id: 'r17-texto',
      name: 'Ejemplos del texto (Modo 3 con 19 y 139)',
      category: 'Básico',
      visible: true,
      input: '3\n2\n19\n139',
      expected: '3 19 97 79\n5 139 397 977 773 739',
    },
    {
      id: 'r17-oculta',
      name: 'Prueba oculta · Modo 2 con cero inicial válido (0311)',
      category: 'Oculta',
      visible: false,
      input: '2\n2\n4 3911 1103 0311 1109\n4 3911 1103 0311 1107',
      expected: '1\n0',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) mitad = (cifras + 1) // 2 para longitudes impares; 2) conservar ceros a la izquierda con .zfill(cifras); 3) comprobar que el inicial en Modo 3 es primo (si no, imprimir 0).';
  },

  reflectionConceptOptions: [
    'Primalidad eficiente hasta raíz cuadrada',
    'Conjunto set() para no repetir elementos',
    'Manipulación de cadenas con .zfill() y slicing',
    'Búsqueda descendente por prefijo',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué modo de funcionamiento te resultó más exigente?' },
    { id: 'bug', label: '¿Tuviste algún problema con los ceros a la izquierda o con números de longitud impar?' },
    { id: 'alternative', label: '¿En qué casos convendría precalcular una Criba de Eratóstenes hasta 2.000.000?' },
    { id: 'efficiency', label: '¿Por qué usar un set() en vez de una lista para "usados" es indispensable en secuencias largas?' },
  ],
};
