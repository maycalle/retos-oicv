/* Concepto nuevo 9: Matrices 2D (listas de listas), subbloques y vecindad ortogonal */

export const matrices2d = {
  id: 'matrices-2d',
  kind: 'new',
  order: 9,
  title: 'Matrices 2D, subbloques y vecindad ortogonal',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Una <strong>matriz 2D</strong> es una tabla de filas y columnas. En Python se representa como una <strong>lista de listas</strong>, donde cada elemento de la lista principal es una fila.</p>
        <p>Para acceder a la casilla de la fila <code>f</code> y columna <code>c</code> escribimos <code>matriz[f][c]</code> (empezando a numerar desde <code>0</code>).</p>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <ul>
          <li>Tableros de juegos, cuadrículas de mapas, bosques o sudokus.</li>
          <li>Comprobar qué casillas están conectadas arriba, abajo, izquierda y derecha (<strong>vecindad ortogonal</strong>).</li>
        </ul>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Crear una matriz de <code>filas</code> × <code>cols</code> llena de ceros y recorrer los 4 vecinos ortogonales de <code>(f, c)</code>:</p>
      `,
      codeExample: `filas = 3
cols = 4
tablero = []
for f in range(filas):
    tablero.append([0] * cols)

# Direcciones ortogonales: arriba, abajo, izquierda, derecha
direcciones = [(-1, 0), (1, 0), (0, -1), (0, 1)]
for df, dc in direcciones:
    nf = f + df
    nc = c + dc
    if 0 <= nf < filas and 0 <= nc < cols:
        # La casilla (nf, nc) está dentro del tablero
        pass`,
    },
    {
      heading: '4. Ejemplo sencillo explicado: Subbloques 3x3',
      bodyHtml: `
        <p>Si una cuadrícula de 9×9 se divide en bloques de 3×3, ¿en qué esquina superior izquierda empieza el bloque de la celda <code>(f, c)</code>? Basta con usar la división entera: <code>inicio_f = (f // 3) * 3</code> e <code>inicio_c = (c // 3) * 3</code>.</p>
      `,
      codeExample: `# Para la celda (f=4, c=7), su bloque 3x3 empieza en (3, 6)
inicio_f = (4 // 3) * 3
inicio_c = (7 // 3) * 3
for df in range(3):
    for dc in range(3):
        print(inicio_f + df, inicio_c + dc)`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Vecinos ortogonales activos',
    promptHtml: `
      <p>Lee dos enteros <code>N</code> y <code>M</code> en la primera línea, seguidos de <code>N</code> líneas con <code>M</code> enteros (<code>0</code> o <code>1</code>) separados por espacios.</p>
      <p>Cuenta e imprime cuántas celdas que valen <code>1</code> tienen <strong>al menos un vecino ortogonal</strong> (arriba, abajo, izquierda o derecha) que también valga <code>1</code>.</p>
    `,
    starterCode: `primera = input().split()
n = int(primera[0])
m = int(primera[1])

matriz = []
for f in range(n):
    fila = []
    for x in input().split():
        fila.append(int(x))
    matriz.append(fila)

# Recorre cada (f, c) con valor 1 y comprueba sus 4 vecinos dentro de los límites
`,
    defaultStdin: '3 3\n1 1 0\n0 0 0\n0 1 0',
    tests: [
      { id: 'm1', name: 'Dos unos juntos y uno aislado', input: '3 3\n1 1 0\n0 0 0\n0 1 0', expected: '2', visible: true },
      { id: 'm2', name: 'Solo diagonal (no cuenta)', input: '2 2\n1 0\n0 1', expected: '0', visible: true },
      { id: 'm3', name: 'Bloque completo 2x2', input: '2 2\n1 1\n1 1', expected: '4', visible: true },
    ],
  },
};
