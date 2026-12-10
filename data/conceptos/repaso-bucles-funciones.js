/* Repaso rápido de clase: condicionales, bucles while, módulo % y funciones (Temas 4, 5 y 8) */

export const repasoBuclesFunciones = {
  id: 'repaso-bucles-funciones',
  kind: 'review',
  title: 'Repaso rápido: bucles while, operador % y funciones',
  sourceUnits: 'Basado en Tema 4 (if/elif/else), Tema 5 (Bucles y %) y Tema 8 (Funciones def)',
  sections: [
    {
      heading: '1. Divisibilidad con el operador módulo (%)',
      bodyHtml: `
        <p>En los <strong>Temas 4 y 5</strong> trabajaste el operador <code>%</code> (resto de la división entera). Un número entero <code>n</code> es divisible por <code>d</code> si y solo si <code>n % d == 0</code>.</p>
        <p>Esto nos permite recorrer posibles divisores con un bucle <code>for d in range(1, n):</code> y quedarnos solo con los que dividen exactamente a <code>n</code>.</p>
      `,
      codeExample: `n = 12
suma = 0
for d in range(1, n):
    if n % d == 0:
        suma = suma + d
print("Suma de divisores propios:", suma)  # 1 + 2 + 3 + 4 + 6 = 16`,
    },
    {
      heading: '2. Bucles while con condiciones de parada y banderas',
      bodyHtml: `
        <p>Cuando no sabemos de antemano cuántas vueltas dará el programa, usamos un bucle <code>while</code> acompañado de una variable bandera booleana (<code>True</code>/<code>False</code>) o un contador de límite.</p>
      `,
      codeExample: `pasos = 0
valor = 20
encontrado = False

while pasos < 10 and not encontrado:
    if valor == 1:
        encontrado = True
    else:
        valor = valor // 2
        pasos = pasos + 1`,
    },
    {
      heading: '3. Funciones con def y return',
      bodyHtml: `
        <p>En el <strong>Tema 8</strong> viste cómo encapsular una tarea repetitiva en una función con <code>def</code> para devolver un valor reutilizable con <code>return</code>.</p>
        <p>Separar cálculos en funciones (como <code>es_par(x)</code> o <code>suma_divisores(n)</code>) hace el código mucho más limpio y fácil de depurar.</p>
      `,
      codeExample: `def es_multiplo(numero, divisor):
    if numero % divisor == 0:
        return True
    return False

print(es_multiplo(15, 3))  # True`,
    },
  ],
  exercise: {
    title: 'Mini-ejercicio de repaso: Contador de divisores',
    promptHtml: `
      <p>Define una función <code>contar_divisores(n)</code> que reciba un entero positivo <code>n</code> y devuelva cuántos divisores positivos tiene (incluyendo el <code>1</code> y el propio <code>n</code>).</p>
      <p>Después lee un entero <code>n</code> con <code>input()</code> e imprime el resultado de llamar a tu función.</p>
      <p>Ejemplo: si la entrada es <code>6</code>, sus divisores son 1, 2, 3 y 6, así que debe imprimir <code>4</code>.</p>
    `,
    starterCode: `def contar_divisores(n):
    # Recorre desde 1 hasta n y cuenta cuántos dividen exactamente a n
    return 0

n = int(input())
print(contar_divisores(n))
`,
    defaultStdin: '6',
    tests: [
      { id: 'rbf1', name: 'Número compuesto (6 -> 4)', input: '6', expected: '4', visible: true },
      { id: 'rbf2', name: 'Número primo (13 -> 2)', input: '13', expected: '2', visible: true },
      { id: 'rbf3', name: 'Caso límite (1 -> 1)', input: '1', expected: '1', visible: true },
    ],
  },
};
