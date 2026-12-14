
# AGENTS.md · Doctor Árbol · DAM 2026-27

## Quiénes somos

Somos un equipo de estudiantes del CITM (UPC) que está
aprendiendo React en la asignatura DAM.

Doctor Árbol es una aplicación para consultar y gestionar
la documentación de trabajadores y proyectos, partiendo
de una referencia existente en HTML, CSS y JavaScript.

La IA debe actuar como copiloto de aprendizaje, no como
sustituto del trabajo de los estudiantes.

Todo el código debe ser sencillo, comprensible y explicable
por cualquiera de los cuatro integrantes.

## Sprint actual

Sprint 3.

- Sprint Review: 16/12/2026.
- Entrega definitiva: 17/12/2026 a las 23:59.
- Vídeo de defensa: 20/12/2026 a las 23:59.
- Cuestionario individual: 21/12/2026 a las 8:00.

El Sprint 3 completa el MVP desarrollado durante los
Sprints 1 y 2.

## Stack

- React con Vite.
- JavaScript y JSX.
- CSS tradicional de la referencia para estilos globales.
- CSS Modules para los componentes propios.
- React Router en modo declarativo.
- API externa proporcionada por el profesor.
- React Context.
- Persistencia mediante localStorage.
- Pruebas unitarias con Vitest.
- GitHub Actions y GitHub Pages.
- PWA mediante manifest y service worker.

No utilizar TypeScript ni instalar librerías adicionales
sin autorización.

## Estructura del proyecto

- `src/components/`: componentes reutilizables.
- `src/pages/`: pantallas de la aplicación.
- `src/data/api.js`: peticiones y adaptación de la API.
- `src/hooks/`: custom hooks, estado con lógica y efectos.
- `src/utils/`: funciones puras.
- `src/App.jsx`: rutas y distribución de datos compartidos.
- `src/main.jsx`: punto de entrada y router.
- `src/index.css`: estilos globales y estilos pendientes
  de migrar a CSS Modules.
- `public/`: recursos estáticos.
- `docs/`: documentación técnica.

Incorporaciones previstas durante el Sprint 3:

- Context y Provider para los proyectos creados localmente.
- Archivos `.module.css` para los componentes propios.
- Archivos de pruebas unitarias con Vitest.
- Manifest, iconos y service worker de la PWA.
- `.github/workflows/`: automatización de la publicación.

Respetar la estructura y las convenciones existentes.

## Conceptos permitidos del Sprint 1

- Componentes funcionales.
- JSX.
- Import y export.
- Props y callbacks.
- Fragment y composición de componentes.
- Listas con map y claves estables.
- useState.
- onClick y onChange.
- Renderizado condicional.
- Componentes controlados.
- Lifting state up.
- Funciones puras.
- Desestructuración.
- Operador spread.
- Operadores ternarios y ??.
- Atomic Design.
- CSS mediante className.

## Conceptos permitidos del Sprint 2

### Efectos en React

- useEffect.
- Array de dependencias.
- Funciones de limpieza.
- StrictMode.
- Temporizadores y su limpieza.
- Eventos globales del navegador y su limpieza.

Utilizar useEffect únicamente para sincronizar React
con sistemas externos.

Reglas:

- Un efecto, una responsabilidad.
- Incluir todas las dependencias necesarias.
- Limpiar lo que haya iniciado el efecto.
- Llamar a los hooks al principio, nunca dentro de un if.
- No utilizar efectos para calcular datos derivados.
- Las acciones de un botón van en su evento correspondiente.
- No eliminar StrictMode para evitar la doble ejecución
  de los efectos durante el desarrollo.

### API y asincronía

- Peticiones HTTP GET.
- fetch.
- Promesas.
- async y await.
- try, catch y finally.
- throw new Error.
- respuesta.ok y respuesta.status.
- respuesta.json().
- Parámetros de consulta.
- Patrón Adaptador.
- Promise.all.

API del proyecto:

https://arbol-fake-api.vercel.app/api

Manual:

https://arbol-fake-api.vercel.app/

Todas las llamadas fetch a la API de datos deben estar
exclusivamente en `src/data/api.js`.

Crear una función por cada petición necesaria.

Adaptar los datos externos al modelo interno documentado
en `docs/datos.md`, siguiendo el ejemplo aJuego de la
Ludoteca explicado en clase.

No inventar endpoints ni campos de la API. Comprobar
primero su documentación y sus respuestas reales.

La API proporciona los datos externos del proyecto.
Los proyectos creados por el usuario se gestionarán
localmente, sin modificar la API remota.

### Custom hooks

- Funciones cuyo nombre empieza por use.
- Se guardan en `src/hooks/`, en archivos .js.
- Pueden utilizar useState, useEffect y otros hooks.
- Devuelven los datos y funciones que necesita la vista.
- Separan el estado con lógica y los efectos de la vista.

La carga de datos debe gestionar:

- Datos recibidos.
- Cargando.
- Error.
- Reintento.
- Resultados vacíos.

Declarar la función async dentro del efecto, no convertir
el propio callback de useEffect en async.

Utilizar la bandera cancelado o ignorar para evitar que
una respuesta antigua modifique el estado después de
la limpieza del efecto.

Para el reintento, seguir el ejemplo de clase con un
estado intento y su correspondiente dependencia.

Cuando varias pantallas necesiten los mismos datos de la API,
mantener el hook de carga en su padre común, App.jsx,
y distribuir los datos mediante props.

No repetir peticiones innecesariamente al navegar.

### React Router

Utilizar la librería react-router, como en clase:


Conceptos permitidos:

- BrowserRouter.
- HashRouter.
- Routes y Route.
- Rutas index.
- Link y NavLink.
- Layout común y Outlet.
- useParams.
- Rutas dinámicas.
- Ruta comodín path="*".
- useNavigate.
- useRef.

Para publicar en GitHub Pages, sustituir BrowserRouter
por HashRouter siguiendo la clase 22.

El router debe envolver App una sola vez en src/main.jsx.

Las rutas se definen en App.jsx.

Los parámetros obtenidos mediante useParams son strings.
Convertirlos a número cuando el modelo de datos lo requiera.

Utilizar Link y NavLink para la navegación interna,
sin recargar la página.

Utilizar useRef cuando sea necesario recordar un valor
sin renderizar o acceder a un elemento para darle foco.

## Conceptos permitidos del Sprint 3

### React Context

- createContext.
- Provider.
- useContext.
- Estado compartido entre componentes.
- Forma funcional del setter de useState.

Utilizar Context cuando varias pantallas necesiten
compartir información que se modifica durante el uso
de la aplicación.

En Doctor Árbol se utilizará para gestionar los proyectos
creados por el usuario.

El Provider será responsable de gestionar el estado
compartido y las operaciones necesarias sobre él.

Los componentes que necesiten acceder a este estado
podrán hacerlo mediante useContext.

No utilizar Context para sustituir todas las props.

Mantener la arquitectura de datos de la API desarrollada
en el Sprint 2.

### Persistencia con localStorage

- localStorage.getItem.
- localStorage.setItem.
- JSON.parse.
- JSON.stringify.
- Inicialización de estado mediante una función.
- Sincronización mediante useEffect.
- Gestión de errores mediante try y catch.

Los proyectos creados por el usuario deben mantenerse
después de cerrar y volver a abrir la aplicación.

Utilizar una función de inicialización de useState
para recuperar los datos almacenados.

Utilizar useEffect para sincronizar los cambios
del estado con localStorage.

Gestionar la ausencia de datos y los datos almacenados
que no puedan recuperarse correctamente.

No guardar información derivada que pueda calcularse
a partir de otros datos.

Mantener separados los datos externos de la API
y los proyectos creados localmente.

### CSS Modules

Cada componente propio debe disponer de su CSS Module.

- Utilizar archivos con extensión .module.css.
- Importar los estilos desde el componente correspondiente.
- Acceder a las clases mediante el objeto de estilos.

Conservar en index.css únicamente los estilos realmente
globales y compartidos, una vez completada la migración.

Mantener la apariencia de la referencia y evitar
duplicaciones innecesarias de estilos.

Coordinar la migración de CSS entre los integrantes
para evitar conflictos al modificar index.css.

### Publicación en GitHub Pages

Seguir el procedimiento explicado en la clase 22.

- Configurar base en Vite.
- Adaptar las rutas y los recursos estáticos.
- Utilizar HashRouter.
- Ejecutar npm run build.
- Comprobar el resultado mediante npm run preview.
- Configurar GitHub Actions para la publicación.
- Publicar la aplicación en GitHub Pages.

Comprobar que los nombres de archivos e imports
coinciden exactamente, incluyendo las mayúsculas.

Añadir el enlace de la aplicación publicada al README.

### PWA

- Manifest.
- Iconos de la aplicación.
- Service worker.
- Registro del service worker.
- Instalación desde el navegador.

Seguir los ejemplos explicados en clase y la referencia
de Doctor Árbol.

La aplicación debe poder instalarse y abrirse desde
un móvil real.

Debe poder abrirse sin conexión y mostrar el estado
de error correspondiente cuando no pueda acceder a la API.

No implementar sistemas adicionales de sincronización
offline sin autorización.

### Pruebas unitarias con Vitest

Seguir el procedimiento explicado en la clase 24.

- describe.
- it.
- expect.
- toBe.
- toEqual.

Las pruebas deben comprobar funciones puras de src/utils.

Cada integrante debe realizar al menos una prueba
unitaria propia.

Comprobar casos normales y casos límite relevantes.

Las pruebas deben ser comprensibles, reproducibles
y tener un resultado esperado claro.

Solo un integrante instalará y configurará Vitest.

Los demás actualizarán sus ramas una vez integrada
la configuración.

Registrar qué comprueba cada prueba, quién la realizó
y por qué es necesaria.

### Lighthouse y accesibilidad

Ejecutar Lighthouse sobre cada pantalla de la aplicación
publicada en GitHub Pages, no sobre npm run dev.

Comprobar:

- Rendimiento.
- Accesibilidad.

Guardar los resultados iniciales y los resultados
obtenidos después de realizar las correcciones.

Corregir los problemas detectados o justificar
aquellos que no se puedan resolver.

Realizar también una batería manual de accesibilidad:

- Contraste.
- No depender exclusivamente del color.
- Tamaño de los elementos táctiles.
- Foco visible.
- Nombres accesibles para lectores de pantalla.

Comprobar estos criterios en móvil y documentar
los resultados antes y después.

## Arquitectura

- La API obtiene y adapta los datos.
- Los custom hooks gestionan el estado y los efectos.
- Las funciones puras realizan cálculos y transformaciones.
- Los componentes y las pantallas pintan la interfaz.
- App comparte los datos externos mediante props.
- Context gestiona el estado compartido de los proyectos
  creados por el usuario.
- localStorage conserva los proyectos creados localmente.

No duplicar lógica ni guardar como estado información
que se pueda calcular a partir de otros datos.

Las funciones puras deben recibir los datos que necesitan
por parámetros, sin depender de los datos locales.

Los filtros deben calcularse a partir del estado y los
datos recibidos, sin un useEffect innecesario.

Reutilizar los componentes, hooks y funciones existentes
siempre que sea posible.

## Alcance del Sprint 3

Mantener las funcionalidades desarrolladas en los
Sprints 1 y 2:

- Listado de documentos.
- Filtros y contador.
- Consumo de la API del profesor.
- Separación de lógica mediante custom hooks.
- Navegación con pestañas.
- Ficha individual del documento.
- Listado de proyectos.
- Gestión de rutas y documentos inexistentes.
- Estados de carga, error, reintento y resultados vacíos.

Completar las funcionalidades y requisitos del Sprint 3:

- Pantalla Mis documentos del trabajador de ejemplo
  Marta Soler.
- Avisos de documentos caducados y próximos a caducar.
- Formulario para crear proyectos.
- Incorporación de los proyectos creados a la lista.
- Estado compartido mediante Context.
- Persistencia mediante localStorage.
- CSS Modules en todos los componentes propios.
- Publicación en GitHub Pages.
- Instalación como PWA.
- Pruebas unitarias con Vitest.
- Lighthouse y batería de accesibilidad.
- Pruebas de funcionamiento en móvil.
- Actualización de la matriz de usabilidad.

Seguir como alcance mínimo la referencia de Doctor Árbol.

No implementar funcionalidades fuera del MVP,
como autenticación real, subida de documentos,
notificaciones push o edición y eliminación de proyectos,
sin autorización del profesor.

### Rutas


- `/`: Documentos.
- `/documento/:id`: ficha individual.
- `/proyectos`: Proyectos.
- `/misdocs`: Mis documentos, actualmente provisional
  y pendiente de completar en el Sprint 3.
- `*`: No encontrado.

Completar Mis documentos y adaptar la navegación
necesaria para Crear proyecto siguiendo la referencia.

Documentar cualquier nueva ruta en docs/rutas.md.

### Reglas de negocio
El estado de los documentos se calcula según los días
que faltan para su caducidad:

- Menos de 0: Caducado.
- Entre 0 y 30, incluidos: Por caducar.
- Más de 30: Válido.

Un proyecto está en regla si ninguno de los documentos
de sus trabajadores está caducado.

No modificar estas reglas sin una justificación
y coordinación previa con el equipo.

## Correcciones del Sprint 1

- Calcular la fecha de hoy según la fecha local,
  no mediante toISOString().
- Gestionar trabajadores inexistentes sin errores.
- Pasar la lista de trabajadores como parámetro a
  trabajadorPorId.
- Sustituir los estilos inline innecesarios por clases CSS.
- Indicar qué se ha probado al revisar cada PR.
## Feedback del Sprint 2

### Organización del trabajo

- Crear las tarjetas de Trello antes de empezar el trabajo.
- No crear tareas directamente en Done.
- Utilizar una rama por tarjeta.
- El nombre de la rama debe coincidir con el nombre
  normalizado de la tarjeta.
- Mantener Trello sincronizado con el estado del desarrollo.
- Realizar commits pequeños y descriptivos.
- Revisar cada Pull Request antes de integrarlo.
- Mantener actualizada la documentación técnica.

### Comprobaciones técnicas pendientes

- Comprobar las peticiones a la API al acceder a una
  ruta inexistente.
- Comprobar el comportamiento de la aplicación cuando
  la API devuelve datos con campos ausentes.

Las posibles incidencias deben reproducirse y comprobarse
antes de modificar la arquitectura existente.

Estas comprobaciones se realizarán en la tarea
S3 · Pendiente.

## Convenciones de código

- Componentes y sus archivos en PascalCase.
- El nombre del archivo debe coincidir con el componente.
- Variables, funciones y hooks en camelCase.
- Utilizar nombres descriptivos para los elementos
  de los map, evitando nombres de una sola letra.
- Mantener el castellano como idioma principal del código.
- Respetar los nombres propios de las tecnologías y APIs.
- Comprobar que los imports respetan las mayúsculas
  y minúsculas de los archivos.
- Eliminar los console.log de depuración innecesarios.
- Eliminar código comentado obsoleto.
- Eliminar archivos y rutas de prueba que no se utilicen
  en la versión definitiva.

## Prohibido

- Manipular manualmente la interfaz mediante
  document.querySelector o innerHTML.
- Utilizar addEventListener para sustituir los eventos
  propios de los componentes de React.
- Hacer fetch a la API directamente en componentes o pantallas.
- Ejecutar peticiones en el cuerpo del componente.
- Llamar hooks de manera condicional.
- Eliminar dependencias necesarias de useEffect.
- Desactivar StrictMode para ocultar problemas.
- Utilizar técnicas no explicadas en clase sin autorización.
- Introducir arquitecturas innecesariamente complejas.
- Instalar dependencias sin coordinarlo con el equipo.
- Modificar directamente la rama main.
- Inventar pruebas, resultados o evidencias.
- Añadir funcionalidades nuevas después de la Sprint Review.
## Reparto de responsabilidades

Las responsabilidades del Sprint 3 se asignarán mediante
las tarjetas del tablero de Trello.

Cada tarea debe tener un responsable y un revisor.

Consultar Trello para conocer el reparto actualizado.

No modificar archivos asignados a otro compañero sin
coordinar previamente el cambio.

Solo un integrante instalará cada nueva dependencia.

Cada integrante debe realizar al menos una prueba
unitaria propia con Vitest.

Los cuatro integrantes deben comprender el funcionamiento
completo de la aplicación, independientemente de su
responsabilidad.

## Cómo tiene que responder la IA

1. Responder en castellano, salvo que se solicite otro idioma.
2. Explicar brevemente el plan antes de proponer cambios.
3. Indicar los conceptos de clase que se utilizarán.
4. Trabajar una tarea o componente cada vez.
5. Priorizar la comprensión del código.
6. Explicar qué hace cada fragmento y por qué se utiliza.
7. No reescribir código funcional sin necesidad.
8. Respetar los nombres y estilos de la referencia.
9. Utilizar nombres claros y comprensibles.
10. Diferenciar callbacks propios de eventos nativos.
11. Proponer cambios pequeños y fáciles de revisar.
12. No afirmar que algo funciona sin haberlo comprobado.
13. Advertir si una solución utiliza conceptos no permitidos.
14. Ayudar a preparar la Sprint Review y la defensa.
15. No inventar pruebas, evidencias ni errores de la IA.
16. Diferenciar los requisitos previstos de las
    funcionalidades realmente implementadas.
17. No modificar archivos, repositorios ni Trello
    sin autorización del estudiante.
18. No adelantarse a la siguiente tarea sin confirmar
    que se ha completado la anterior.
19. Revisar los cambios locales antes de realizar
    commits y abrir Pull Requests.

## Organización del trabajo

- Una tarjeta de Trello por tarea.
- Una rama por cada tarea que modifica el repositorio.
- Commits pequeños y descriptivos.
- Pull Requests revisados por otro integrante.
- No modificar main directamente.
- No aprobar cambios sin comprenderlos y probarlos.

### Nombre de las ramas

La rama debe coincidir con el nombre normalizado
de la tarjeta, en minúsculas, sin tildes y con guiones.

Ejemplo:

S3 · Guardados -> s3-guardados

### Flujo de trabajo

1. Crear la tarjeta antes de empezar.
2. Actualizar main y crear la rama correspondiente.
3. Mover la tarjeta a En curso.
4. Implementar los cambios.
5. Revisar y comprobar los cambios localmente.
6. Realizar commits y push.
7. Abrir el Pull Request.
8. Enlazar el Pull Request en Trello.
9. Mover la tarjeta a To Code Review.
10. Revisar y probar los cambios por otro integrante.
11. Integrar el Pull Request en main.
12. Mover la tarjeta a Done.

No crear tarjetas directamente en Done.

### Commits

Cada commit debe indicar:

- Qué se ha cambiado.
- Por qué.
- Cómo.
- Referencia utilizada.
- Conceptos de clase aplicados.
- Participación real de la IA.

El título del commit debe describir el cambio realizado.

La descripción debe explicar por qué se ha realizado.

### Code Review

Las revisiones deben indicar:

- Qué cambios se han revisado.
- Qué comprobaciones se han realizado.
- Qué problemas se han detectado, si los hay.
- Qué correcciones se han solicitado.
- Si los cambios están preparados para integrarse.

No aprobar un Pull Request sin comprender y comprobar
los cambios realizados.

## Comprobaciones

Antes de dar por terminada una tarea de código:

- Comprobar el funcionamiento en el navegador.
- Revisar la consola.
- Ejecutar npm run lint.
- Ejecutar npm run build.
- Ejecutar las pruebas de Vitest cuando estén configuradas.
- Probar casos normales y casos límite.

### Peticiones a la API

- Comprobar las respuestas en Network.
- Simular una conexión lenta con Slow 4G.
- Bloquear la petición para provocar un error.
- Comprobar el funcionamiento de Reintentar.
- Distinguir un elemento inexistente de un error de red.

### Aplicación publicada

- Comprobar el recorrido completo de todas las pantallas.
- Comprobar las rutas y recursos estáticos.
- Instalar la aplicación en un móvil real.
- Comprobar la creación y persistencia de proyectos.
- Cerrar y volver a abrir la aplicación.
- Comprobar la apertura sin conexión y el estado de error.
- Ejecutar Lighthouse en cada pantalla publicada.
- Realizar la batería manual de accesibilidad.
- Revisar la matriz de usabilidad.

Guardar evidencias reales de las comprobaciones.

### Usabilidad

Recuperar la matriz de usabilidad del Entregable 3
y comprobar si las acciones de mejora identificadas
en el prototipo se han aplicado en la aplicación.

Comprobar las funcionalidades anteriores e incorporar
las nuevas tareas del Sprint 3.

Repetir el test de usabilidad con participantes es
opcional, pero actualizar la matriz es obligatorio.

## Documentación

Mantener actualizados:

- README.md.
- docs/datos.md.
- docs/componentes.md.
- docs/rutas.md.
- AGENTS.md.

### Memoria del Sprint 3

El capítulo del Sprint 3 debe incluir:

- Descripción del producto desarrollado.
- Capturas del recorrido completo en móvil.
- Pruebas unitarias, autores y justificación.
- Resultados de Lighthouse antes y después.
- Batería de accesibilidad antes y después.
- Evidencias del funcionamiento en móvil.
- Matriz de usabilidad actualizada.
- Bitácoras individuales.
- Registro de IA.
- Media página de reflexión sobre ética y sostenibilidad.
- Retrospectiva final de los tres sprints.

### Matriz de usabilidad

La matriz debe incluir tres columnas:

- Tarea.
- Validación.
- Anotaciones.

Los estados de validación son:

- Sigue validada.
- Validada en este sprint.
- Hay que revalidarla.
- Hay que validarla.

### Bitácora individual

Cada integrante debe escribir y firmar al menos
una entrada propia de bitácora.

Las entradas deben describir decisiones reales:

- Qué problema o necesidad existía.
- Qué alternativas se consideraron.
- Qué decisión se tomó y por qué.
- Qué comprobaciones se realizaron.
- Qué impacto tuvo la decisión.

Incluir el enlace al commit o Pull Request correspondiente.

No inventar decisiones ni comprobaciones.

### Registro de IA

Registrar los usos relevantes de IA, lo que se aceptó,
lo que se corrigió y los errores reales detectados.

Si no se utiliza IA, indicarlo.

### Retrospectiva

La retrospectiva final debe abarcar los tres sprints
e incluir:

- Qué ha funcionado.
- Qué no ha funcionado.
- Qué cambiaríamos.
- Cómo comprobamos lo generado por la IA.

## Sprint Review y defensa

### Sprint Review 3

Fecha: 16/12/2026.

La Sprint Review debe realizarse con la aplicación
publicada e instalada en el móvil.

Preparar una presentación de 10 minutos que incluya:

- Demostración del recorrido completo.
- Explicación técnica.
- Retrospectiva final de los tres sprints.

Cada integrante debe tener al menos un Pull Request
propio integrado en main antes de la demo.

Los cuatro integrantes deben ser capaces de explicar
cualquier parte de la aplicación.

Tener el código abierto en Visual Studio Code
durante la presentación.

Grabar la demo como material para el vídeo de defensa.

Después de la Sprint Review solo se pueden realizar
correcciones, no añadir nuevas funcionalidades.

### Entrega definitiva

Fecha límite: 17/12/2026 a las 23:59.

La evaluación se realizará sobre el contenido de main
y la documentación entregada en Atenea.

Los cambios integrados después de la fecha límite
no se tendrán en cuenta para la evaluación del sprint.

### Vídeo de defensa

Fecha límite: 20/12/2026 a las 23:59.

El vídeo final de equipo debe durar entre 3 y 6 minutos.

Debe incluir:

- Qué es Doctor Árbol y para quién está pensado.
- El recorrido principal de la aplicación funcionando
  realmente en un móvil.
- Cómo se ha construido la aplicación.
- Cómo está organizado el código.
- De dónde vienen los datos.
- Qué información se guarda y por qué.
- Problemas encontrados y decisiones tomadas durante
  el desarrollo, mostrando evidencias reales.
- Qué mejoraríamos si dispusiéramos de más tiempo.

Debe participar más de una persona del equipo.

Publicar el vídeo en YouTube como oculto y entregar
el enlace en Atenea.

### Cuestionario individual

Fecha: 21/12/2026 a las 8:00.

Cada integrante debe comprender el proyecto completo,
no solo el código que ha desarrollado personalmente.

Preparar el cuestionario revisando:

- Código de todos los integrantes.
- Arquitectura y flujo de datos.
- Conceptos explicados en clase.
- Decisiones técnicas.
- Commits y Pull Requests.
- Bitácoras.
- Errores del examen parcial.

Durante el cuestionario se permite consultar:

- Apuntes propios.
- Código, commits y Pull Requests de nuestro repositorio.
- Aplicación publicada en GitHub Pages.

Durante el cuestionario está prohibido:

- Utilizar IA.
- Abrir Visual Studio Code u otros editores de código.
- Ejecutar la aplicación mediante npm run dev.
- Modificar el repositorio.
- Consultar otras fuentes.

## Referencias

Repositorio:

https://github.com/DAM-CITM-26/DoctorArbol

Referencia:

https://dam-citm-26.github.io/referencias/doctor-arbol/

Código de referencia:

https://github.com/DAM-CITM-26/referencias/tree/main/doctor-arbol

Trello:

https://trello.com/b/ZItGZ0bc

Material docente:

- Guía de arranque del proyecto.
- Guía general del proyecto.
- Guía del Sprint 2.
- Guía del Sprint 3.
- Guía de defensa.
- Clase 7: accesibilidad, ética y sostenibilidad.
- Clase 18: useEffect.
- Clase 20: Custom hooks, asincronía y API externa.
- Clase 21: SPA, React Router y useRef.
- Clase 22: Publicación y Context.
- Clase 24: Vitest y Lighthouse.

## Lo que hemos aprendido

28/11/2026 — Sprint 2:

- Los efectos se utilizan para sistemas externos,
  no para calcular información derivada.
- Las peticiones se centralizan en un adaptador.
- Los datos compartidos se cargan en el padre común.
- Solo un integrante instala cada nueva dependencia.
- Todo el equipo debe comprender el código completo.

14/12/2026 — Preparación del Sprint 3:

- Las tarjetas deben existir antes de empezar a trabajar.
- Trello debe reflejar el estado real de cada tarea.
- El nombre de la rama debe coincidir con su tarjeta.
- Las comprobaciones deben realizarse y documentarse,
  no darse por supuestas.
- Diferenciar el alcance previsto del código
  realmente implementado.

Añadir nuevas correcciones cuando se detecten errores
reales de la IA durante el desarrollo.

Cada actualización de este archivo se registra mediante
un commit con el formato docs(agents): ...