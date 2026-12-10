/* Concepto nuevo 3: Primalidad eficiente hasta raíz cuadrada y Criba de Eratóstenes */

export const primalidadCriba = {
  id: 'primalidad-criba',
  kind: 'new',
  order: 3,
  title: 'Primalidad eficiente hasta raíz cuadrada y Criba',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Comprobar si un número <code>n</code> es primo probando todos los divisores desde <code>2</code> hasta <code>n - 1</code> funciona para números pequeños, pero es demasiado lento cuando <code>n</code> es grande o cuando hay que comprobar miles de números.</p>
        <p>Existen dos mejoras fundamentales:</p>
        <ul>
          <li><strong>Probar solo hasta &radic;n:</strong> si <code>n</code> tiene algún divisor mayor que su raíz cuadrada, obligatoriamente tiene otro menor o igual que su raíz cuadrada.</li>
          <li><strong>Criba de Eratóstenes:</strong> si necesitamos saber qué números son primos hasta un límite grande (como <code>100 000</code>), tachamos de golpe los múltiplos de cada primo en una lista booleana.</li>
        </ul>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <p>Cuando un reto pide comprobar muchos números (por ejemplo <code>t &le; 1000</code> casos), generar secuencias de primos seguidos o verificar primos de hasta millones.</p>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Para comprobar un solo número sin usar ninguna librería externa, usamos <code>d * d &lt;= n</code> dentro de un <code>while</code>:</p>
      `,
      codeExample: `def es_primo(n):
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d = d + 2
    return True`,
    },
    {
      heading: '4. Ejemplo sencillo explicado: La Criba de Eratóstenes',
      bodyHtml: `
        <p>Si queremos conocer todos los primos hasta <code>limite</code>, creamos una lista <code>primo</code> de tamaño <code>limite + 1</code> llena de <code>True</code>. Marcamos <code>0</code> y <code>1</code> como <code>False</code>, y para cada <code>p</code> primo desde <code>2</code> mientras <code>p * p &lt;= limite</code>, tachamos todos sus múltiplos empezando en <code>p * p</code>:</p>
      `,
      codeExample: `limite = 20
primo = [True] * (limite + 1)
primo[0] = False
primo[1] = False

p = 2
while p * p <= limite:
    if primo[p]:
        mult = p * p
        while mult <= limite:
            primo[mult] = False
            mult = mult + p
    p = p + 1`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Contar primos hasta N',
    promptHtml: `
      <p>Lee un entero <code>n</code> (<code>1 &le; n &le; 10000</code>) e imprime cuántos números primos existen entre <code>1</code> y <code>n</code> (ambos incluidos).</p>
      <p>Ejemplo: si <code>n = 10</code>, los primos son 2, 3, 5 y 7, así que la salida es <code>4</code>.</p>
    `,
    starterCode: `def es_primo(x):
    if x < 2:
        return False
    # Completa la comprobación eficiente hasta raíz cuadrada
    return True

n = int(input())
contador = 0
for num in range(2, n + 1):
    if es_primo(num):
        contador = contador + 1
print(contador)
`,
    defaultStdin: '10',
    tests: [
      { id: 'pc1', name: 'Primos hasta 10', input: '10', expected: '4', visible: true },
      { id: 'pc2', name: 'Caso límite n = 1', input: '1', expected: '0', visible: true },
      { id: 'pc3', name: 'Primos hasta 100', input: '100', expected: '25', visible: true },
    ],
  },
};
