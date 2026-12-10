/* Concepto nuevo 6: Conjuntos (set) y detección de repetidos */

export const conjuntosYCiclos = {
  id: 'conjuntos-y-ciclos',
  kind: 'new',
  order: 6,
  title: 'Conjuntos (set) y detección de repetidos',
  sections: [
    {
      heading: '1. ¿Qué es y para qué sirve?',
      bodyHtml: `
        <p>Un <strong>conjunto</strong> (<code>set</code>) es una colección sin orden y <strong>sin elementos repetidos</strong>. Su gran superpoder frente a una lista es que comprobar si un elemento ya está dentro (<code>x in conjunto</code>) es prácticamente instantáneo aunque contenga decenas de miles de elementos.</p>
      `,
    },
    {
      heading: '2. ¿Cuándo resulta útil?',
      bodyHtml: `
        <ul>
          <li>Para contar o guardar elementos únicos sin duplicados (como subcadenas distintas o palabras ya usadas).</li>
          <li>Para detectar <strong>ciclos infinitos</strong> en recorridos o juegos: si vuelves a pasar por un estado exacto que ya estaba en el conjunto <code>visitados</code>, estás atrapado en un bucle.</li>
        </ul>
      `,
    },
    {
      heading: '3. Sintaxis básica en Python',
      bodyHtml: `
        <p><strong>¡Ojo!</strong> Para crear un conjunto vacío se escribe <code>set()</code>, nunca <code>{}</code> (porque <code>{}</code> crea un diccionario vacío).</p>
      `,
      codeExample: `vistos = set()       # Conjunto vacío
vistos.add("sol")    # Añade "sol"
vistos.add("luna")   # Añade "luna"
vistos.add("sol")    # Ya estaba: el conjunto sigue teniendo 2 elementos

print(len(vistos))   # 2
if "luna" in vistos:
    print("Repetido")`,
    },
    {
      heading: '4. Ejemplo sencillo explicado',
      bodyHtml: `
        <p>Imagina que queremos verificar que en una lista de códigos no haya ninguno repetido. Recorremos la lista añadiendo cada código a <code>usados</code>; si antes de añadirlo ya cumplía <code>codigo in usados</code>, sabemos al instante que hay un duplicado:</p>
      `,
      codeExample: `codigos = ["A1", "B2", "C3", "B2"]
usados = set()
hay_repetido = False

for c in codigos:
    if c in usados:
        hay_repetido = True
    usados.add(c)

print(hay_repetido)  # True`,
    },
  ],
  exercise: {
    title: '5. Comprueba que lo has entendido: Palabras distintas',
    promptHtml: `
      <p>Lee una línea con varias palabras separadas por espacios e imprime cuántas <strong>palabras distintas</strong> aparecen (sin contar repeticiones).</p>
      <p>Ejemplo: para <code>sol luna sol mar luna sol</code>, hay 3 palabras distintas (<code>sol</code>, <code>luna</code>, <code>mar</code>), así que debe imprimir <code>3</code>.</p>
    `,
    starterCode: `palabras = input().split()
unicas = set()

# Añade cada palabra al conjunto e imprime cuántas hay en total
`,
    defaultStdin: 'sol luna sol mar luna sol',
    tests: [
      { id: 'cc1', name: 'Palabras repetidas', input: 'sol luna sol mar luna sol', expected: '3', visible: true },
      { id: 'cc2', name: 'Todas iguales', input: 'hola hola hola', expected: '1', visible: true },
      { id: 'cc3', name: 'Todas distintas', input: 'uno dos tres cuatro', expected: '4', visible: true },
    ],
  },
};
