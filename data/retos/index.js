import { reto01Ooiiccvv } from './reto-01-ooiiccvv.js';
import { reto02PerfectosAmbiciosos } from './reto-02-perfectos-ambiciosos.js';
import { reto03IncidenciaVirus } from './reto-03-incidencia-virus.js';
import { reto04Primos } from './reto-04-primos.js';
import { reto05StreamerStats } from './reto-05-streamer-stats.js';
import { reto06ConCorazon } from './reto-06-con-corazon.js';
import { reto07Monumentos } from './reto-07-monumentos.js';
import { reto08CiudadColores } from './reto-08-ciudad-colores.js';
import { reto09CodigoSecreto } from './reto-09-codigo-secreto.js';
import { reto10EmperadorWords } from './reto-10-emperador-words.js';
import { reto11EstanVivos } from './reto-11-estan-vivos.js';
import { reto12SudokuChecker } from './reto-12-sudoku-checker.js';
import { reto13ExposicionPinturas } from './reto-13-exposicion-pinturas.js';
import { reto14IncendioForestal } from './reto-14-incendio-forestal.js';
import { reto15LaberintoAritmetico } from './reto-15-laberinto-aritmetico.js';
import { reto16ZonaBajasEmisiones } from './reto-16-zona-bajas-emisiones.js';
import { reto17ViajandoNumeros } from './reto-17-viajando-numeros.js';
import { reto18Concierto } from './reto-18-concierto.js';
import { reto19MaletaMedicamentos } from './reto-19-maleta-medicamentos.js';

export const CHALLENGES_BY_ID = {
  [reto01Ooiiccvv.id]: reto01Ooiiccvv,
  [reto02PerfectosAmbiciosos.id]: reto02PerfectosAmbiciosos,
  [reto03IncidenciaVirus.id]: reto03IncidenciaVirus,
  [reto04Primos.id]: reto04Primos,
  [reto05StreamerStats.id]: reto05StreamerStats,
  [reto06ConCorazon.id]: reto06ConCorazon,
  [reto07Monumentos.id]: reto07Monumentos,
  [reto08CiudadColores.id]: reto08CiudadColores,
  [reto09CodigoSecreto.id]: reto09CodigoSecreto,
  [reto10EmperadorWords.id]: reto10EmperadorWords,
  [reto11EstanVivos.id]: reto11EstanVivos,
  [reto12SudokuChecker.id]: reto12SudokuChecker,
  [reto13ExposicionPinturas.id]: reto13ExposicionPinturas,
  [reto14IncendioForestal.id]: reto14IncendioForestal,
  [reto15LaberintoAritmetico.id]: reto15LaberintoAritmetico,
  [reto16ZonaBajasEmisiones.id]: reto16ZonaBajasEmisiones,
  [reto17ViajandoNumeros.id]: reto17ViajandoNumeros,
  [reto18Concierto.id]: reto18Concierto,
  [reto19MaletaMedicamentos.id]: reto19MaletaMedicamentos,
};

export function getChallengeById(id) {
  return CHALLENGES_BY_ID[id] || null;
}
