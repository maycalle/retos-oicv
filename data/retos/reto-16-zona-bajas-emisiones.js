/* Reto 16: Zona de bajas emisiones (II Olimpíada Informàtica Comunitat Valenciana, 2023) */

export const reto16ZonaBajasEmisiones = {
  id: 'reto-16-zona-bajas-emisiones',
  order: 16,
  title: 'Zona de bajas emisiones',
  year: 2023,
  edition: 'II Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-4',
  difficulty: 4,
  prevConcepts: ['repaso-listas-basico', 'repaso-bucles-funciones'],
  newConcepts: ['entrada-salida-olimpiada', 'diccionarios-python'],

  statement: {
    introHtml: `
      <p>En una Zona de Bajas Emisiones (ZBE) hay 5 categorías de vehículos (<code>CERO</code>, <code>ECO</code>, <code>C</code>, <code>B</code>, <code>SIN</code>) y <code>M</code> estaciones medidoras que registran el nivel de contaminación (&mu;g/m&sup3;) en <code>H</code> franjas horarias cada día.</p>
      <p>El <strong>escenario</strong> (del <code>1</code> al <code>5</code>) de una franja horaria es el <strong>peor escenario cuyo umbral superan o igualan al menos 2 estaciones</strong>:</p>
      <ul>
        <li><strong>Escenario 1:</strong> no hay al menos 2 estaciones con nivel &ge; 180.</li>
        <li><strong>Escenario 2:</strong> al menos 2 estaciones con nivel &ge; 180.</li>
        <li><strong>Escenario 3:</strong> al menos 2 estaciones con nivel &ge; 200.</li>
        <li><strong>Escenario 4:</strong> al menos 2 estaciones con nivel &ge; 400.</li>
        <li><strong>Escenario 5:</strong> al menos 2 estaciones con nivel &ge; 500.</li>
      </ul>
      <p>El programa debe resolver dos casos según el identificador tras las <code>N &times; M</code> filas:</p>
      <ul>
        <li><strong>Caso 1 (35 puntos):</strong> leer días solicitados hasta fin de entrada (EOF) e imprimir <code>&lt;dia&gt; &lt;esc_1&gt; ... &lt;esc_H&gt;</code>. <em>(Nota del PDF original: los días y estaciones pueden venir desordenados; en la p. 12 del PDF original se cortó la 1.ª línea de salida del día 1 por salto de página, que corresponde a <code>1 5 4 1 1 4</code>).</em></li>
        <li><strong>Caso 2 (65 puntos):</strong> con <code>H = 12</code> (franjas de 2 horas: <code>0..2</code>, <code>2..4</code>, ..., <code>22..24</code>), calcular la puntuación total de cada vehículo según la tabla por hora de estancia:
          <ul>
            <li><code>CERO</code>: <code>0, 0, 0, 0, +1</code> &nbsp;|&nbsp; <code>ECO</code>: <code>0, 0, 0, +1, -1</code> &nbsp;|&nbsp; <code>C</code>: <code>0, 0, +1, -1, -2</code> &nbsp;|&nbsp; <code>B</code>: <code>0, +1, -1, -2, -3</code> &nbsp;|&nbsp; <code>SIN</code>: <code>+1, -1, -2, -3, -4</code> (para escenarios 1..5).</li>
            <li><strong>Regla de gracia:</strong> dentro de cada rango horario independiente, las penalizaciones (valores negativos) solo se aplican a partir de la segunda hora consecutiva en un escenario donde se penaliza al vehículo.</li>
          </ul>
        </li>
      </ul>
    `,
    inputHtml: `
      <ul>
        <li>Primera línea: <code>N M H</code> (<code>1 &le; N &le; 31</code>, <code>2 &le; M &le; 24</code>, <code>1 &le; H &le; 24</code>).</li>
        <li>Siguientes <code>N &times; M</code> líneas: <code>&lt;dia&gt; &lt;estacion&gt; &lt;nivel_1&gt; ... &lt;nivel_H&gt;</code>.</li>
        <li>Siguiente línea: <code>1</code> o <code>2</code> (identifica el caso).</li>
        <li>Siguientes líneas hasta fin de entrada (EOF): en Caso 1, un día por línea; en Caso 2, <code>&lt;tipo&gt; &lt;num_registros&gt; &lt;dia1&gt; &lt;ent1&gt; &lt;sal1&gt; ...</code>.</li>
      </ul>
    `,
    outputHtml: `
      <p>En Caso 1: una línea por cada día pedido. En Caso 2: una línea por cada vehículo con su puntuación total.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Caso 1 (35 puntos):</strong> escenarios por franja de los días pedidos.</li>
        <li><strong>Caso 2 (65 puntos):</strong> puntuación total de vehículos por rangos horarios.</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo Caso 1 (completado con la línea del día 1)',
        input:
          '3 3 5\n1 1 505 699 34 88 614\n1 2 535 391 493 84 472\n1 3 373 401 34 480 285\n3 1 55 468 98 611 367\n3 2 313 367 187 688 673\n3 3 328 393 456 510 30\n2 1 678 386 214 425 227\n2 2 77 387 582 348 25\n2 3 505 587 260 573 207\n1\n1\n3\n2',
        output: '1 5 4 1 1 4\n3 3 3 2 5 3\n2 5 3 3 4 3',
      },
      {
        title: 'Ejemplo Caso 2 oficial',
        input:
          '2 3 12\n1 1 262 473 398 89 446 71 229 201 166 445 176 154\n1 2 90 389 458 485 276 431 438 174 522 561 109 381\n1 3 305 421 392 260 496 325 313 486 28 221 110 593\n2 1 463 339 372 104 600 494 81 154 127 532 106 110\n2 2 357 191 256 503 555 152 214 58 307 41 476 469\n2 3 236 519 237 56 568 473 34 157 518 465 553 535\n2\nB 2 1 9 12 2 20 22\nC 3 1 10 11 2 0 5 2 7 12\nECO 3 1 10 11 2 0 5 2 7 12\nCERO 3 1 10 11 2 0 5 2 7 12\nSIN 3 1 10 11 2 0 5 2 7 12',
        output: '-4\n2\n1\n2\n-17',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'Si 4 estaciones miden [120, 410, 520, 390], ¿qué valor determina el escenario según la regla de "al menos 2 estaciones"?',
      options: [
        'El máximo (520 -> escenario 5).',
        'El segundo mayor valor (410 -> escenario 4), porque al menos 2 estaciones llegan a 410.',
        'La media de las 4 estaciones.',
      ],
      correctIndex: 1,
      explanation: '¡Exacto! Ordenando de mayor a menor, la posición [1] (segundo mayor) es el mayor umbral que alcanzan al menos 2 estaciones.',
    },
    {
      question: 'En el Caso 2 (H = 12 franjas de 2 horas), si un vehículo está en la hora [9-10] y en la [10-11], ¿a qué índices de franja (0..11) pertenecen?',
      options: [
        'Ambas a la franja 9.',
        '9 // 2 = 4 (franja 8h-10h) y 10 // 2 = 5 (franja 10h-12h).',
        '9 y 10.',
      ],
      correctIndex: 1,
      explanation: 'Correcto: cada franja cubre 2 horas, así que la hora h corresponde a la franja h // 2.',
    },
    {
      question: 'En el Caso 2, ¿qué pasa si un vehículo sale de una hora con penalización y entra en una hora con recompensa o 0 (o empieza un nuevo rango horario)?',
      options: [
        'La primera hora penalizada del nuevo tramo vuelve a estar exenta.',
        'Ya no vuelve a tener exención en todo el día.',
        'Pierde todos sus puntos anteriores.',
      ],
      correctIndex: 0,
      explanation: '¡Bien! Cada rango es independiente y una hora no penalizada (puntos >= 0) reinicia el contador de horas penalizadas.',
    },
  ],

  designPrompts: [
    {
      id: 'd-dict',
      label: '¿Cómo almacenas los registros de entrada si los días y estaciones vienen desordenados?',
      hint: 'Usa un diccionario registros_por_dia[dia] que guarde una lista de las M listas de mediciones de ese día.',
    },
    {
      id: 'd-esc',
      label: '¿Cómo calculas los H escenarios de un día?',
      hint: 'Para cada franja f de 0 a H - 1, recoges el nivel de las M estaciones, ordenas descendente y miras el 2.º valor (índice 1) para clasificarlo en 1..5.',
    },
    {
      id: 'd-eof',
      label: '¿Cómo lees un número indeterminado de líneas hasta fin de entrada (EOF)?',
      hint: 'Con un bucle while True y try: linea = input() ... except EOFError: break.',
    },
  ],

  pseudocodePlaceholder: `1. Leer N, M, H y guardar las N*M filas agrupadas en un diccionario por día
2. Precalcular escenarios_por_dia[dia] = lista de H escenarios usando el 2.º máximo
3. Leer caso (1 o 2)
4. Bucle hasta EOF:
   - Si caso == 1: imprimir dia y sus H escenarios
   - Si caso == 2: para cada rango del vehículo simular hora a hora (franja = hora // 2) aplicando la regla de gracia`,

  starterCode: `primera = input().split()
n = int(primera[0])
m = int(primera[1])
h = int(primera[2])

# Lee las n * m líneas agrupando por día (pueden venir desordenadas)
# Precalcula los escenarios de cada día y resuelve Caso 1 o Caso 2 hasta EOF
`,

  defaultStdin:
    '2 3 12\n1 1 262 473 398 89 446 71 229 201 166 445 176 154\n1 2 90 389 458 485 276 431 438 174 522 561 109 381\n1 3 305 421 392 260 496 325 313 486 28 221 110 593\n2 1 463 339 372 104 600 494 81 154 127 532 106 110\n2 2 357 191 256 503 555 152 214 58 307 41 476 469\n2 3 236 519 237 56 568 473 34 157 518 465 553 535\n2\nB 2 1 9 12 2 20 22\nC 3 1 10 11 2 0 5 2 7 12\nECO 3 1 10 11 2 0 5 2 7 12\nCERO 3 1 10 11 2 0 5 2 7 12\nSIN 3 1 10 11 2 0 5 2 7 12',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Divide el problema en dos bloques: primero construye un diccionario <code>escenarios[dia]</code> que para cada día tenga la lista de escenarios (<code>1..5</code>) de sus <code>H</code> franjas; después solo tendrás que consultar ese diccionario.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Como los días y estaciones pueden llegar desordenados, guarda en <code>datos[dia]</code> una lista con las listas de niveles de cada estación. Luego, para cada franja <code>j</code>, recoge los valores de todas las estaciones en una lista, ordénala de mayor a menor y mira el elemento <code>[1]</code>.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Usa un diccionario para la Tabla 3 del Caso 2, por ejemplo: <code>tabla["B"] = [0, 1, -1, -2, -3]</code>. Así, para un escenario <code>esc</code> (de 1 a 5), los puntos de esa hora son <code>tabla[tipo][esc - 1]</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'En el Caso 2, para cada rango <code>(dia, entrada, salida)</code> inicia <code>en_penalizacion = False</code> y recorre <code>for hora in range(entrada, salida):</code>. La franja es <code>hora // 2</code>. Si <code>pts &lt; 0</code>: la primera vez pones <code>en_penalizacion = True</code> y sumas <code>0</code>; si ya estaba en <code>True</code>, sumas <code>pts</code>. Si <code>pts &gt;= 0</code>, sumas <code>pts</code> y pones <code>en_penalizacion = False</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Revisa cómo leer hasta EOF y calcular el escenario con el 2.º máximo:
        <pre><code>def calcular_escenario(nivel):
    if nivel >= 500:
        return 5
    if nivel >= 400:
        return 4
    if nivel >= 200:
        return 3
    if nivel >= 180:
        return 2
    return 1

# Lectura hasta EOF:
while True:
    try:
        linea = input().strip()
    except EOFError:
        break
    if linea == "":
        continue
    # Procesar consulta según caso == 1 o caso == 2</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Diccionarios para agrupar estaciones por día sin importar el orden',
      'Regla del 2.º máximo ordenando las medidas de cada franja',
      'Lectura segura hasta fin de entrada (EOFError) y tabla de puntuaciones',
    ],
    code: `def calcular_escenario(segundo_mayor):
    if segundo_mayor >= 500:
        return 5
    if segundo_mayor >= 400:
        return 4
    if segundo_mayor >= 200:
        return 3
    if segundo_mayor >= 180:
        return 2
    return 1


TABLA_PUNTOS = {
    "CERO": [0, 0, 0, 0, 1],
    "ECO": [0, 0, 0, 1, -1],
    "C": [0, 0, 1, -1, -2],
    "B": [0, 1, -1, -2, -3],
    "SIN": [1, -1, -2, -3, -4],
}

cabecera = input().split()
n = int(cabecera[0])
m = int(cabecera[1])
h = int(cabecera[2])

registros = {}
for _ in range(n * m):
    partes = input().split()
    dia = int(partes[0])
    niveles = []
    for j in range(h):
        niveles.append(int(partes[2 + j]))
    if dia not in registros:
        registros[dia] = []
    registros[dia].append(niveles)

escenarios = {}
for dia in registros:
    lista_esc = []
    for franja in range(h):
        medidas = []
        for est in registros[dia]:
            medidas.append(est[franja])
        medidas.sort(reverse=True)
        lista_esc.append(calcular_escenario(medidas[1]))
    escenarios[dia] = lista_esc

caso = int(input())

while True:
    try:
        linea = input().strip()
    except EOFError:
        break
    if linea == "":
        continue

    if caso == 1:
        dia_pedido = int(linea)
        salida = [str(dia_pedido)]
        for esc in escenarios[dia_pedido]:
            salida.append(str(esc))
        print(" ".join(salida))
    else:
        partes = linea.split()
        tipo = partes[0]
        num_reg = int(partes[1])
        total = 0

        for r in range(num_reg):
            dia = int(partes[2 + 3 * r])
            entrada = int(partes[3 + 3 * r])
            salida_h = int(partes[4 + 3 * r])

            en_penalizacion = False
            for hora in range(entrada, salida_h):
                esc = escenarios[dia][hora // 2]
                pts = TABLA_PUNTOS[tipo][esc - 1]
                if pts < 0:
                    if en_penalizacion:
                        total = total + pts
                    else:
                        en_penalizacion = True
                else:
                    total = total + pts
                    en_penalizacion = False

        print(total)`,
    explanationHtml: `
      <ul>
        <li><strong>Días y estaciones desordenados:</strong> guardar las mediciones en <code>registros[dia]</code> hace que no importe en qué orden aparezcan en la entrada.</li>
        <li><strong>Segundo máximo:</strong> al ordenar descendente las medidas de cada franja, <code>medidas[1]</code> es exactamente el umbral más alto alcanzado por al menos dos estaciones.</li>
        <li><strong>Regla de gracia por rango:</strong> <code>en_penalizacion</code> se reinicia al inicio de cada rango y cada vez que aparece una hora con puntos <code>&ge; 0</code>.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r16-caso1',
      name: 'Ejemplo Caso 1 · Días desordenados (1, 3, 2)',
      category: 'Enunciado',
      visible: true,
      input:
        '3 3 5\n1 1 505 699 34 88 614\n1 2 535 391 493 84 472\n1 3 373 401 34 480 285\n3 1 55 468 98 611 367\n3 2 313 367 187 688 673\n3 3 328 393 456 510 30\n2 1 678 386 214 425 227\n2 2 77 387 582 348 25\n2 3 505 587 260 573 207\n1\n1\n3\n2',
      expected: '1 5 4 1 1 4\n3 3 3 2 5 3\n2 5 3 3 4 3',
    },
    {
      id: 'r16-caso2',
      name: 'Ejemplo Caso 2 oficial · 5 vehículos',
      category: 'Enunciado',
      visible: true,
      input:
        '2 3 12\n1 1 262 473 398 89 446 71 229 201 166 445 176 154\n1 2 90 389 458 485 276 431 438 174 522 561 109 381\n1 3 305 421 392 260 496 325 313 486 28 221 110 593\n2 1 463 339 372 104 600 494 81 154 127 532 106 110\n2 2 357 191 256 503 555 152 214 58 307 41 476 469\n2 3 236 519 237 56 568 473 34 157 518 465 553 535\n2\nB 2 1 9 12 2 20 22\nC 3 1 10 11 2 0 5 2 7 12\nECO 3 1 10 11 2 0 5 2 7 12\nCERO 3 1 10 11 2 0 5 2 7 12\nSIN 3 1 10 11 2 0 5 2 7 12',
      expected: '-4\n2\n1\n2\n-17',
    },
    {
      id: 'r16-ejemplo-texto',
      name: 'Caso del texto (Tabla 2 · Etiqueta B en [9-13] y [20-23])',
      category: 'Básico',
      visible: true,
      input:
        '1 3 12\n1 11 133 37 25 36 140 250 191 89 81 87 273 503\n1 7 164 228 234 38 136 447 153 52 46 65 189 296\n1 4 386 357 327 52 155 450 246 43 48 72 328 594\n2\nB 2 1 9 13 1 20 23',
      expected: '-5',
    },
    {
      id: 'r16-oculta',
      name: 'Prueba oculta · Caso 1 con días no consecutivos y desordenados',
      category: 'Oculta',
      visible: false,
      input:
        '2 2 3\n10 2 180 400 500\n5 1 200 100 600\n10 1 179 400 500\n5 2 200 180 100\n1\n5\n10',
      expected: '5 3 1 1\n10 1 4 5',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) los días y estaciones pueden llegar desordenados; 2) el escenario depende de la 2.ª medida más alta; 3) la franja de una hora es hora // 2; 4) la 1.ª hora penalizada de cada tramo no se resta.';
  },

  reflectionConceptOptions: [
    'Diccionarios para agrupar por día',
    'Regla del 2.º máximo por franja',
    'Lectura hasta EOFError',
    'Tabla de puntuaciones y regla de gracia',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte te costó más: agrupar los datos o la regla de gracia del Caso 2?' },
    { id: 'bug', label: '¿Tuviste algún fallo con franjas de 2 horas (hora // 2) o días desordenados?' },
    { id: 'alternative', label: '¿Cómo controlarías la regla de gracia si en lugar de hora // 2 hubiera franjas variables?' },
    { id: 'efficiency', label: '¿Por qué conviene precalcular los escenarios por día una sola vez antes de leer las consultas?' },
  ],
};
