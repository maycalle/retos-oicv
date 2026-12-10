/* Concepto nuevo 7: Tuplas y ordenación estable por criterio */

export const tuplasOrdenacion = {
  id: 'tuplas-ordenacion',
  kind: 'new',
  order: 7,
  title: 'Tuplas y ordenación estable por criterio',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Una <strong>tupla</strong> es una secuencia parecida a una lista pero escrita entre paréntesis <code>(a, b)</code> que no se modifica después de crearla. Es muy práctica para emparejar datos relacionados, como <code>(nombre, puntos)</code> o <code>(fila, columna)</code>.</p>
        <p>Además, en Python <code>.sort()</code> es un algoritmo <strong>estable</strong>: cuando dos elementos empatan según el criterio de ordenación, conserva automáticamente el orden relativo en el que estaban originalmente.</p>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <p>Cuando necesitas ordenar clasificaciones o rankings por puntuación descendente respetando el orden de llegada en caso de empate, o comparar pares de datos (por ejemplo, <code>(año, texto_romano)</code>).</p>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Para ordenar una lista de tuplas por su segundo elemento (la puntuación), definimos una pequeña función auxiliar con <code>def</code> y se la pasamos al parámetro <code>key</code> de <code>.sort()</code>:</p>
      `,
      codeExample: `def obtener_puntos(pareja):
    return pareja[1]

ranking = [("Ana", 10), ("Luis", 15), ("Eva", 10)]
ranking.sort(key=obtener_puntos, reverse=True)

# Resultado: [("Luis", 15), ("Ana", 10), ("Eva", 10)]
# Observa que Ana sigue delante de Eva porque empataron a 10`,
    },
    {
      heading: '4. Ejemplo sencillo explicado',
      bodyHtml: `
        <p>Si tenemos tuplas <code>(nombre, edad)</code> y queremos ordenarlas de menor a mayor edad, definimos <code>def edad_de(persona): return persona[1]</code> y llamamos a <code>personas.sort(key=edad_de)</code>. Después desempaquetamos cada tupla en un bucle <code>for nombre, edad in personas:</code>.</p>
      `,
      codeExample: `def edad_de(persona):
    return persona[1]

personas = [("Carlos", 17), ("Marta", 16), ("Sofía", 16)]
personas.sort(key=edad_de)

for nombre, edad in personas:
    print(nombre, edad)`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Ranking estable',
    promptHtml: `
      <p>Lee un entero <code>n</code> seguido de <code>n</code> líneas con un nombre y una puntuación entera (ej. <code>Ana 12</code>).</p>
      <p>Imprime la clasificación ordenada de <strong>mayor a menor</strong> puntuación (<code>nombre puntuacion</code> en cada línea). En caso de empate, respeta el orden en el que aparecieron en la entrada.</p>
    `,
    starterCode: `def sacar_puntos(item):
    return item[1]

n = int(input())
jugadores = []
for i in range(n):
    partes = input().split()
    jugadores.append((partes[0], int(partes[1])))

# Ordena usando .sort(key=..., reverse=True) e imprime cada pareja
`,
    defaultStdin: '3\nAna 10\nLuis 15\nEva 10',
    tests: [
      { id: 'to1', name: 'Clasificación con empate', input: '3\nAna 10\nLuis 15\nEva 10', expected: 'Luis 15\nAna 10\nEva 10', visible: true },
      { id: 'to2', name: 'Todos empatados', input: '3\nUno 5\nDos 5\nTres 5', expected: 'Uno 5\nDos 5\nTres 5', visible: true },
      { id: 'to3', name: 'Puntuaciones negativas', input: '2\nB -1\nA 3', expected: 'A 3\nB -1', visible: true },
    ],
  },
};
