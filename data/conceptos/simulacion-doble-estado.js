/* Concepto nuevo 8: Simulación con doble estado, rachas y control de bordes */

export const simulacionDobleEstado = {
  id: 'simulacion-doble-estado',
  kind: 'new',
  order: 8,
  title: 'Simulación con doble estado y control de bordes',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>En muchos problemas los elementos de una lista evolucionan a la vez fijándose en sus vecinos (por ejemplo, promediar una señal o simular organismos en una fila).</p>
        <p>Si modificas la misma lista mientras la recorres, la casilla siguiente leerá un valor <strong>ya cambiado</strong> en lugar del valor original. La solución es el patrón de <strong>doble estado</strong>: leer siempre de <code>actual</code> y escribir los cambios en una lista nueva <code>siguiente</code>.</p>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <ul>
          <li>Cuando calculas medias móviles o reglas locales que dependen de los vecinos originales.</li>
          <li>Cuando debes vigilar no salirte de los extremos <code>0</code> y <code>N - 1</code> (<em>control de bordes</em>).</li>
          <li>También resulta útil comparar elementos consecutivos (<code>lista[i] &gt; lista[i - 1]</code>) para medir la longitud de <strong>rachas</strong> crecientes.</li>
        </ul>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p>Observa cómo leemos de <code>actual</code> sin tocarla y guardamos en <code>siguiente</code>, comprobando siempre <code>0 &lt;= pos &lt; N</code>:</p>
      `,
      codeExample: `actual = [2, 6, 4, 8]
n = len(actual)
siguiente = list(actual)   # Copia independiente para los bordes

for i in range(1, n - 1):
    # Calculamos usando solo valores originales de actual
    siguiente[i] = actual[i - 1] + actual[i + 1]

actual = siguiente         # Al terminar el paso, actualizamos`,
    },
    {
      heading: '4. Ejemplo sencillo explicado: Rachas crecientes',
      bodyHtml: `
        <p>Para medir la racha más larga de subidas consecutivas en una secuencia, empezamos con <code>racha_actual = 1</code> y <code>mejor_racha = 1</code>. Si <code>lista[i] &gt; lista[i - 1]</code>, sumamos 1 a <code>racha_actual</code>; si no, la reiniciamos a <code>1</code>.</p>
      `,
      codeExample: `valores = [10, 12, 15, 9, 11]
racha = 1
mejor = 1
for i in range(1, len(valores)):
    if valores[i] > valores[i - 1]:
        racha = racha + 1
        if racha > mejor:
            mejor = racha
    else:
        racha = 1
print(mejor)  # 3 (10 -> 12 -> 15)`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Suma de vecinos sin contaminar',
    promptHtml: `
      <p>Lee un entero <code>n</code> (<code>n &ge; 2</code>) y una segunda línea con <code>n</code> enteros.</p>
      <p>Genera una nueva lista donde el primer y el último elemento quedan igual, y cada posición interior <code>i</code> pasa a valer la suma de sus dos vecinos <strong>originales</strong> (<code>actual[i - 1] + actual[i + 1]</code>).</p>
      <p>Imprime la lista resultante en una línea separados por espacios.</p>
    `,
    starterCode: `n = int(input())
partes = input().split()
actual = []
for p in partes:
    actual.append(int(p))

siguiente = list(actual)
# Recorre los índices interiores de 1 a n - 2 leyendo de actual y guardando en siguiente

salida = []
for num in siguiente:
    salida.append(str(num))
print(" ".join(salida))
`,
    defaultStdin: '5\n1 2 3 4 5',
    tests: [
      { id: 'sd1', name: 'Lista de 5 elementos', input: '5\n1 2 3 4 5', expected: '1 4 6 8 5', visible: true },
      { id: 'sd2', name: 'Lista mínima de 2 elementos', input: '2\n7 9', expected: '7 9', visible: true },
      { id: 'sd3', name: 'Con ceros y negativos', input: '4\n-2 5 0 3', expected: '-2 -2 8 3', visible: true },
    ],
  },
};
