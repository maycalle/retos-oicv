/* Concepto nuevo 11: Recursividad y conteo combinatorio */

export const recursividadConteo = {
  id: 'recursividad-conteo',
  kind: 'new',
  order: 11,
  title: 'Recursividad y conteo combinatorio',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Una función es <strong>recursiva</strong> cuando se llama a sí misma para resolver versiones más pequeñas del mismo problema.</p>
        <p>Toda función recursiva necesita siempre dos partes:</p>
        <ul>
          <li><strong>Caso base:</strong> cuándo parar y devolver directamente un resultado (sin volver a llamarse).</li>
          <li><strong>Caso recursivo:</strong> probar cada posible siguiente paso y sumar los resultados de las llamadas hijas.</li>
        </ul>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <p>Es especialmente clara y natural para problemas de <strong>conteo combinatorio</strong>: contar cuántas formas válidas hay de elegir una secuencia de pasos cumpliendo ciertas reglas y restricciones de distancia o número de elementos.</p>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Ejemplo de cuenta atrás y suma recursiva:</p>
      `,
      codeExample: `def factorial(n):
    if n <= 1:              # Caso base
        return 1
    return n * factorial(n - 1)  # Caso recursivo`,
    },
    {
      heading: '4. Ejemplo sencillo explicado: Combinaciones de pasos',
      bodyHtml: `
        <p>Imagina un robot que debe recorrer exactamente <code>objetivo</code> metros en <code>pasos</code> saltos, pudiendo avanzar 1 o 2 metros en cada salto. La función <code>contar(pasos_restantes, distancia_restante)</code> prueba cada salto válido y suma las formas:</p>
      `,
      codeExample: `def contar(pasos_rest, dist_rest):
    if pasos_rest == 0:
        if dist_rest == 0:
            return 1
        return 0
    if dist_rest <= 0:
        return 0

    total = 0
    for salto in range(1, 3):
        total = total + contar(pasos_rest - 1, dist_rest - salto)
    return total

print(contar(3, 4))  # (1,1,2), (1,2,1), (2,1,1) -> 3`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Subir la escalera',
    promptHtml: `
      <p>Lee un entero <code>n</code> (<code>1 &le; n &le; 20</code>) que representa los peldaños de una escalera.</p>
      <p>En cada movimiento puedes subir <strong>1 peldaño</strong> o <strong>2 peldaños</strong>. Usa una función recursiva para calcular e imprimir de cuántas formas distintas puedes llegar exactamente al peldaño <code>n</code> desde el <code>0</code>.</p>
      <p>Ejemplo: para <code>n = 4</code> hay 5 formas (<code>1+1+1+1</code>, <code>1+1+2</code>, <code>1+2+1</code>, <code>2+1+1</code>, <code>2+2</code>).</p>
    `,
    starterCode: `def formas_subir(faltan):
    # Casos base: si faltan == 0 -> 1 forma; si faltan < 0 -> 0 formas
    # Caso recursivo: sumar formas_subir(faltan - 1) + formas_subir(faltan - 2)
    return 0

n = int(input())
print(formas_subir(n))
`,
    defaultStdin: '4',
    tests: [
      { id: 'rc1', name: '4 peldaños -> 5 formas', input: '4', expected: '5', visible: true },
      { id: 'rc2', name: '1 peldaño -> 1 forma', input: '1', expected: '1', visible: true },
      { id: 'rc3', name: '6 peldaños -> 13 formas', input: '6', expected: '13', visible: true },
    ],
  },
};
