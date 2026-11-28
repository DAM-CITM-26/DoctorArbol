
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

Sprint 2.

- Sprint Review: 02/12/2026.
- Entrega definitiva: 03/12/2026 a las 23:59.

## Stack

- React con Vite.
- JavaScript y JSX.
- CSS tradicional de la referencia.
- React Router en modo declarativo.
- API externa proporcionada por el profesor.

No utilizar TypeScript ni instalar librerías adicionales
sin autorización.

## Estructura del proyecto

- `src/components/`: componentes reutilizables.
- `src/pages/`: pantallas de la aplicación.
- `src/data/api.js`: peticiones y adaptación de la API.
- `src/data/`: datos de ejemplo para desarrollo provisional.
- `src/hooks/`: custom hooks, estado con lógica y efectos.
- `src/utils/`: funciones puras.
- `src/App.jsx`: rutas y distribución de datos compartidos.
- `src/main.jsx`: punto de entrada y BrowserRouter.
- `src/index.css`: estilos.
- `docs/`: documentación técnica.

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

API del proyecto:

https://arbol-fake-api.vercel.app/api

Manual:

https://arbol-fake-api.vercel.app/

Todas las llamadas fetch deben estar exclusivamente
en `src/data/api.js`.

Crear una función por cada petición necesaria.

Adaptar los datos externos al modelo interno documentado
en `docs/datos.md`, siguiendo el ejemplo aJuego de la
Ludoteca explicado en clase.

No inventar endpoints ni campos de la API. Comprobar
primero su documentación y sus respuestas reales.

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

Cuando varias pantallas necesiten los mismos datos,
llamar al hook de carga en su padre común, App.jsx,
y distribuir los datos mediante props.

No repetir peticiones innecesariamente al navegar.

### React Router

Utilizar la librería react-router, como en clase:

npm install react-router

Solo Santiago instala esta dependencia, en su rama
s2-router, y sube package.json y package-lock.json.

Una vez integrado su PR en main, debe avisar al equipo.
Los demás actualizarán sus ramas y ejecutarán npm install,
sin instalar React Router por separado.

Conceptos permitidos:

- BrowserRouter.
- Routes y Route.
- Rutas index.
- Link y NavLink.
- Layout común y Outlet.
- useParams.
- Rutas dinámicas.
- Ruta comodín path="*".
- useNavigate.
- useRef.

BrowserRouter debe envolver App una sola vez
en src/main.jsx.

Las rutas se definen en App.jsx.

Los parámetros obtenidos mediante useParams son strings.
Convertirlos a número cuando el modelo de datos lo requiera.

Utilizar Link y NavLink para la navegación interna,
sin recargar la página.

Utilizar useRef cuando sea necesario recordar un valor
sin renderizar o acceder a un elemento para darle foco.

## Arquitectura

- La API obtiene y adapta los datos.
- Los custom hooks gestionan el estado y los efectos.
- Las funciones puras realizan cálculos y transformaciones.
- Los componentes y las pantallas pintan la interfaz.

No duplicar lógica ni guardar como estado información
que se pueda calcular a partir de otros datos.

Las funciones puras deben recibir los datos que necesitan
por parámetros, sin depender de los datos locales.

Los filtros deben calcularse a partir del estado y los
datos recibidos, sin un useEffect innecesario.

## Alcance del Sprint 2

- Mantener el listado de documentos del Sprint 1.
- Mantener los filtros y el contador.
- Consumir la API del profesor.
- Refactorizar la lógica mediante custom hooks.
- Crear la navegación con pestañas.
- Crear la ficha individual del documento.
- Crear la pantalla Proyectos.
- Gestionar rutas y documentos inexistentes.
- Mostrar carga, error, reintento y resultados vacíos.
- Corregir los problemas indicados en el Sprint 1.

Rutas previstas:

- `/`: Documentos.
- `/documento/:id`: ficha individual.
- `/proyectos`: Proyectos.
- `/misdocs`: pantalla provisional del Sprint 3.
- `*`: No encontrado.

El estado de los documentos se calcula según los días
que faltan para su caducidad:

- Menos de 0: Caducado.
- Entre 0 y 30, incluidos: Por caducar.
- Más de 30: Válido.

Un proyecto está en regla si ninguno de los documentos
de sus trabajadores está caducado.

## Correcciones del Sprint 1

- Calcular la fecha de hoy según la fecha local,
  no mediante toISOString().
- Gestionar trabajadores inexistentes sin errores.
- Pasar la lista de trabajadores como parámetro a
  trabajadorPorId.
- Sustituir los estilos inline innecesarios por clases CSS.
- Indicar qué se ha probado al revisar cada PR.

## Prohibido

- Manipular manualmente la interfaz mediante
  document.querySelector o innerHTML.
- Utilizar addEventListener para sustituir los eventos
  propios de los componentes de React.
- Hacer fetch directamente en componentes o pantallas.
- Ejecutar peticiones en el cuerpo del componente.
- Llamar hooks de manera condicional.
- Eliminar dependencias necesarias de useEffect.
- Desactivar StrictMode para ocultar problemas.
- Utilizar técnicas no explicadas en clase sin autorización.
- Introducir arquitecturas innecesariamente complejas.

## Reservado para el Sprint 3

- React Context.
- Persistencia mediante localStorage.
- CSS Modules.
- Pruebas unitarias con Vitest.
- Pantalla funcional de Mis documentos.
- Formulario para crear proyectos.
- Guardado de proyectos nuevos.
- Publicación en GitHub Pages.
- Instalación como PWA.
- Lighthouse.

No adelantar estas funcionalidades sin autorización.

## Reparto de responsabilidades

Joel:
- Base técnica.
- AGENTS.md.
- Modelo de datos.
- Adaptador de la API.
- Hook de datos compartidos.
- Fecha local.

Adrián:
- Refactorización de Documentos.
- Filtros y hooks de documentos.
- Ficha individual.
- Componentes del listado.

Jorge:
- Pantalla Proyectos.
- Lógica de proyectos.
- Componentes visuales de carga, error y reintento.

Santiago:
- Instalación de React Router.
- Layout y navegación.
- Rutas.
- Página No encontrado.
- Integración de las pantallas.

No modificar archivos asignados a otro compañero sin
coordinar previamente el cambio.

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
14. Ayudar a preparar preguntas para la Sprint Review.
15. No inventar pruebas, evidencias ni errores de la IA.

## Organización del trabajo

- Una tarjeta de Trello por tarea.
- Una rama por tarea.
- Commits pequeños y descriptivos.
- Pull Requests revisados por otro integrante.
- No modificar main directamente.
- No aprobar cambios sin comprenderlos y probarlos.

Cada commit debe indicar:

- Qué se ha cambiado.
- Por qué.
- Cómo.
- Referencia utilizada.
- Conceptos de clase aplicados.
- Participación real de la IA.

## Comprobaciones

Antes de dar por terminada una tarea:

- Comprobar el funcionamiento en el navegador.
- Revisar la consola.
- Ejecutar npm run lint.
- Ejecutar npm run build.
- Probar casos normales y casos límite.

Para las peticiones a la API:

- Comprobar las respuestas en Network.
- Simular una conexión lenta con Slow 4G.
- Bloquear la petición para provocar un error.
- Comprobar el funcionamiento de Reintentar.
- Distinguir un elemento inexistente de un error de red.

## Documentación

Mantener actualizados:

- README.md.
- docs/datos.md.
- docs/componentes.md.
- docs/rutas.md.
- AGENTS.md.

Cada integrante debe escribir su propia bitácora.

Registrar los usos relevantes de IA, lo que se aceptó,
lo que se corrigió y los errores reales detectados.

Si no se utiliza IA, indicarlo.

La retrospectiva debe incluir:

- Qué mantenemos.
- Qué cambiamos.
- Cómo comprobamos lo generado por la IA.

Los cuatro integrantes deben ser capaces de explicar
cualquier parte de la aplicación durante la Review.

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
- Clase 18: useEffect.
- Clase 20: Custom hooks, asincronía y API externa.
- Clase 21: SPA, React Router y useRef.

## Lo que hemos aprendido

28/11/2026 — Sprint 2:

- Los efectos se utilizan para sistemas externos,
  no para calcular información derivada.
- Las peticiones se centralizan en un adaptador.
- Los datos compartidos se cargan en el padre común.
- Solo un integrante instala cada nueva dependencia.
- Todo el equipo debe comprender el código completo.

Añadir nuevas correcciones cuando se detecten errores
reales de la IA durante el desarrollo.

Cada actualización de este archivo se registra mediante
un commit con el formato docs(agents): ...
