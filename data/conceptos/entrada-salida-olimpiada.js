/* Concepto nuevo 1: Patrones de entrada y salida en Olimpiada Informática */

export const entradaSalidaOlimpiada = {
  id: 'entrada-salida-olimpiada',
  kind: 'new',
  order: 1,
  title: 'Patrones de entrada y salida de Olimpiada',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Cuando resuelves un reto de Olimpiada Informática, quien prueba tu código no es una persona sentada al teclado, sino un <strong>juez automático</strong>.</p>
        <p>El juez envía los datos de prueba por la entrada estándar (como si los escribiera muy rápido) y compara carácter a carácter lo que imprime tu programa con la salida esperada.</p>
        <p>Por eso hay dos reglas de oro:</p>
        <ul>
          <li><strong>No escribas mensajes dentro de <code>input()</code>:</strong> escribe <code>input()</code> vacío, nunca <code>input("Introduce t: ")</code>. Si pones un mensaje, ese texto se imprimirá en la salida y el juez dará la respuesta por incorrecta.</li>
          <li><strong>Imprime solo lo que pide el enunciado:</strong> nada de frases como <code>"El resultado es:"</code> si el formato pide solo un número o palabra.</li>
        </ul>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <p>Prácticamente en todos los problemas de Olimpiada necesitarás leer:</p>
        <ul>
          <li>Un número inicial <code>t</code> que indica cuántos casos de prueba vienen a continuación.</li>
          <li>Varios números en una misma línea separados por espacios (por ejemplo: <code>3 8</code> o <code>1 3 4 2</code>).</li>
        </ul>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Para leer <code>t</code> casos donde cada línea trae varios enteros:</p>
        <ol>
          <li>Leemos la primera línea con <code>t = int(input())</code>.</li>
          <li>Repetimos <code>t</code> veces con <code>for i in range(t):</code>.</li>
          <li>En cada vuelta, leemos la línea y la troceamos con <code>partes = input().split()</code>.</li>
          <li>Convertimos cada trozo necesario a entero con <code>int(partes[0])</code>, <code>int(partes[1])</code>, etc.</li>
        </ol>
      `,
      codeExample: `t = int(input())

for i in range(t):
    partes = input().split()
    a = int(partes[0])
    b = int(partes[1])
    # Ya podemos operar con los enteros a y b`,
    },
    {
      heading: '4. Ejemplo sencillo explicado',
      bodyHtml: `
        <p>Imagina que queremos calcular el área de varios rectángulos. La primera línea trae cuántos rectángulos hay (<code>t</code>) y cada una de las <code>t</code> líneas siguientes trae el ancho y el alto separados por un espacio.</p>
        <p>Si la entrada es:</p>
        <pre><code>2
3 5
10 4</code></pre>
        <p>Nuestro programa lee primero <code>t = 2</code>, da 2 vueltas al bucle, separa cada línea en <code>partes[0]</code> y <code>partes[1]</code>, los convierte con <code>int()</code> e imprime únicamente cada área en su línea (<code>15</code> y <code>40</code>).</p>
      `,
      codeExample: `t = int(input())

for i in range(t):
    partes = input().split()
    ancho = int(partes[0])
    alto = int(partes[1])
    area = ancho * alto
    print(area)`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Sumas por parejas',
    promptHtml: `
      <p>Escribe un programa que lea un entero <code>t</code> en la primera línea y, a continuación, lea <code>t</code> líneas con dos enteros <code>a</code> y <code>b</code> separados por un espacio.</p>
      <p>Para cada pareja, imprime una línea con el resultado de <code>a + b</code>.</p>
      <p>Ejemplo de entrada:</p>
      <pre><code>3
4 7
10 25
0 5</code></pre>
      <p>Salida esperada:</p>
      <pre><code>11
35
5</code></pre>
    `,
    starterCode: `# 1. Lee el número de casos t
t = int(input())

# 2. Haz un bucle for de t vueltas, separa cada línea con .split() e imprime a + b
`,
    defaultStdin: '3\n4 7\n10 25\n0 5',
    tests: [
      {
        id: 'es1',
        name: 'Ejemplo de 3 parejas',
        input: '3\n4 7\n10 25\n0 5',
        expected: '11\n35\n5',
        visible: true,
      },
      {
        id: 'es2',
        name: 'Un único caso con negativos',
        input: '1\n-3 8',
        expected: '5',
        visible: true,
      },
      {
        id: 'es3',
        name: 'Caso límite: t = 0 (sin casos)',
        input: '0',
        expected: '',
        visible: true,
      },
    ],
  },
};
