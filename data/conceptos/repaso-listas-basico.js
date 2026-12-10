/* Repaso rápido de clase: listas, min/max/sum/len, copia por valor y f-strings (Temas 3 y 6) */

export const repasoListasBasico = {
  id: 'repaso-listas-basico',
  kind: 'review',
  title: 'Repaso rápido: listas, recorridos y f-strings',
  sourceUnits: 'Basado en Tema 3 (f-strings) y Tema 6 (Listas)',
  sections: [
    {
      heading: '1. Construir y recorrer listas numéricas',
      bodyHtml: `
        <p>Cuando leemos una línea con varios números separados por espacios, primero la cortamos con <code>.split()</code> y luego recorremos cada texto con un bucle <code>for</code> para convertirlo con <code>int()</code> o <code>float()</code> y guardarlo con <code>.append()</code>.</p>
      `,
      codeExample: `partes = input().split()
numeros = []
for texto in partes:
    numeros.append(int(texto))

print("Cantidad:", len(numeros))
print("Mínimo:", min(numeros), "Máximo:", max(numeros))`,
    },
    {
      heading: '2. Sublistas (slicing) y copia independiente',
      bodyHtml: `
        <p>En el <strong>Tema 6</strong> viste que:</p>
        <ul>
          <li><code>lista[inicio:fin]</code> extrae una parte de la lista (sin incluir <code>fin</code>).</li>
          <li><code>copia = list(original)</code> crea una copia independiente para que modificar la nueva lista no altere la original.</li>
        </ul>
      `,
      codeExample: `datos = [10, 20, 30, 40, 50]
ultimos_tres = datos[-3:]     # [30, 40, 50]
copia = list(datos)
copia[0] = 99
print(datos[0], copia[0])     # 10 99`,
    },
    {
      heading: '3. Mostrar decimales con f-strings',
      bodyHtml: `
        <p>En el <strong>Tema 3</strong> aprendiste a formatear decimales redondeados con <code>:.2f</code> dentro de una <code>f-string</code>.</p>
      `,
      codeExample: `media = 7.6666
print(f"{media:.2f}")  # Imprime 7.67`,
    },
  ],
  exercise: {
    title: 'Mini-ejercicio de repaso: Resumen de notas',
    promptHtml: `
      <p>Lee una primera línea con un entero <code>n</code> (<code>n &ge; 1</code>) y una segunda línea con <code>n</code> notas enteras separadas por espacios.</p>
      <p>Imprime en una sola línea el mínimo, el máximo y la media con 2 decimales, separados por un espacio (ej. <code>4 9 6.50</code>).</p>
    `,
    starterCode: `n = int(input())
partes = input().split()

notas = []
for p in partes:
    notas.append(int(p))

# Calcula mínimo, máximo y media e imprime en el formato pedido
`,
    defaultStdin: '4\n5 8 4 9',
    tests: [
      { id: 'rlb1', name: 'Cuatro notas', input: '4\n5 8 4 9', expected: '4 9 6.50', visible: true },
      { id: 'rlb2', name: 'Media periódica', input: '3\n7 8 7', expected: '7 8 7.33', visible: true },
      { id: 'rlb3', name: 'Una sola nota', input: '1\n10', expected: '10 10 10.00', visible: true },
    ],
  },
};
