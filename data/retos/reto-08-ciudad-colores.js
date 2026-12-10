/* Reto 8: La ciudad de los colores (OICV 2026) */

export const reto08CiudadColores = {
  id: 'reto-08-ciudad-colores',
  order: 8,
  title: 'La ciudad de los colores',
  year: 2026,
  edition: 'V Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-2',
  difficulty: 3,
  prevConcepts: ['repaso-cadenas-bucles', 'repaso-listas-basico'],
  newConcepts: ['aritmetica-modular-circular'],

  statement: {
    introHtml: `
      <p>En este juego de tablero, el recorrido es una secuencia lineal de casillas de colores representadas por letras mayúsculas (<code>'A'</code> a <code>'Z'</code>). Inicialmente todas las fichas están fuera del tablero (antes de la primera casilla).</p>
      <p>Los jugadores alternan turnos sacando cartas de un mazo. Cada carta tiene 1 letra (<code>C</code>) o 2 letras iguales (<code>CC</code>):</p>
      <ul>
        <li>Si la carta tiene <strong>un carácter (<code>C</code>)</strong>: la ficha avanza hasta la <strong>siguiente casilla</strong> de color <code>C</code> por delante de su posición.</li>
        <li>Si la carta tiene <strong>dos caracteres iguales (<code>CC</code>)</strong>: la ficha avanza hasta la <strong>segunda casilla</strong> de color <code>C</code> por delante de su posición.</li>
        <li>Si no hay suficientes casillas de ese color por delante, la ficha avanza directamente hasta la <strong>última casilla</strong> del tablero.</li>
      </ul>
      <p>Gana el primer jugador que coloque su ficha en la última casilla (y en ese instante termina la partida sin sacar más cartas). Si se agota el mazo sin que nadie llegue a la última casilla, nadie gana.</p>
    `,
    inputHtml: `
      <ul>
        <li><strong>Apartado 1 (Modo solitario):</strong> Primera línea con <code>1 N M</code> (<code>1</code> jugador, <code>1 &le; N &le; 79</code> casillas, <code>1 &le; M &le; 200</code> cartas), segunda línea con el tablero de <code>N</code> letras, y siguientes <code>M</code> líneas con cada carta.</li>
        <li><strong>Apartado 2 (Varios jugadores y varias partidas):</strong> Mismo formato por partida, con <code>2 &le; J &le; 4</code> jugadores, y varias partidas seguidas terminadas en una línea cuyo primer número es <code>0</code> (ej. <code>0 6 0</code>).</li>
      </ul>
    `,
    outputHtml: `
      <ul>
        <li><strong>Apartado 1:</strong> <code>&lt;cartas_sacadas&gt; &lt;posicion_final&gt;</code> (las casillas del tablero se numeran desde <code>1</code> hasta <code>N</code>).</li>
        <li><strong>Apartado 2:</strong> Por cada partida, <code>El jugador X gana con Y cartas.</code> o <code>Nadie gana con M cartas.</code> (usando siempre el plural <code>"cartas"</code> incluso si fue 1 carta).</li>
      </ul>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Apartado 1 (50 puntos):</strong> Modo solitario (<code>J = 1</code>).</li>
        <li><strong>Apartado 2 (50 puntos):</strong> Varios jugadores y varias partidas (<code>2 &le; J &le; 4</code>).</li>
      </ul>
    `,
    examples: [
      {
        title: 'Ejemplo Apartado 1 (Solitario)',
        input: '1 13 6\nRYGPBRYGBRPOP\nR\nGG\nB\nP\nB\nP',
        output: '5 13',
      },
      {
        title: 'Ejemplo Apartado 2 (Varios jugadores y varias partidas)',
        input:
          '2 13 8\nRYGPBRYGBRPOP\nR\nB\nGG\nY\nP\nB\nP\nRR\n2 6 5\nRYGRYB\nR\nYY\nG\nG\nB\n3 9 6\nQQQQQQQQQ\nQ\nQQ\nQ\nQ\nQQ\nQ\n0 6 0',
        output: 'El jugador 1 gana con 7 cartas.\nEl jugador 2 gana con 4 cartas.\nNadie gana con 6 cartas.',
      },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'En el Apartado 2, si la partida termina en la carta 4 de un mazo de 8 cartas, ¿qué debemos hacer antes de leer la siguiente partida?',
      options: [
        'Dejar las 4 cartas restantes sin leer y pasar directo a la siguiente partida.',
        'Leer igualmente las 8 cartas del mazo (por ejemplo en una lista) para que no se desincronice la lectura de la siguiente partida.',
        'Detener todo el programa.',
      ],
      correctIndex: 1,
      explanation: '¡Muy importante! Si no lees todas las M líneas de cartas de una partida, la siguiente partida leerá cartas en lugar de su cabecera J N M.',
    },
    {
      question: 'Si una ficha empieza fuera del tablero (índice -1) y saca la carta "R" siendo la casilla 0 de color R, ¿a qué índice pasa?',
      options: [
        'Al índice 0 (que para el usuario es la casilla 1).',
        'Al índice 1.',
        'Se queda fuera.',
      ],
      correctIndex: 0,
      explanation: 'Correcto: iniciando en -1 y buscando desde pos + 1 = 0, la primera R está en el índice 0 (casilla 1).',
    },
    {
      question: 'Si nadie llega al final tras agotarse un mazo de 1 carta o gana un jugador con 1 carta, ¿cómo se escribe la palabra?',
      options: ['"carta" en singular.', '"cartas" siempre en plural.', '"cartas" solo si es > 1.'],
      correctIndex: 1,
      explanation: 'Exacto: el enunciado indica explícitamente usar siempre "cartas", incluso con 1.',
    },
  ],

  designPrompts: [
    {
      id: 'd-move',
      label: '¿Cómo calculas la nueva posición de una ficha al sacar una carta?',
      hint: 'Para cada letra de la carta (1 o 2 pasos), buscas tablero.find(color, pos + 1). Si find devuelve -1, vas directamente a N - 1.',
    },
    {
      id: 'd-turns',
      label: '¿Cómo alternas entre los J jugadores?',
      hint: 'El turno para la carta idx (empezando en 0) es idx % J, o avanzando turno = (turno + 1) % J.',
    },
    {
      id: 'd-loop',
      label: '¿Cómo distingues el Apartado 1 (1 partida con J=1) del Apartado 2 (varias partidas hasta J=0)?',
      hint: 'Un bucle while True que lee j, n, m: si j == 0 termina; simula la partida y si j == 1 hace break tras esa única partida.',
    },
  ],

  pseudocodePlaceholder: `1. Leer cabecera j, n, m (si j == 0 terminar)
2. Leer tablero y siempre leer las m cartas en una lista
3. Crear lista de posiciones iniciales [-1] * j
4. Recorrer las cartas con índice idx:
   - Calcular jugador = idx % j
   - Mover ficha 1 o 2 veces según len(carta)
   - Si llega a n - 1: anunciar ganador (o imprimir resultado solitario) y parar
5. Si acaba el bucle sin ganador: anunciar Nadie gana (o imprimir resultado solitario)`,

  starterCode: `def mover_ficha(tablero, pos_actual, carta):
    # Avanza 1 o 2 veces al color de carta; si no queda por delante, devuelve len(tablero) - 1
    return pos_actual

# Lee una o varias partidas hasta que j == 0
`,

  defaultStdin: '1 13 6\nRYGPBRYGBRPOP\nR\nGG\nB\nP\nB\nP',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Inicializa la posición de cada jugador en <code>-1</code> (antes de la casilla <code>0</code>) y lee siempre las <code>m</code> cartas en una lista antes de simular la partida, así nunca desincronizarás varias partidas seguidas.',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Para mover una ficha con <code>carta</code> (de longitud 1 o 2), repite <code>len(carta)</code> veces la búsqueda del carácter <code>carta[0]</code> a partir de <code>pos + 1</code> usando <code>tablero.find(color, pos + 1)</code>.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Si en alguno de los pasos <code>.find(...)</code> devuelve <code>-1</code>, no hay suficientes casillas de ese color por delante: devuelve inmediatamente <code>len(tablero) - 1</code> (la última casilla).',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Usa <code>turno = i % j</code> (siendo <code>i</code> el índice de la carta sacada desde <code>0</code>). El número de cartas sacadas hasta ese instante es <code>i + 1</code> y el número humano del jugador es <code>turno + 1</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa la función de movimiento y el bucle de partida:
        <pre><code>def mover_ficha(tablero, pos, carta):
    color = carta[0]
    veces = len(carta)
    for k in range(veces):
        siguiente = tablero.find(color, pos + 1)
        if siguiente == -1:
            return len(tablero) - 1
        pos = siguiente
    return pos</code></pre>
        Recuerda sumar <code>1</code> a <code>posiciones[0]</code> al imprimir la posición del modo solitario, y salir tras una partida si <code>j == 1</code>.
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Búsqueda en cadena desde una posición con .find(color, pos + 1)',
      'Turnos circulares con operador módulo (i % j)',
      'Lectura completa del mazo antes de simular y parada con centinela j == 0',
    ],
    code: `def mover_ficha(tablero, pos_actual, carta):
    color = carta[0]
    pasos = len(carta)
    pos = pos_actual
    for _ in range(pasos):
        siguiente = tablero.find(color, pos + 1)
        if siguiente == -1:
            return len(tablero) - 1
        pos = siguiente
    return pos


while True:
    try:
        linea = input().strip()
    except EOFError:
        break
    if linea == "":
        continue

    cabecera = linea.split()
    j = int(cabecera[0])
    if j == 0:
        break

    n = int(cabecera[1])
    m = int(cabecera[2])
    tablero = input().strip()

    cartas = []
    for _ in range(m):
        cartas.append(input().strip())

    posiciones = [-1] * j
    ganador = -1
    cartas_sacadas = 0

    for idx in range(m):
        jugador = idx % j
        posiciones[jugador] = mover_ficha(tablero, posiciones[jugador], cartas[idx])
        cartas_sacadas = idx + 1
        if posiciones[jugador] == n - 1:
            ganador = jugador + 1
            break

    if j == 1:
        print(cartas_sacadas, posiciones[0] + 1)
        break
    else:
        if ganador != -1:
            print(f"El jugador {ganador} gana con {cartas_sacadas} cartas.")
        else:
            print(f"Nadie gana con {m} cartas.")`,
    explanationHtml: `
      <ul>
        <li><strong>Función <code>mover_ficha</code>:</strong> para una carta simple da 1 salto y para una doble da 2 saltos; en cuanto no encuentra el color delante, salta a <code>len(tablero) - 1</code>.</li>
        <li><strong>Sincronización segura:</strong> al leer las <code>m</code> cartas antes de simular la partida, aunque alguien gane antes de acabar el mazo no quedan cartas sin consumir.</li>
        <li><strong>Modo 1 vs Modo 2:</strong> si <code>j == 1</code> imprimimos <code>&lt;cartas&gt; &lt;pos + 1&gt;</code> y terminamos (en el Apartado 1 solo hay una partida y no viene la línea <code>0 6 0</code>); si <code>j &ge; 2</code> seguimos leyendo hasta <code>j == 0</code>.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r8-ej1',
      name: 'Ejemplo Apartado 1 · Modo solitario',
      category: 'Enunciado',
      visible: true,
      input: '1 13 6\nRYGPBRYGBRPOP\nR\nGG\nB\nP\nB\nP',
      expected: '5 13',
    },
    {
      id: 'r8-ej2',
      name: 'Ejemplo Apartado 2 · Varios jugadores y partidas',
      category: 'Enunciado',
      visible: true,
      input:
        '2 13 8\nRYGPBRYGBRPOP\nR\nB\nGG\nY\nP\nB\nP\nRR\n2 6 5\nRYGRYB\nR\nYY\nG\nG\nB\n3 9 6\nQQQQQQQQQ\nQ\nQQ\nQ\nQ\nQQ\nQ\n0 6 0',
      expected: 'El jugador 1 gana con 7 cartas.\nEl jugador 2 gana con 4 cartas.\nNadie gana con 6 cartas.',
    },
    {
      id: 'r8-solitario-no-gana',
      name: 'Modo solitario sin llegar al final',
      category: 'Casos límite',
      visible: true,
      input: '1 6 2\nABCDEF\nB\nD',
      expected: '2 4',
    },
    {
      id: 'r8-una-carta',
      name: 'Caso límite · Victoria con 1 carta (plural "cartas")',
      category: 'Casos límite',
      visible: true,
      input: '2 3 3\nRGB\nZ\nR\nG\n0 0 0',
      expected: 'El jugador 1 gana con 1 cartas.',
    },
    {
      id: 'r8-oculta',
      name: 'Prueba oculta · 4 jugadores en 2 partidas',
      category: 'Oculta',
      visible: false,
      input:
        '4 5 5\nABCDE\nA\nB\nC\nD\nE\n2 4 2\nABCD\nA\nA\n0 1 0',
      expected: 'El jugador 1 gana con 5 cartas.\nNadie gana con 2 cartas.',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Revisa: 1) leer todas las M cartas aunque alguien gane antes; 2) usar siempre "cartas" en plural y el punto final; 3) sumar 1 a la posición en el modo solitario; 4) manejar EOF en Apartado 1 sin esperar "0 0 0".';
  },

  reflectionConceptOptions: [
    'Búsqueda desde una posición con .find(c, pos + 1)',
    'Turnos circulares con operador %',
    'Lectura completa de mazo antes de simular',
    'Control de centinela (j == 0) y EOF',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte del reto te pareció más delicada?' },
    { id: 'bug', label: '¿Tuviste algún desfase de índices (0 vs 1) o al leer varias partidas seguidas?' },
    { id: 'alternative', label: '¿Cómo comprobarías si hay una segunda aparición de C sin usar .find()?' },
    { id: 'efficiency', label: '¿Por qué es importante leer todo el mazo antes de hacer break en el bucle de turnos?' },
  ],
};
