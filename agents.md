# AGENTS.md — Cuaderno interactivo de Olimpiada Informática

## 1. Objetivo del proyecto

Crear un cuaderno interactivo de aprendizaje para ayudar a un alumno a prepararse y resolver ejercicios de Olimpiada Informática utilizando Python.

El cuaderno debe funcionar como un **entorno de aprendizaje guiado**, en el que el alumno pueda:

- Repasar los conocimientos de programación necesarios para cada reto.
- Aprender conceptos nuevos cuando un ejercicio requiera contenidos todavía no trabajados en clase.
- Comprender los problemas antes de empezar a programar.
- Desarrollar su propia solución paso a paso.
- Escribir, ejecutar y modificar código Python.
- Solicitar pistas progresivas cuando se encuentre atascado.
- Comprobar si su razonamiento y su solución son correctos.

No se pretende ofrecer un repositorio de soluciones, sino un sistema que enseñe al alumno a resolver problemas de forma autónoma.

## 2. Análisis previo de los materiales

Antes de desarrollar el cuaderno, inspecciona las carpetas existentes del proyecto.

Hay dos carpetas principales que constituyen las fuentes de información:

### `/contenidos`

Contiene los materiales y apuntes de programación que ya se han trabajado en clase.

Instrucciones:

- Analizar todos los archivos de esta carpeta, incluyendo documentos, apuntes, ejemplos y ejercicios.
- Identificar los conceptos, estructuras de programación y técnicas que el alumno ya conoce.
- Elaborar un inventario de los conocimientos disponibles.
- Respetar el nivel de profundidad con el que se han explicado los conceptos.
- No introducir como conocimientos previos técnicas que no aparezcan en estos materiales.

Esta carpeta es la referencia principal para determinar qué sabe el alumno.

### `/retos`

Contiene los PDF con los enunciados de los ejercicios de Olimpiada Informática.

Instrucciones:

- Leer todos los PDF, incluyendo tablas, ejemplos de entrada y salida, restricciones y explicaciones.
- Si algún PDF no permite extraer correctamente el texto, utilizar OCR o inspeccionar sus páginas.
- Identificar los requisitos de cada ejercicio.
- Detectar qué conocimientos de Python necesita el alumno para resolverlo.
- Relacionar cada reto con los contenidos de la carpeta `contenidos`.
- Identificar los conceptos nuevos que será necesario explicar.

No inventar restricciones, ejemplos ni condiciones que no aparezcan en los enunciados originales.

### Análisis cruzado

Para cada reto, elaborar internamente una ficha con:

- Nombre del reto.
- Descripción del problema.
- Conceptos que ya se han trabajado.
- Conceptos nuevos necesarios.
- Estructuras de datos necesarias.
- Técnicas de programación necesarias.
- Dificultad estimada.
- Errores habituales que podría cometer un alumno.
- Estrategia general para abordar el problema.

Antes de implementar el cuaderno, mostrar un resumen del análisis realizado y proponer una organización de los retos por dificultad y conocimientos necesarios.

## 3. Enfoque pedagógico

El cuaderno debe seguir una metodología de aprendizaje progresivo.

Cada reto debe organizarse en las siguientes fases:

### Fase 1. Preparación: ¿Qué necesito saber?

Antes de presentar el ejercicio, explicar los conceptos necesarios para abordarlo.

Hay que distinguir entre:

**A. Conceptos ya trabajados en clase**

Se pueden repasar brevemente, utilizando ejemplos sencillos y ejercicios de comprobación.

No es necesario repetir toda la teoría existente en los apuntes. Se debe seleccionar únicamente lo que resulte útil para el reto.

**B. Conceptos nuevos**

Si el ejercicio necesita conocimientos que no aparecen en `contenidos`, incorporar una introducción breve y accesible.

Por ejemplo:

- Tuplas.
- Diccionarios.
- Matrices (listas de listas).
- Recorrido de matrices.
- Recorrido simultáneo de varias listas.
- Operaciones con cadenas.
- Búsquedas.
- Ordenación.
- Algoritmos de conteo.
- Recursividad.
- Otras técnicas que puedan aparecer en los retos.

No introducir conceptos nuevos por adelantado si no son necesarios.

Cada explicación de un concepto nuevo debe incluir:

1. Qué es y para qué sirve.
2. Cuándo puede resultar útil.
3. Sintaxis básica en Python.
4. Un ejemplo sencillo y explicado.
5. Un pequeño ejercicio para comprobar que se ha entendido.

Los ejemplos de preparación no deben resolver directamente el reto al que preceden.

### Fase 2. Comprensión del problema

Presentar el enunciado original del reto, conservando su significado y todas sus condiciones.

A continuación, ayudar al alumno a interpretar el problema mediante preguntas orientativas:

- ¿Qué información recibimos?
- ¿Qué tenemos que calcular?
- ¿Qué debemos mostrar por pantalla?
- ¿Qué casos especiales pueden aparecer?
- ¿Qué nos dicen los ejemplos?

Incluir ejemplos de entrada y salida cuando existan en el PDF.

No mostrar todavía la estrategia completa ni el código de solución.

### Fase 3. Diseño de la solución

Guiar al alumno para que piense antes de programar.

Plantear pequeñas preguntas que le ayuden a identificar:

- Qué datos necesita almacenar.
- Qué variables necesita.
- Qué estructuras de datos puede utilizar.
- Qué operaciones debe realizar.
- Qué pasos debe seguir el algoritmo.

Incorporar un apartado de pseudocódigo o planificación del algoritmo que el alumno pueda completar.

No proporcionar directamente el pseudocódigo resuelto.

### Fase 4. Programación en Python

Incluir un editor de código integrado en el cuaderno.

Características necesarias:

- Permitir escribir y modificar código Python.
- Ejecutar el código directamente desde el navegador.
- Mostrar la salida de la ejecución.
- Mostrar los errores de ejecución de forma comprensible.
- Permitir probar diferentes entradas.
- Facilitar que el alumno pueda modificar y volver a ejecutar su programa.
- Mantener el código mientras navega por las diferentes secciones del reto, siempre que sea técnicamente posible.

El entorno debe permitir trabajar con entrada estándar (`input`) y salida estándar (`print`), ya que son habituales en los ejercicios de olimpiada.

Siempre que sea viable, utilizar un entorno de ejecución Python en el navegador, sin necesidad de instalar Python en el ordenador del alumno.

Priorizar una solución basada en Pyodide u otra alternativa equivalente que permita ejecutar Python real.

### Fase 5. Sistema de pistas

Este es uno de los elementos más importantes del proyecto.

El alumno debe disponer de un botón o mecanismo para solicitar pistas.

Las pistas deben organizarse en varios niveles:

**Pista 1 — Orientación**

Ayudar a interpretar el problema o identificar por dónde empezar.

No revelar directamente el algoritmo.

**Pista 2 — Estrategia**

Orientar sobre las estructuras de datos, los bucles o las operaciones que pueden resultar útiles.

**Pista 3 — Descomposición**

Dividir el problema en pasos más pequeños y orientar sobre cómo implementarlos.

**Pista 4 — Ayuda técnica**

Mostrar ejemplos parciales de código o explicar una técnica concreta que el alumno pueda aplicar.

**Pista 5 — Último empujón**

Ofrecer una orientación mucho más concreta sobre el algoritmo, pero intentando que el alumno complete por sí mismo el código.

Reglas del sistema de pistas:

- Las pistas deben ser específicas para cada ejercicio.
- No deben limitarse a frases genéricas como «piensa mejor» o «revisa el código».
- Cada pista debe aportar información nueva y significativa.
- No mostrar todas las pistas automáticamente.
- El alumno debe decidir cuándo necesita consultar la siguiente.
- No mostrar la solución completa al solicitar pistas.
- Evitar que una pista revele directamente el contenido de las siguientes.
- Permitir consultar nuevamente las pistas ya desbloqueadas.

Las pistas deben estar preparadas previamente para cada reto. No depender exclusivamente de una IA generativa para producirlas.

### Fase 6. Comprobación y depuración

El alumno debe poder comprobar su solución.

Incluir:

- Pruebas con los ejemplos del enunciado.
- Casos adicionales de prueba.
- Casos límite.
- Comprobación del formato de salida.
- Orientaciones para interpretar los errores.

Cuando sea posible, implementar pruebas automáticas con entradas y salidas esperadas.

No limitarse a comprobar que el programa se ejecuta: también debe comprobarse que produce los resultados correctos.

Si la solución falla, orientar al alumno para localizar el problema sin mostrarle directamente el código corregido.

### Fase 7. Reflexión final

Una vez terminado el reto, incluir una pequeña sección de reflexión:

- ¿Qué conceptos has utilizado?
- ¿Qué parte te ha resultado más difícil?
- ¿Qué error has tenido que corregir?
- ¿Se te ocurre otra forma de resolverlo?
- ¿Podrías mejorar la eficiencia de tu solución?

El objetivo es consolidar el aprendizaje y favorecer la autonomía.

## 4. Nivel de programación y criterios didácticos

El alumno está aprendiendo Python y su nivel debe determinarse a partir de los materiales de `contenidos`.

Es fundamental respetar la progresión didáctica.

No utilizar estructuras o funciones avanzadas sin haberlas explicado previamente.

Por ejemplo, no introducir directamente:

- `map()`
- `filter()`
- `lambda`
- Comprensiones de listas.
- `join()` y `split()`.
- Funciones avanzadas de Python.
- Programación orientada a objetos.
- Librerías externas.

Si alguno de estos recursos resulta necesario, explicar primero su funcionamiento mediante una introducción breve y un ejemplo.

En particular:

- Utilizar nombres de variables descriptivos.
- Priorizar código sencillo y legible.
- Explicar los bucles y las condiciones paso a paso.
- No dar por conocidas las estructuras de datos que no se hayan trabajado.
- Evitar soluciones excesivamente compactas.
- No utilizar técnicas avanzadas simplemente porque permiten escribir menos código.

La prioridad es que el alumno entienda lo que está programando.

## 5. Organización del cuaderno

El cuaderno debe tener una estructura clara y fácil de navegar.

Propuesta inicial:

- Inicio.
  - Presentación del cuaderno.
  - Cómo utilizarlo.
  - Progreso del alumno.
- Conceptos de Python.
  - Repasos y pequeñas introducciones necesarias.
- Retos.
  - Un apartado independiente para cada ejercicio.
  - Preparación conceptual.
  - Comprensión del problema.
  - Diseño del algoritmo.
  - Editor Python.
  - Pistas.
  - Pruebas.
  - Reflexión final.

La organización definitiva debe adaptarse al número de ejercicios y a los conocimientos identificados en el análisis previo.

No crear apartados teóricos innecesarios. Cada concepto debe tener una utilidad clara dentro del itinerario de aprendizaje.

## 6. Diseño visual y experiencia de usuario

El diseño debe ser moderno, minimalista y tecnológico, con una estética de plataforma educativa de programación.

Características:

- Interfaz limpia y sin elementos decorativos innecesarios.
- Buena jerarquía visual.
- Tipografía legible.
- Código con resaltado de sintaxis.
- Bloques diferenciados para teoría, ejemplos, ejercicios y pistas.
- Navegación sencilla entre retos.
- Diseño adaptable a ordenadores y tabletas.
- Indicadores visuales de progreso.
- Colores utilizados de forma coherente para distinguir los distintos tipos de contenido.

El cuaderno debe resultar atractivo para un alumno adolescente, sin parecer infantil.

La experiencia debe ser cómoda para trabajar durante sesiones prolongadas.

## 7. Seguimiento del progreso

Siempre que sea posible, guardar localmente el progreso del alumno.

Registrar:

- Retos iniciados.
- Retos completados.
- Conceptos consultados.
- Número de pistas utilizadas.
- Último código escrito.
- Pruebas superadas.

Utilizar almacenamiento local del navegador cuando resulte adecuado, sin necesidad de crear cuentas ni implementar un sistema de autenticación.

El alumno debe poder continuar un reto en una sesión posterior sin perder su trabajo.

## 8. Arquitectura y desarrollo

Antes de implementar:

1. Inspeccionar la estructura actual del repositorio.
2. Identificar las tecnologías y herramientas que ya se utilizan.
3. Comprobar si existe una web o documentación previa.
4. Aprovechar la infraestructura existente siempre que sea posible.
5. Proponer la arquitectura más sencilla que permita cumplir los objetivos.

Si el proyecto ya utiliza MkDocs, priorizar su integración y mantener su sistema de documentación y navegación.

Si no existe una arquitectura previa, proponer una solución ligera que permita combinar:

- Contenidos didácticos.
- Editor de código.
- Ejecución de Python.
- Sistema de pistas.
- Pruebas automáticas.
- Seguimiento del progreso.

Separar los contenidos de cada reto de la lógica de la aplicación para facilitar la incorporación de nuevos ejercicios.

No duplicar explicaciones teóricas cuando puedan reutilizarse en varios retos.

Mantener los archivos organizados y utilizar nombres descriptivos.

## 9. Calidad y validación

Antes de considerar terminado el proyecto:

- Comprobar que todos los PDF de `retos` han sido analizados.
- Verificar que cada reto está relacionado con sus conceptos previos.
- Comprobar que las explicaciones son correctas y adecuadas al nivel del alumno.
- Verificar que los ejemplos de Python funcionan.
- Comprobar que el editor permite ejecutar código.
- Comprobar que funcionan las entradas y salidas estándar.
- Verificar que las pistas aparecen progresivamente.
- Comprobar que las pruebas automáticas detectan respuestas incorrectas.
- Verificar que el progreso se conserva.
- Comprobar la navegación y la visualización en diferentes tamaños de pantalla.

No dar por terminado el proyecto si existen botones que no realizan ninguna acción o funcionalidades que únicamente están simuladas.

## 10. Forma de trabajo del agente

Trabajar de manera incremental.

No desarrollar toda la aplicación de golpe sin haber analizado previamente los materiales.

Seguir este orden:

**Etapa 1. Auditoría**

Analizar `contenidos` y `retos`.

Elaborar un inventario de conocimientos y una ficha de requisitos de cada reto.

**Etapa 2. Planificación didáctica**

Determinar el orden recomendado de los retos, los conocimientos previos y las nuevas explicaciones necesarias.

Presentar una propuesta para revisar antes de continuar.

**Etapa 3. Diseño**

Definir la arquitectura, la estructura de navegación y el diseño de la interfaz.

**Etapa 4. Prototipo**

Implementar un reto completo que sirva como modelo para los demás.

El prototipo debe incluir todas las fases: teoría, comprensión, planificación, editor, pistas, pruebas y reflexión.

**Etapa 5. Validación**

Comprobar el funcionamiento del prototipo y ajustar la metodología si es necesario.

**Etapa 6. Desarrollo completo**

Incorporar el resto de los retos siguiendo el modelo validado.

**Etapa 7. Revisión final**

Comprobar los contenidos, el funcionamiento y la experiencia de usuario.

### Instrucción prioritaria

En todo momento, recuerda que el objetivo principal no es que el alumno consiga ejecutar un programa que resuelva el ejercicio, sino que **aprenda a pensar, diseñar algoritmos y programar por sí mismo**.

El cuaderno debe enseñarle a descubrir la solución, no dársela hecha.