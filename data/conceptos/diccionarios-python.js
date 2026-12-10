/* Concepto nuevo 4: Diccionarios (dict) */

export const diccionariosPython = {
  id: 'diccionarios-python',
  kind: 'new',
  order: 4,
  title: 'Diccionarios (dict)',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Un <strong>diccionario</strong> (<code>dict</code>) es una estructura de datos que almacena pares <strong>clave → valor</strong>. A diferencia de una lista, donde accedes mediante una posición numérica (<code>lista[0]</code>), en un diccionario accedes directamente por el nombre de la clave (<code>puntos["oro"]</code>).</p>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <ul>
          <li>Cuando necesitas traducir símbolos o palabras a valores numéricos (por ejemplo, letras a puntuaciones o etiquetas a categorías).</li>
          <li>Cuando los identificadores no son consecutivos o vienen desordenados (por ejemplo, guardar los datos de distintos días o estaciones medidoras).</li>
        </ul>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Los diccionarios se escriben entre llaves <code>{ }</code> separando cada clave y su valor con dos puntos <code>:</code>.</p>
      `,
      codeExample: `# Crear un diccionario con valores iniciales
precios = {"cafe": 1.5, "te": 1.2, "zumo": 2.0}

# Consultar un valor por su clave
print(precios["cafe"])      # 1.5

# Añadir o actualizar una clave
precios["tostada"] = 2.5

# Comprobar si existe una clave antes de leerla
if "leche" in precios:
    print(precios["leche"])`,
    },
    {
      heading: '4. Ejemplo sencillo explicado',
      bodyHtml: `
        <p>Supongamos un juego donde cada letra vale ciertos puntos (<code>"A": 1</code>, <code>"B": 3</code>, <code>"Z": 10</code>). Usando un diccionario calculamos el total de una palabra en un bucle sin tener que encadenar decenas de <code>if/elif</code>:</p>
      `,
      codeExample: `valor_letra = {"A": 1, "B": 3, "C": 3, "Z": 10}
palabra = "BAZ"
total = 0

for letra in palabra:
    total = total + valor_letra[letra]

print(total)  # 3 + 1 + 10 = 14`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Marcador de fichas',
    promptHtml: `
      <p>En un juego de mesa, las fichas tienen estos valores: <code>"rojo": 5</code>, <code>"azul": 3</code>, <code>"verde": 2</code>, <code>"amarillo": 1</code>.</p>
      <p>Lee una línea con varios nombres de colores separados por espacios e imprime la suma total de puntos.</p>
      <p>Ejemplo: <code>rojo azul rojo</code> → <code>13</code>.</p>
    `,
    starterCode: `puntos = {
    "rojo": 5,
    "azul": 3,
    "verde": 2,
    "amarillo": 1,
}

fichas = input().split()
# Recorre las fichas y suma su puntuación usando el diccionario
`,
    defaultStdin: 'rojo azul rojo',
    tests: [
      { id: 'dp1', name: 'Tres fichas', input: 'rojo azul rojo', expected: '13', visible: true },
      { id: 'dp2', name: 'Todos los colores', input: 'amarillo verde azul rojo', expected: '11', visible: true },
      { id: 'dp3', name: 'Una ficha', input: 'verde', expected: '2', visible: true },
    ],
  },
};
