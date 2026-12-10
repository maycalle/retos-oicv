import { repasoCadenasBucles } from './repaso-cadenas-bucles.js';
import { repasoBuclesFunciones } from './repaso-bucles-funciones.js';
import { repasoListasBasico } from './repaso-listas-basico.js';
import { entradaSalidaOlimpiada } from './entrada-salida-olimpiada.js';
import { precisionNumerica } from './precision-numerica.js';
import { primalidadCriba } from './primalidad-criba.js';
import { diccionariosPython } from './diccionarios-python.js';
import { aritmeticaModularCircular } from './aritmetica-modular-circular.js';
import { conjuntosYCiclos } from './conjuntos-y-ciclos.js';
import { tuplasOrdenacion } from './tuplas-ordenacion.js';
import { simulacionDobleEstado } from './simulacion-doble-estado.js';
import { matrices2d } from './matrices-2d.js';
import { bfsOleadas } from './bfs-oleadas.js';
import { recursividadConteo } from './recursividad-conteo.js';
import { programacionDinamica1d } from './programacion-dinamica-1d.js';

export const CONCEPTS_BY_ID = {
  [repasoCadenasBucles.id]: repasoCadenasBucles,
  [repasoBuclesFunciones.id]: repasoBuclesFunciones,
  [repasoListasBasico.id]: repasoListasBasico,
  [entradaSalidaOlimpiada.id]: entradaSalidaOlimpiada,
  [precisionNumerica.id]: precisionNumerica,
  [primalidadCriba.id]: primalidadCriba,
  [diccionariosPython.id]: diccionariosPython,
  [aritmeticaModularCircular.id]: aritmeticaModularCircular,
  [conjuntosYCiclos.id]: conjuntosYCiclos,
  [tuplasOrdenacion.id]: tuplasOrdenacion,
  [simulacionDobleEstado.id]: simulacionDobleEstado,
  [matrices2d.id]: matrices2d,
  [bfsOleadas.id]: bfsOleadas,
  [recursividadConteo.id]: recursividadConteo,
  [programacionDinamica1d.id]: programacionDinamica1d,
};

export function getConceptById(id) {
  return CONCEPTS_BY_ID[id] || null;
}
