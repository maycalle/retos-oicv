/* Reto 13: Exposición de pinturas (III Olimpíada Informàtica Comunitat Valenciana, 2024) */

export const reto13ExposicionPinturas = {
  id: 'reto-13-exposicion-pinturas',
  order: 13,
  title: 'Exposición de pinturas',
  year: 2024,
  edition: 'III Olimpíada Informàtica Comunitat Valenciana',
  block: 'bloque-3',
  difficulty: 3,
  prevConcepts: ['repaso-listas-basico'],
  newConcepts: ['matrices-2d'],

  statement: {
    introHtml: `
      <p>Como coordinador de una exposición, debes calcular el <strong>perímetro total exterior</strong> de la superficie que ocupan <code>N</code> cuadros rectangulares colgados en una pared, teniendo en cuenta que los cuadros pueden superponerse parcial o totalmente (anidarse) y <strong>no deben contarse los bordes interiores de las zonas superpuestas</strong>.</p>
      <p>Cada cuadro tiene lados paralelos a los ejes y viene dado por las coordenadas enteras de su esquina inferior izquierda <code>(x1, y1)</code> y su esquina superior derecha <code>(x2, y2)</code>.</p>
    `,
    inputHtml: `
      <ul>
        <li>Primera línea: entero <code>N</code> (<code>0 &le; N &le; 10</code>), número de cuadros.</li>
        <li>Siguientes <code>N</code> líneas: cuatro enteros <code>x1 y1 x2 y2</code> (<code>0 &le; x, y &le; 99</code>).</li>
      </ul>
    `,
    outputHtml: `
      <p>Un único entero que representa el perímetro total de la superficie ocupada por todos los cuadros.</p>
    `,
    scoringHtml: `
      <ul>
        <li><strong>Test 1 (20 puntos):</strong> Rectángulos sin intersección entre sí.</li>
        <li><strong>Test 2 (80 puntos):</strong> Intersecciones múltiples y/o rectángulos anidados.</li>
      </ul>
    `,
    examples: [
      { title: 'Ejemplo 1 (4 cuadros con solapamientos)', input: '4\n2 3 5 8\n4 6 10 12\n9 5 13 9\n7 2 11 4', output: '54' },
      { title: 'Ejemplo 2 (Sin superposición)', input: '2\n1 1 4 4\n5 5 8 8', output: '24' },
      { title: 'Ejemplo 3 (Superposición parcial)', input: '2\n1 1 5 5\n3 3 8 8', output: '28' },
      { title: 'Ejemplo 4 (Rectángulos anidados)', input: '2\n2 2 7 7\n3 3 6 6', output: '20' },
    ],
  },

  comprehensionQuestions: [
    {
      question: 'Para el cuadro (1, 1) a (4, 4), ¿cuántos cuadrados unitarios 1x1 cubre de ancho y de alto?',
      options: [
        '4 de ancho y 4 de alto (de 1 a 4 incluido).',
        '3 de ancho y 3 de alto (las celdas [1, 2, 3] x [1, 2, 3], perímetro 3*4 = 12).',
        '2 de ancho y 2 de alto.',
      ],
      correctIndex: 1,
      explanation: '¡Exacto! Entre x1=1 y x2=4 hay 4 - 1 = 3 unidades: las celdas 1, 2 y 3 (sin incluir el borde 4).',
    },
    {
      question: 'En el Ejemplo 4, el cuadro pequeño (3,3)-(6,6) está completamente dentro del grande (2,2)-(7,7). ¿Aporta algo al perímetro exterior?',
      options: [
        'Sí, suma 12.',
        'No, queda totalmente cubierto y el perímetro sigue siendo 20 (el del cuadro exterior).',
        'Se resta 12.',
      ],
      correctIndex: 1,
      explanation: 'Correcto: si pintamos una cuadrícula booleana de 100x100, el cuadro interior no cambia ni una sola celda exterior.',
    },
    {
      question: 'Si N = 0 (cero cuadros en la pared), ¿cuál es el perímetro?',
      options: ['0', '4', 'No está definido.'],
      correctIndex: 0,
      explanation: '¡Bien! Con 0 cuadros no hay superficie ocupada, así que el perímetro es 0.',
    },
  ],

  designPrompts: [
    {
      id: 'd-grid',
      label: '¿Cómo representas la pared como celdas discretas de 1x1?',
      hint: 'Las coordenadas van de 0 a 99, así que los cuadrados unitarios tienen índices x de 0 a 98 e y de 0 a 98: una matriz booleana pared[100][100] inicializada a False.',
    },
    {
      id: 'd-paint',
      label: '¿Qué rango de celdas marcas como True para un cuadro (x1, y1, x2, y2)?',
      hint: 'for x in range(x1, x2) y for y in range(y1, y2) -> pared[x][y] = True.',
    },
    {
      id: 'd-perim',
      label: '¿Cómo cuentas el perímetro a partir de las celdas True?',
      hint: 'Cada celda True tiene 4 lados; suma 1 al perímetro por cada vecino ortogonal (x+dx, y+dy) que esté fuera de límites o sea False.',
    },
  ],

  pseudocodePlaceholder: `1. Crear matriz booleana 100x100 llena de False
2. Leer N; para cada cuadro leer x1, y1, x2, y2
3. Marcar como True todas las celdas x in range(x1, x2), y in range(y1, y2)
4. Recorrer todas las celdas True de la matriz:
   - Para cada uno de sus 4 lados ortogonales:
     si el vecino está fuera o es False -> sumar 1 al perímetro
5. Imprimir perímetro`,

  starterCode: `n = int(input())

# Crea la cuadrícula 100x100 de celdas en False
pared = []
for i in range(100):
    pared.append([False] * 100)

# Lee los N rectángulos, márcalos en la cuadrícula y cuenta los bordes exteriores
`,

  defaultStdin: '4\n2 3 5 8\n4 6 10 12\n9 5 13 9\n7 2 11 4',

  hints: [
    {
      level: 1,
      title: 'Pista 1 · Orientación',
      bodyHtml:
        'Calcular intersecciones geométricas con fórmulas cuando se solapan 3 o más rectángulos se vuelve muy complejo. Como las coordenadas son enteras entre <code>0</code> y <code>99</code>, ¡puedes dibujar los cuadros en una cuadrícula booleana 100&times;100!',
    },
    {
      level: 2,
      title: 'Pista 2 · Estrategia',
      bodyHtml:
        'Para cada cuadro <code>x1, y1, x2, y2</code>, marca <code>pared[x][y] = True</code> para todo <code>x</code> en <code>range(x1, x2)</code> e <code>y</code> en <code>range(y1, y2)</code>. Ojo: <code>range(x1, x2)</code> excluye <code>x2</code> automáticamente, justo lo que necesitamos para celdas unitarias.',
    },
    {
      level: 3,
      title: 'Pista 3 · Descomposición',
      bodyHtml:
        'Una vez marcados todos los cuadros, recorre cada celda <code>(x, y)</code>. Si <code>pared[x][y]</code> es <code>True</code>, mira sus 4 lados ortogonales <code>(x - 1, y)</code>, <code>(x + 1, y)</code>, <code>(x, y - 1)</code>, <code>(x, y + 1)</code>.',
    },
    {
      level: 4,
      title: 'Pista 4 · Ayuda técnica',
      bodyHtml:
        'Un lado de la celda <code>(x, y)</code> forma parte del perímetro exterior si y solo si el vecino en esa dirección está fuera de la matriz (<code>nx &lt; 0 or nx &gt;= 100 or ny &lt; 0 or ny &gt;= 100</code>) o tiene valor <code>False</code>.',
    },
    {
      level: 5,
      title: 'Pista 5 · Último empujón',
      bodyHtml: `
        Completa el conteo de bordes:
        <pre><code>perimetro = 0
direcciones = [(-1, 0), (1, 0), (0, -1), (0, 1)]
for x in range(100):
    for y in range(100):
        if pared[x][y]:
            for dx, dy in direcciones:
                nx = x + dx
                ny = y + dy
                if nx < 0 or nx >= 100 or ny < 0 or ny >= 100 or not pared[nx][ny]:
                    perimetro = perimetro + ___
print(perimetro)</code></pre>
      `,
    },
  ],

  referenceSolution: {
    title: 'Posible solución comentada (nivel 1.º de Bachillerato)',
    conceptsUsed: [
      'Modelado geométrico discreto en matriz 2D booleana (100x100)',
      'Bucles anidados con range(x1, x2) para celdas unitarias',
      'Conteo de fronteras mediante 4 direcciones ortogonales',
    ],
    code: `pared = []
for _ in range(100):
    pared.append([False] * 100)

n = int(input())
for _ in range(n):
    partes = input().split()
    x1 = int(partes[0])
    y1 = int(partes[1])
    x2 = int(partes[2])
    y2 = int(partes[3])

    for x in range(x1, x2):
        for y in range(y1, y2):
            pared[x][y] = True

perimetro = 0
direcciones = [(-1, 0), (1, 0), (0, -1), (0, 1)]

for x in range(100):
    for y in range(100):
        if pared[x][y]:
            for dx, dy in direcciones:
                nx = x + dx
                ny = y + dy
                if nx < 0 or nx >= 100 or ny < 0 or ny >= 100 or not pared[nx][ny]:
                    perimetro = perimetro + 1

print(perimetro)`,
    explanationHtml: `
      <ul>
        <li><strong>Por qué funciona siempre:</strong> cualquier unión, solapamiento parcial o anidamiento de rectángulos queda unificado en una sola figura de celdas <code>True</code>.</li>
        <li><strong>Límite exacto:</strong> <code>range(x1, x2)</code> marca exactamente <code>x2 - x1</code> celdas de ancho sin pasarse en 1 unidad.</li>
        <li><strong>Bordes en x=0 o x=99:</strong> comprobar <code>nx &lt; 0 or nx &gt;= 100</code> asegura que un cuadro pegado al borde de la pared cuente correctamente ese lado.</li>
      </ul>
    `,
  },

  tests: [
    {
      id: 'r13-ej1',
      name: 'Ejemplo 1 oficial · 4 cuadros superpuestos',
      category: 'Enunciado',
      visible: true,
      input: '4\n2 3 5 8\n4 6 10 12\n9 5 13 9\n7 2 11 4',
      expected: '54',
    },
    {
      id: 'r13-ej2',
      name: 'Ejemplo 2 oficial · Sin superposición',
      category: 'Enunciado',
      visible: true,
      input: '2\n1 1 4 4\n5 5 8 8',
      expected: '24',
    },
    {
      id: 'r13-ej3',
      name: 'Ejemplo 3 oficial · Superposición parcial',
      category: 'Enunciado',
      visible: true,
      input: '2\n1 1 5 5\n3 3 8 8',
      expected: '28',
    },
    {
      id: 'r13-ej4',
      name: 'Ejemplo 4 oficial · Rectángulos anidados',
      category: 'Enunciado',
      visible: true,
      input: '2\n2 2 7 7\n3 3 6 6',
      expected: '20',
    },
    {
      id: 'r13-cero',
      name: 'Caso límite · N = 0 (pared vacía)',
      category: 'Casos límite',
      visible: true,
      input: '0',
      expected: '0',
    },
    {
      id: 'r13-oculta',
      name: 'Prueba oculta · Cuadros pegados tocándose en borde (0..99)',
      category: 'Oculta',
      visible: false,
      input: '2\n0 0 2 2\n2 0 4 2',
      expected: '12',
    },
  ],

  diagnoseFailure(testResult) {
    if (!testResult.ok) return testResult.friendlyError;
    return 'Comprueba que usas range(x1, x2) (sin incluir x2), que tratas N = 0 devolviendo 0, y que revisas los 4 vecinos ortogonales sin salirte de 0..99.';
  },

  reflectionConceptOptions: [
    'Matriz 2D booleana (100x100)',
    'Modelado discreto de rectángulos con range(x1, x2)',
    'Recorrido de 4 vecinos ortogonales',
    'Control de límites de tablero',
  ],

  reflectionQuestions: [
    { id: 'hardest', label: '¿Qué parte te resultó más difícil al plantear el problema?' },
    { id: 'bug', label: '¿Tuviste algún error al usar range(x1, x2 + 1) en lugar de range(x1, x2)?' },
    { id: 'alternative', label: '¿Cómo habría sido intentar resolverlo solo con fórmulas matemáticas?' },
    { id: 'efficiency', label: '¿Hasta qué rango de coordenadas seguiría siendo viable usar una matriz booleana?' },
  ],
};
