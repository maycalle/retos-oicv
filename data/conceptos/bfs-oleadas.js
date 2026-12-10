/* Concepto nuevo 10: Propagación por oleadas (BFS por capas) y estados de recorrido */

export const bfsOleadas = {
  id: 'bfs-oleadas',
  kind: 'new',
  order: 10,
  title: 'Propagación por oleadas (BFS) y estados de recorrido',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Cuando algo se expande paso a paso en una cuadrícula (como agua, un incendio o una onda expansiva), cada paso avanza exactamente <strong>una casilla</strong> desde las casillas activas en el paso anterior.</p>
        <p>A este avance por capas se le llama <strong>recorrido en anchura por oleadas (BFS)</strong>: guardamos las casillas recién alcanzadas en una lista <code>frontera</code> y, en cada iteración, solo miramos sus vecinos libres para formar la <code>nueva_frontera</code>.</p>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <ul>
          <li>Para simular propagaciones durante exactamente <code>K</code> pasos sin que un cambio se propague varias casillas en el mismo turno.</li>
          <li>Para saber a qué distancia mínima está cada casilla desde el origen.</li>
          <li>Combinado con una dirección <code>(df, dc)</code>, permite recorrer tableros siguiendo flechas y recordar el estado completo <code>(fila, col, df, dc)</code>.</li>
        </ul>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Estructura clásica de una oleada sobre una matriz <code>mapa</code>:</p>
      `,
      codeExample: `frontera = [(f_inicio, c_inicio)]
direcciones = [(-1, 0), (1, 0), (0, -1), (0, 1)]

for paso in range(k):
    nueva_frontera = []
    for f, c in frontera:
        for df, dc in direcciones:
            nf = f + df
            nc = c + dc
            if 0 <= nf < n and 0 <= nc < m and mapa[nf][nc] == ".":
                mapa[nf][nc] = "X"
                nueva_frontera.append((nf, nc))
    frontera = nueva_frontera
    if len(frontera) == 0:
        break`,
    },
    {
      heading: '4. Ejemplo sencillo explicado',
      bodyHtml: `
        <p>Observa un detalle clave: <strong>marcamos la casilla como visitada (<code>"X"</code>) en cuanto la metemos en <code>nueva_frontera</code></strong>, no después. Así evitamos que dos casillas vecinas metan el mismo objetivo dos veces en la misma oleada.</p>
      `,
      codeExample: `# Si hay 2 orígenes en frontera, marcar al instante evita duplicados
# y mantiene el algoritmo rápido incluso en mapas 100x100.`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Expansión de 2 pasos',
    promptHtml: `
      <p>Lee <code>N</code> y <code>M</code> en la primera línea y <code>N</code> filas de longitud <code>M</code> con <code>S</code> (origen, hay exactamente uno), <code>.</code> (casilla libre) y <code>#</code> (muro).</p>
      <p>Usando propagación por oleadas desde <code>S</code> durante un máximo de <strong>2 pasos</strong> ortogonales (sin atravesar <code>#</code>), imprime cuántas casillas <code>.</code> han sido alcanzadas.</p>
    `,
    starterCode: `primera = input().split()
n = int(primera[0])
m = int(primera[1])

mapa = []
frontera = []
for f in range(n):
    fila = list(input().strip())
    for c in range(m):
        if fila[c] == "S":
            frontera.append((f, c))
    mapa.append(fila)

# Propaga 2 pasos marcando las '.' alcanzadas y cuéntalas
`,
    defaultStdin: '3 4\nS.#.\n....\n.#..',
    tests: [
      { id: 'bfs1', name: 'Mapa con muros', input: '3 4\nS.#.\n....\n.#..', expected: '4', visible: true },
      { id: 'bfs2', name: 'Origen encerrado', input: '3 3\n.#.\n#S#\n.#.', expected: '0', visible: true },
      { id: 'bfs3', name: 'Sin muros alrededor', input: '3 3\n...\n.S.\n...', expected: '8', visible: true },
    ],
  },
};
