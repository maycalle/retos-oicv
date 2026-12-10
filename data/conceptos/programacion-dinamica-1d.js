/* Concepto nuevo 12: Introducción a la Programación Dinámica (Mochila 1D) */

export const programacionDinamica1d = {
  id: 'programacion-dinamica-1d',
  kind: 'new',
  order: 12,
  title: 'Introducción a la Programación Dinámica (Mochila 1D)',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>En problemas de optimización (maximizar un valor con una capacidad limitada), elegir siempre el objeto con mejor proporción valor/peso (estrategia <em>voraz</em>) puede dar un resultado incorrecto porque deja huecos desperdiciados.</p>
        <p>La <strong>Programación Dinámica 1D</strong> resuelve esto guardando en una lista <code>mejor[c]</code> cuál es el <strong>máximo valor posible</strong> para cada capacidad <code>c</code> desde <code>0</code> hasta la capacidad máxima <code>C</code>.</p>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <p>Cuando tienes varios tipos de objetos con un peso (o volumen) y un valor, puedes repetir cada tipo tantas veces como quieras, y debes llenar una capacidad <code>C</code> consiguiendo el mayor valor total posible.</p>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Si puedes usar cada objeto varias veces (mochila no acotada), recorremos cada objeto y actualizamos <code>mejor[c]</code> de izquierda a derecha desde <code>peso</code> hasta <code>C</code>:</p>
      `,
      codeExample: `mejor = [0] * (capacidad + 1)

for i in range(num_objetos):
    peso = pesos[i]
    valor = valores[i]
    for c in range(peso, capacidad + 1):
        candidato = mejor[c - peso] + valor
        if candidato > mejor[c]:
            mejor[c] = candidato

print(mejor[capacidad])`,
    },
    {
      heading: '4. Ejemplo sencillo explicado: Por qué falla el método voraz',
      bodyHtml: `
        <p>Imagina una mochila de capacidad <code>10</code> y dos objetos: A (peso <code>6</code>, valor <code>7</code>) y B (peso <code>5</code>, valor <code>5</code>). Aunque A tiene mejor ratio (<code>7/6 &gt; 5/5</code>), coger A deja 4 de hueco vacío (valor total <code>7</code>), mientras que coger dos unidades de B llena los <code>10</code> y consigue valor <code>10</code>. La tabla <code>mejor[c]</code> prueba ambas opciones y elige <code>10</code>.</p>
      `,
      codeExample: `# Para c = 10:
# Con A: mejor[10 - 6] + 7 = 0 + 7 = 7
# Con B: mejor[10 - 5] + 5 = 5 + 5 = 10  -> Gana 10`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Mejor combinación de barras',
    promptHtml: `
      <p>La primera línea trae <code>n</code> (número de tipos de barras) y <code>C</code> (capacidad máxima). Las siguientes <code>n</code> líneas traen dos enteros: <code>peso</code> y <code>valor</code> de cada tipo (puedes elegir tantas unidades de cada tipo como quieras).</p>
      <p>Calcula e imprime el máximo valor total que cabe sin superar <code>C</code>.</p>
    `,
    starterCode: `primera = input().split()
n = int(primera[0])
capacidad = int(primera[1])

pesos = []
valores = []
for i in range(n):
    p = input().split()
    pesos.append(int(p[0]))
    valores.append(int(p[1]))

mejor = [0] * (capacidad + 1)
# Rellena mejor[c] para cada tipo de barra e imprime mejor[capacidad]
`,
    defaultStdin: '2 10\n6 7\n5 5',
    tests: [
      { id: 'pd1', name: 'Caso donde voraz falla (2 objetos, C=10)', input: '2 10\n6 7\n5 5', expected: '10', visible: true },
      { id: 'pd2', name: 'Un solo objeto repetido', input: '1 11\n3 4', expected: '12', visible: true },
      { id: 'pd3', name: 'Capacidad insuficiente', input: '2 4\n5 10\n6 12', expected: '0', visible: true },
    ],
  },
};
