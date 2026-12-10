/* Concepto nuevo 5: Aritmética modular circular con % */

export const aritmeticaModularCircular = {
  id: 'aritmetica-modular-circular',
  kind: 'new',
  order: 5,
  title: 'Aritmética modular circular con %',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Cuando recorremos una lista cuyos extremos están conectados en círculo (como los días de la semana, un turno de jugadores o las letras del abecedario), llegar al final significa volver a empezar por la posición <code>0</code>.</p>
        <p>El operador módulo (<code>%</code>) nos permite dar vueltas automáticamente sin salirnos nunca de los índices válidos.</p>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <ul>
          <li>Turnos rotativos entre <code>J</code> jugadores: <code>turno = (turno + 1) % J</code>.</li>
          <li>Listas circulares donde avanzamos <code>n</code> pasos (incluso si <code>n</code> es mayor que el tamaño actual de la lista).</li>
          <li>Cifrados por desplazamiento o listas de elementos que se van eliminando.</li>
        </ul>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Si estamos en el índice <code>pos</code> de una lista de tamaño <code>len(lista)</code> y queremos avanzar <code>salto</code> posiciones:</p>
        <pre><code>nueva_pos = (pos + salto) % len(lista)</code></pre>
        <p>Si además eliminamos el elemento elegido con <code>.pop(pos)</code>, el elemento siguiente pasa a ocupar la propia posición <code>pos</code> (excepto si era el último, en cuyo caso <code>pos % len(lista)</code> vuelve a <code>0</code>). Por eso al contar <code>n</code> elementos desde donde paramos, el nuevo índice es <code>(pos + n - 1) % len(lista)</code>.</p>
      `,
      codeExample: `jugadores = ["Ana", "Luis", "Eva"]
turno = 0
for carta in range(5):
    print("Juega:", jugadores[turno])
    turno = (turno + 1) % len(jugadores)
# Imprime: Ana, Luis, Eva, Ana, Luis`,
    },
    {
      heading: '4. Ejemplo sencillo explicado',
      bodyHtml: `
        <p>En un reloj de 12 horas (<code>0..11</code>), si son las <code>10</code> y pasan <code>5</code> horas, <code>10 + 5 = 15</code> se pasa de 12. Aplicando <code>(10 + 5) % 12</code> obtenemos exactamente las <code>3</code>.</p>
      `,
      codeExample: `hora_actual = 10
horas_despues = 5
hora_final = (hora_actual + horas_despues) % 12
print(hora_final)  # 3`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Días de la semana circulares',
    promptHtml: `
      <p>Dada la lista <code>dias = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"]</code>, lee un nombre de día inicial (en minúsculas y sin tildes) en la primera línea y un entero <code>k</code> (<code>k &ge; 0</code>) en la segunda línea.</p>
      <p>Imprime qué día de la semana será tras avanzar exactamente <code>k</code> días.</p>
      <p>Ejemplo: si empieza en <code>viernes</code> y <code>k = 4</code>, la salida debe ser <code>martes</code>.</p>
    `,
    starterCode: `dias = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"]
inicio = input().strip()
k = int(input())

# Busca la posición inicial con .index() y calcula el índice circular con %
`,
    defaultStdin: 'viernes\n4',
    tests: [
      { id: 'am1', name: 'Salto que da la vuelta (viernes + 4)', input: 'viernes\n4', expected: 'martes', visible: true },
      { id: 'am2', name: 'Salto mayor que 7 (lunes + 15)', input: 'lunes\n15', expected: 'martes', visible: true },
      { id: 'am3', name: 'Salto 0 (domingo + 0)', input: 'domingo\n0', expected: 'domingo', visible: true },
    ],
  },
};
