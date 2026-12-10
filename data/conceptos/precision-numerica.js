/* Concepto nuevo 2: Precisión numérica — truncado exacto vs redondeo */

export const precisionNumerica = {
  id: 'precision-numerica',
  kind: 'new',
  order: 2,
  title: 'Precisión numérica: truncado vs redondeo',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Cuando mostramos un número decimal con 2 decimales, hay dos operaciones distintas que a menudo se confunden:</p>
        <ul>
          <li><strong>Redondear:</strong> aproximar al valor más cercano. Por ejemplo, <code>8 / 3 = 2.6666...</code> redondeado a 2 decimales es <code>2.67</code>. Esto es lo que hacen <code>f"{x:.2f}"</code> y <code>round(x, 2)</code>.</li>
          <li><strong>Truncar:</strong> cortar directamente los decimales sobrantes sin sumar 1. Por ejemplo, <code>8 / 3 = 2.6666...</code> truncado a 2 decimales es <code>2.66</code>.</li>
        </ul>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <p>Muchos enunciados de Olimpiada especifican explícitamente si la salida debe ir <strong>truncada</strong> (como en estadísticas sanitarias o porcentajes exactos) o <strong>redondeada</strong> (como en medias suavizadas). Elegir mal uno u otro hace fallar pruebas aunque el cálculo matemático sea correcto.</p>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Para <strong>truncar exactamente a 2 decimales</strong> un cociente positivo <code>suma / cantidad</code> sin errores de coma flotante (como <code>2.9999999999</code>):</p>
        <ol>
          <li>Calculamos las centésimas enteras: <code>centesimas = (suma * 100) // cantidad</code>.</li>
          <li>La parte entera es <code>entera = centesimas // 100</code>.</li>
          <li>Los dos decimales son <code>decimales = centesimas % 100</code>.</li>
          <li>Lo imprimimos con dos dígitos garantizados en la parte decimal: <code>print(f"{entera}.{decimales:02d}")</code>.</li>
        </ol>
      `,
      codeExample: `suma = 8
cantidad = 3

# Con :.2f redondea -> 2.67
print(f"Redondeado: {suma / cantidad:.2f}")

# Con aritmética entera trunca -> 2.66
centesimas = (suma * 100) // cantidad
entera = centesimas // 100
dec = centesimas % 100
print(f"Truncado:   {entera}.{dec:02d}")`,
    },
    {
      heading: '4. Ejemplo sencillo explicado',
      bodyHtml: `
        <p>Si un jugador anota <code>10</code> puntos en <code>3</code> partidas, su media es <code>3.3333...</code>; si anota <code>2</code> en <code>3</code> partidas, es <code>0.6666...</code>. Con <code>(2 * 100) // 3</code> obtenemos <code>66</code> centésimas → parte entera <code>0</code> y decimales <code>66</code> → <code>0.66</code>.</p>
        <p>Y si <code>suma = 6</code> y <code>cantidad = 3</code>, <code>centesimas = 200</code> → <code>entera = 2</code>, <code>dec = 0</code> → <code>{dec:02d}</code> imprime <code>2.00</code> con ambos ceros.</p>
      `,
      codeExample: `aciertos = 5
intentos = 6   # 5/6 = 0.8333...
c = (aciertos * 100) // intentos
print(f"{c // 100}.{c % 100:02d}")  # Imprime 0.83`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Cociente truncado',
    promptHtml: `
      <p>Lee dos números enteros no negativos <code>a</code> y <code>b</code> en dos líneas distintas (<code>b &gt; 0</code>) e imprime el resultado de <code>a / b</code> <strong>truncado a 2 decimales exactos</strong>.</p>
      <p>Ejemplo: si <code>a = 8</code> y <code>b = 3</code>, la salida debe ser <code>2.66</code> (no <code>2.67</code>).</p>
    `,
    starterCode: `a = int(input())
b = int(input())

# Calcula las centésimas con // y muestra parte_entera.decimales (2 dígitos)
`,
    defaultStdin: '8\n3',
    tests: [
      { id: 'pn1', name: 'Truncado hacia abajo (8 / 3 -> 2.66)', input: '8\n3', expected: '2.66', visible: true },
      { id: 'pn2', name: 'División exacta con ceros (6 / 3 -> 2.00)', input: '6\n3', expected: '2.00', visible: true },
      { id: 'pn3', name: 'Cero entre divisor (0 / 5 -> 0.00)', input: '0\n5', expected: '0.00', visible: true },
    ],
  },
};
