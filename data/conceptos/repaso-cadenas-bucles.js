/* Repaso de contenidos ya trabajados en clase (Temas 2, 5 y 7) para el Reto 1 */

export const repasoCadenasBucles = {
  id: 'repaso-cadenas-bucles',
  kind: 'review',
  title: 'Repaso rápido: cadenas (* y +), print() y bucles for',
  sourceUnits: 'Basado en Tema 2 (Operaciones con texto), Tema 5 (Bucles for) y Tema 7 (Cadenas)',
  sections: [
    {
      heading: '1. Repetir y unir texto sin espacios',
      bodyHtml: `
        <p>En el <strong>Tema 2</strong> viste que Python permite operar con cadenas de texto usando <code>*</code> para repetir y <code>+</code> para juntar fragmentos (concatenar).</p>
        <ul>
          <li><code>"A" * 3</code> produce <code>"AAA"</code>.</li>
          <li><strong>Caso especial importante:</strong> si multiplicas una cadena por <code>0</code>, el resultado es una cadena vacía (<code>""</code>). Por ejemplo, <code>"B" * 0</code> da <code>""</code>, ¡no da error!</li>
          <li>Si usas <code>print(a, b)</code> con <strong>comas</strong>, Python inserta automáticamente un espacio entre <code>a</code> y <code>b</code>. Si necesitas las partes pegadas sin espacios, debes unirlas primero con <code>+</code>: <code>print(a + b)</code>.</li>
        </ul>
      `,
      codeExample: `parte1 = "O" * 2
parte2 = "I" * 0
parte3 = "C" * 3

# Con comas: mete espacios entre cada parte (incluyendo la cadena vacía)
print(parte1, parte2, parte3)   # Imprime: OO  CCC

# Con + : junta todo sin ningún espacio
print(parte1 + parte2 + parte3) # Imprime: OOCC`
        .replace('OOCC', 'OOCCC'),
    },
    {
      heading: '2. Repetir una tarea t veces con for y range()',
      bodyHtml: `
        <p>En el <strong>Tema 5</strong> aprendiste el bucle <code>for</code> para repetir un bloque un número conocido de veces:</p>
        <ul>
          <li>Si <code>t</code> vale <code>4</code>, <code>for i in range(t):</code> ejecuta el bloque interior 4 veces.</li>
          <li>Si <code>t</code> vale <code>0</code>, <code>range(0)</code> está vacío: el bucle simplemente no se ejecuta ninguna vez y no falla.</li>
        </ul>
      `,
      codeExample: `t = int(input())
for i in range(t):
    nombre = input()
    print("Hola " + nombre)`,
    },
    {
      heading: '3. Separar palabras o números de una misma línea con .split()',
      bodyHtml: `
        <p>En los <strong>Temas 4 y 7</strong> viste que <code>input()</code> lee la línea completa como un único texto, y que <code>.split()</code> la corta por los espacios en una lista de textos.</p>
        <p>Como cada elemento de esa lista sigue siendo texto, debemos pasarlo por <code>int(...)</code> cuando queramos hacer operaciones numéricas con él.</p>
      `,
      codeExample: `linea = input()          # Por ejemplo el usuario escribe: "3 5"
partes = linea.split()   # partes vale ["3", "5"]
primero = int(partes[0]) # 3 (entero)
segundo = int(partes[1]) # 5 (entero)
print(primero * 2 + segundo)`,
    },
  ],
  exercise: {
    title: 'Mini-ejercicio de repaso: Barra de progreso',
    promptHtml: `
      <p>Escribe un programa que lea <strong>un número entero <code>n</code></strong> (entre <code>0</code> y <code>10</code>) y muestre por pantalla una barra de progreso de 10 caracteres formada por:</p>
      <ul>
        <li><code>n</code> veces el símbolo <code>#</code></li>
        <li>seguido de <code>10 - n</code> veces el símbolo <code>-</code></li>
      </ul>
      <p>Todo pegado en una sola línea, sin espacios ni mensajes extra en <code>input()</code>. Por ejemplo, si la entrada es <code>4</code>, la salida debe ser <code>####------</code>.</p>
    `,
    starterCode: `# Lee el entero n sin texto dentro de input()
n = int(input())

# Construye la barra usando * y + e imprímela
`,
    defaultStdin: '4',
    tests: [
      { id: 'r1', name: 'Progreso medio (n = 4)', input: '4', expected: '####------', visible: true },
      { id: 'r2', name: 'Barra vacía (n = 0)', input: '0', expected: '----------', visible: true },
      { id: 'r3', name: 'Barra llena (n = 10)', input: '10', expected: '##########', visible: true },
    ],
  },
};
