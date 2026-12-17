# Mapa de componentes — Doctor Árbol

## Sprint 1 — Pantalla Documentos

Componentes necesarios para desarrollar la pantalla principal de Doctor Árbol en React, tomando como referencia el archivo `js/componentes.js`.

## Componentes

| Función de la referencia                      | Archivo en React                        | Nivel Atomic Design |
|-----------------------------------------------|-------------------------------------------|------------|
| `EtiquetaEstado({ estado })`                  | `src/components/EtiquetaEstado.jsx`       | Átomo      |
| `Vacio({ icono, texto })`                     | `src/components/Vacio.jsx`                | Átomo      |
| `FilaDocumento({ documento, hoy })`           | `src/components/FilaDocumento.jsx`        | Molécula   |
| `Chips({ nombre, opciones, valor })`          | `src/components/Chips.jsx`                | Molécula   |
| `ListaDocumentos({ documentos, hoy, vacio })` | `src/components/ListaDocumentos.jsx`      | Organismo  |
| `PantallaDocumentos({ estado })`              | `src/pages/Inicio.jsx`                    | Pantalla   |


## Props de los componentes

| Componente        | Props en React                 | Función                                                  |
|-------------------|--------------------------------|----------------------------------------------------------|
| EtiquetaEstado    | `estado`                       | Muestra si un documento: válido, por caducar, ha caducado|
| Vacio             | `icono`, `texto`               | Muestra un mensaje cuando no hay resultados.             |
| FilaDocumento     | `documento`, `hoy`             | Muestra los datos de un documento y su estado.           |
| Chips             | `opciones`, `valor`, `onCambio`| Permite seleccionar el filtro de documentos.             |
| ListaDocumentos   | `documentos`, `hoy`, `vacio`   | Muestra las filas de documentos o el mensaje vacío.      |
| Inicio            | Sin props inicialmente         | Contiene la pantalla Documentos y gestiona el filtro.    |

## Estado de React

La pantalla Inicio gestionará el filtro seleccionado mediante `useState`.

- Estado: `filtro`
- Valor inicial: `"Todos"`
- Función para actualizarlo: `setFiltro`
- Componente propietario: `src/pages/Inicio.jsx`

El estado se pasará a Chips mediante props:
- `valor`: filtro seleccionado.
- `onCambio`: función que permite cambiar el filtro.

Cuando el usuario seleccione otro filtro, React actualizará la lista de documentos mostrados.

## Funciones de lógica

Las funciones de lógica se implementarán en `src/utils/`, separadas de los componentes visuales.

| Función original       | Responsabilidad                                          |
|------------------------|----------------------------------------------------------|
| `trabajadorPorId()`    | Buscar un trabajador a partir de su identificador.       |
| `dentroDeDias()`       | Obtener una fecha relativa a la fecha actual.            |
| `estadoDocumento()`    | Determinar el estado de un documento según su caducidad. |
| `filtrarPorEstado()`   | Filtrar los documentos por el estado seleccionado.       |
| `fechaCorta()`         | Formatear una fecha para mostrarla en la interfaz.       |

## Datos

Los datos de ejemplo se guardarán en `src/data/`.

Para la pantalla Documentos necesitamos:

- `DOCUMENTOS`: listado de documentos y sus propiedades.
- `TRABAJADORES`: información de los trabajadores asociados a cada documento.

Los datos procederán del archivo `js/datos.js` de la referencia oficial.

## Jerarquía de componentes

Inicio (Pantalla)
- Chips (Molécula)
- ListaDocumentos (Organismo)
  - FilaDocumento (Molécula)
    - EtiquetaEstado (Átomo)
  - Vacio (Átomo, cuando no hay resultados)

## Alcance del Sprint 1

La pantalla debe mostrar los documentos y permitir filtrarlos por:

- Todos
- Válido
- Por caducar
- Caducado


## Sprint 2 — Ficha individual del documento (A2)

### Objetivo

Crear una pantalla que permita consultar la información
de un documento seleccionado desde su identificador.

### Custom hook useDocumento

Archivo: `src/hooks/useDocumento.js`

- Obtiene el ID de la URL mediante useParams().
- Convierte el ID a número.
- Busca el documento mediante find().
- Obtiene el trabajador asociado.
- Filtra los proyectos relacionados con el trabajador.
- Calcula el estado y la fecha del documento.
- No realiza nuevas peticiones a la API.

### Pantalla Documento

Archivo: `src/pages/Documento.jsx`

Props:
- documentos
- trabajadores
- proyectos
- hoy
- cargando

La pantalla muestra:
- Nombre y tipo del documento.
- Estado y fecha de caducidad.
- Nombre y puesto del trabajador.
- Proyectos relacionados.
- Enlace para volver al listado.

### Casos especiales

- Cargando: muestra un mensaje de carga.
- Documento inexistente: muestra un mensaje y un enlace de vuelta.
- Trabajador inexistente: muestra "Trabajador desconocido".
- Sin proyectos relacionados: muestra un mensaje informativo.

### Navegación

Ruta prevista: `/documento/:id`

Se utiliza React Router mediante useParams y Link.

La configuración de las rutas en App.jsx corresponde
a la integración del equipo.

### Comprobaciones

- ESLint: sin errores.
- Build: compilación correcta.
- Corregido el enlace de vuelta solicitado en el PR #24.

### Pendiente

- Comprobar la navegación con las rutas integradas.
- Verificar el funcionamiento con datos reales de la API.
- Obtener la aprobación final del PR #24.


## Sprint 2 — Mapa actualizado de componentes

### Objetivo

En el Sprint 2 se amplía la estructura de Doctor Árbol
para incorporar la navegación entre pantallas, la carga
de datos desde una API, la ficha individual de documentos
y el listado de proyectos.

La aplicación separa la obtención de datos, la lógica
y los componentes visuales.

### Componentes nuevos

| Componente | Archivo | Props | Responsabilidad |
| --- | --- | --- | --- |
| Layout | `src/components/Layout.jsx` | `cargando`, `error`, `reintentar` | Muestra la cabecera, el contenido de la ruta activa y las pestañas de navegación. |
| Navegacion | `src/components/Navegacion.jsx` | Ninguna | Genera las pestañas con `NavLink` y marca la ruta activa. |
| NoEncontrado | `src/pages/NoEncontrado.jsx` | Ninguna | Muestra un mensaje y un enlace de regreso cuando la ruta no existe. |
| Documento | `src/pages/Documento.jsx` | `documentos`, `trabajadores`, `proyectos`, `hoy`, `cargando` | Muestra la ficha individual de un documento. |
| Proyectos | `src/pages/Proyectos.jsx` | `proyectos`, `documentos`, `hoy` | Muestra el listado de proyectos y calcula si tienen la documentación en regla. |
| TarjetaProyecto | `src/components/TarjetaProyecto.jsx` | `proyecto`, `enRegla` | Muestra el nombre, cliente, número de trabajadores y estado de un proyecto. |
| EstadoCarga | `src/components/EstadoCarga.jsx` | `cargando`, `error`, `reintentar`, `children` | Gestiona los estados de carga, error y reintento de la API. |

### Navegación con React Router

El componente `App.jsx` define las rutas de la aplicación.

| Ruta | Pantalla |
| --- | --- |
| `/` | Inicio, listado de documentos |
| `/documento/:id` | Documento, ficha individual |
| `/proyectos` | Proyectos |
| `/misdocs` | Vacio, funcionalidad prevista para Sprint 3 |
| `*` | NoEncontrado |

`BrowserRouter` se encuentra en `src/main.jsx`.

`App.jsx` utiliza `Routes` y `Route` para definir
las pantallas disponibles.

`Layout` utiliza `Outlet` para mostrar el contenido
de la ruta seleccionada sin repetir la cabecera
ni la navegación.

`Navegacion` utiliza `NavLink` para identificar
la pestaña activa sin necesitar un estado propio.

### Jerarquía de componentes

App
- Layout
  - EstadoCarga
    - Outlet (contenido de la ruta activa)
      - Inicio
        - Chips
        - ListaDocumentos
          - FilaDocumento
            - EtiquetaEstado
          - Vacio
      - Documento
        - EtiquetaEstado
        - Vacio (documento inexistente)
      - Proyectos
        - TarjetaProyecto
        - Vacio (sin proyectos)
      - NoEncontrado
        - Vacio
      - Vacio (ruta /misdocs)
  - Navegacion

La ruta activa determina qué pantalla se muestra
dentro de `Outlet`.

### Dónde vive el estado de React

El estado se distribuye según la responsabilidad
de cada funcionalidad.

| Estado | Propietario | Función |
| --- | --- | --- |
| `trabajadores` | `useDatos`, utilizado en App | Guarda los trabajadores obtenidos de la API. |
| `documentos` | `useDatos`, utilizado en App | Guarda los documentos obtenidos de la API. |
| `proyectos` | `useDatos`, utilizado en App | Guarda los proyectos obtenidos de la API. |
| `cargando` | `useDatos`, utilizado en App | Indica si se están cargando los datos. |
| `error` | `useDatos`, utilizado en App | Guarda el error de una petición. |
| `intento` | `useDatos`, utilizado en App | Permite volver a ejecutar la carga de datos. |
| `filtro` | `useDocumentos`, utilizado en Inicio | Guarda el filtro seleccionado en la pantalla Documentos. |

### Estado global de la aplicación

Archivo: `src/hooks/useDatos.js`

`useDatos` centraliza los datos compartidos por las pantallas.

Utiliza:
- `useState` para guardar datos y estados de carga.
- `useEffect` para realizar las peticiones.
- `Promise.all` para cargar las tres colecciones en paralelo.
- `reintentar()` para repetir la carga si se produce un error.

El hook se utiliza una sola vez en `App.jsx`.

`App` distribuye los datos a las pantallas mediante props,
evitando que cada componente tenga que consultar
la API por separado.

También obtiene `hoy` mediante `hoyLocal()`,
para calcular los estados de caducidad.

### Estado local de Documentos

Archivo: `src/hooks/useDocumentos.js`

`useDocumentos` gestiona el estado `filtro`,
con valor inicial `"Todos"`.

Devuelve:
- `filtro`
- `setFiltro`
- `documentosFiltrados`
- `filas`

`Inicio.jsx` utiliza este hook y pasa a `Chips`
el filtro seleccionado y la función `setFiltro`.

Cuando cambia el filtro, React vuelve a renderizar
el listado con los documentos correspondientes.

Las filas y los documentos filtrados son valores
calculados a partir de las props y el filtro;
no se almacenan en estados independientes.

### Ficha individual del documento

Archivo: `src/hooks/useDocumento.js`

`useDocumento` utiliza `useParams()` para obtener
el identificador del documento desde la URL.

A partir de los datos recibidos calcula:
- El documento seleccionado.
- El trabajador asociado.
- Los proyectos relacionados.
- El estado de caducidad.
- La fecha formateada.

No utiliza `useState` ni realiza nuevas peticiones
a la API.

La pantalla `Documento.jsx` recibe los datos
desde `App.jsx` mediante props.

Si el documento no existe, muestra el componente
`Vacio` y un enlace para volver al listado.

### Pantalla Proyectos

Archivo: `src/pages/Proyectos.jsx`

La pantalla recibe proyectos, documentos y fecha
actual mediante props.

Utiliza la función `proyectoEnRegla()` para calcular
si cada proyecto tiene su documentación en regla.

Después utiliza `map()` para generar un componente
`TarjetaProyecto` por cada proyecto.

`TarjetaProyecto` muestra el resultado recibido
mediante la prop `enRegla`.

Ni `Proyectos` ni `TarjetaProyecto` almacenan
un estado propio.

#### Lógica de proyectos

Archivo: `src/utils/proyectos.js`

La función `proyectoEnRegla(proyecto, documentos, hoy)`:

- Selecciona con `filter()` los documentos de los trabajadores
  del proyecto, comprobando su pertenencia con `includes()`.
- Utiliza `every()` y `estadoDocumento()` para comprobar
  que ninguno esté caducado.
- Devuelve `true` si ninguno está caducado y `false`
  si encuentra alguno caducado.
- Sin documentos devuelve `true`, siguiendo la referencia.

Es una función pura: recibe los datos por parámetros
y no modifica los valores recibidos.

### Gestión de carga y errores

Archivo: `src/components/EstadoCarga.jsx`

Este componente recibe los valores `cargando`
y `error` desde `Layout`, que a su vez los
recibe desde `App.jsx`.

Su comportamiento es:

- Si `cargando` es true, muestra "Cargando datos…".
- Si existe `error`, muestra el mensaje y el botón
  "Reintentar".
- Si no hay carga ni error, muestra `children`.

El botón de reintento utiliza la función
`reintentar()` de `useDatos`.

`EstadoCarga` no guarda estados propios:
únicamente representa la información que recibe.

### Resumen de responsabilidades

- `useDatos`: obtiene y almacena los datos de la API.
- `App`: configura las rutas y reparte los datos.
- `Layout`: muestra la estructura común de las pantallas.
- `Navegacion`: permite cambiar de sección.
- `EstadoCarga`: muestra los estados de carga y error.
- `useDocumentos`: gestiona el filtro del listado.
- `useDocumento`: prepara la información de una ficha.
- `Inicio`, `Documento` y `Proyectos`: representan pantallas.
- `FilaDocumento` y `TarjetaProyecto`: representan elementos individuales.
- `NoEncontrado` y `Vacio`: muestran estados sin contenido.

De esta forma, cada componente tiene una responsabilidad
concreta y la aplicación evita duplicar la lógica
de carga de datos y de navegación.

## Sprint 3 — Arquitectura final de la aplicación

### Objetivo

Gestionar los proyectos creados por el usuario mediante
un estado compartido con Context y conservarlos mediante
localStorage.

Se mantiene la arquitectura de obtención de datos
de la API desarrollada durante el Sprint 2.

### Nuevos archivos

| Archivo | Responsabilidad |
| --- | --- |
| `src/context/guardados-context.js` | Crea y exporta GuardadosContext mediante createContext. |
| `src/context/GuardadosProvider.jsx` | Gestiona el estado, la creación de proyectos y la persistencia. |

### GuardadosProvider

El Provider recibe children como prop y proporciona
el estado compartido a sus componentes descendientes.

| Elemento | Responsabilidad |
| --- | --- |
| `proyectosGuardados` | Estado que contiene los proyectos locales. |
| `setProyectosGuardados` | Actualiza el estado de los proyectos locales. |
| `recuperarProyectos()` | Recupera y comprueba los datos de localStorage. |
| `crearProyecto()` | Genera el identificador y añade un nuevo proyecto. |
| `useEffect()` | Sincroniza los proyectos guardados con localStorage. |

El Context proporciona dos elementos:

- `proyectosGuardados`.
- `crearProyecto`.

La actualización del estado se realiza mediante la forma
funcional del setter, creando un nuevo array sin modificar
directamente el anterior.

### Integración en main.jsx

GuardadosProvider envuelve al componente App para que
toda la aplicación pueda acceder al Context.

Se conserva StrictMode y la configuración del router.

### Integración en App.jsx

App consume GuardadosContext mediante useContext.

Combina los proyectos de la API con los proyectos locales
mediante el operador spread.

El resultado, todosLosProyectos, es un valor derivado
y no se almacena como un estado independiente.

App distribuye los proyectos combinados mediante props
a las pantallas Documento y Proyectos.

También proporciona la función crearProyecto a Proyectos
mediante la prop onCrearProyecto.

### Estado compartido y estado local

| Estado | Propietario | Responsabilidad |
| --- | --- | --- |
| `proyectos` | useDatos | Proyectos obtenidos de la API. |
| `proyectosGuardados` | GuardadosProvider | Proyectos creados por el usuario. |
| `formularioAbierto` | Proyectos | Controla la visibilidad del formulario. |

Context no sustituye las props ni los estados locales
que ya se utilizaban en los sprints anteriores.

### Jerarquía actualizada

```text
StrictMode
  HashRouter
    GuardadosProvider
      App
        Layout
          EstadoCarga
            Outlet
              Inicio
                Chips
                ListaDocumentos
                  FilaDocumento
                    EtiquetaEstado
                  Vacio
              Documento
                EtiquetaEstado
                Vacio
              Proyectos
                TarjetaProyecto
                Vacio
                PanelProyecto
                  FormularioProyecto
              MisDocumentos
                ListaDocumentos
                  FilaDocumento
                    EtiquetaEstado
                  Vacio
                Vacio
              NoEncontrado
                Vacio
          Navegacion
```
```

### Flujo de creación de proyectos

1. FormularioProyecto recoge y valida los datos.
2. Proyectos recibe los datos mediante un callback.
3. Proyectos ejecuta onCrearProyecto.
4. GuardadosProvider genera el identificador del proyecto.
5. Se actualiza el estado proyectosGuardados.
6. App recibe el nuevo estado mediante Context.
7. App combina y distribuye los proyectos mediante props.
8. React actualiza las pantallas correspondientes.
9. useEffect sincroniza el estado con localStorage.

### Separación de responsabilidades

- FormularioProyecto recoge y valida los datos.
- Proyectos gestiona la interacción con el formulario.
- GuardadosProvider gestiona el estado y la persistencia.
- App combina y distribuye los datos.
- useDatos mantiene la comunicación con la API.

De esta forma se evita duplicar la lógica de guardado
y se mantiene la arquitectura existente.

### Props actualizadas en el Sprint 3

| Componente | Props |
| --- | --- |
| Inicio | documentos, trabajadores, hoy |
| Documento | documentos, trabajadores, proyectos, hoy, cargando |
| Proyectos | proyectos, documentos, trabajadores, hoy, onCrearProyecto |
| MisDocumentos | documentos, trabajadores, hoy |
| ListaDocumentos | filas, vacio |
| FilaDocumento | documento, trabajador, estado, fecha |
| TarjetaProyecto | proyecto, enRegla |
| FormularioProyecto | trabajadores, onCrear, onCancelar |
| PanelProyecto | children, onCerrar |
| Chips | opciones, valor, onCambio |
| EtiquetaEstado | estado |
| GuardadosProvider | children |

App distribuye los datos mediante props y utiliza Context
para acceder a los proyectos guardados y a la función
de creación de proyectos.

### Pantalla Mis documentos

Archivo: `src/pages/MisDocumentos.jsx`

Utiliza un trabajador de ejemplo con identificador 1.

- Busca al trabajador mediante trabajadorPorId().
- Filtra los documentos asociados a su identificador.
- Calcula los documentos cuyo estado no es Válido.
- Muestra un aviso mediante role="status".
- Reutiliza ListaDocumentos y FilaDocumento.
- Muestra Vacio si no encuentra al trabajador.

Los documentos y avisos son valores derivados y no
se almacenan en estados independientes.

### Formulario de proyectos

FormularioProyecto gestiona los campos del formulario
y la selección de trabajadores mediante estados locales.

PanelProyecto utiliza el elemento dialog, useRef y
useEffect para gestionar la apertura y el cierre del panel.

Proyectos controla la visibilidad del formulario mediante
el estado formularioAbierto.

El estado documental de cada proyecto se calcula mediante
proyectoEnRegla(). Los documentos deben estar en estado
Válido o Por caducar para que el proyecto esté en regla.

Si no hay documentos asociados, la función devuelve true,
siguiendo el comportamiento de la referencia.

### Navegación desde la ficha individual

FilaDocumento utiliza useLocation para identificar
la pantalla de origen y transmite esta información
mediante la propiedad state de Link.

Documento recupera el origen mediante useLocation
para volver a Documentos o Mis documentos.

### Estado Sin verificar

EtiquetaEstado permite representar cuatro estados:

- Válido.
- Por caducar.
- Caducado.
- Sin verificar.

Inicio incorpora el filtro Sin verificar y
FilaDocumento muestra Fecha no disponible cuando
el documento no tiene fecha de caducidad.

### CSS Modules

Los componentes y pantallas utilizan archivos
.module.css para gestionar sus estilos específicos.

Los estilos globales se mantienen en index.css.

Se incorporan las tipografías, colores e iconos
necesarios para adaptar la interfaz al diseño de Figma.

### Referencias del Sprint 3

- Creación de proyectos: PR #33.
- CSS Modules de proyectos: PR #34.
- Context y persistencia: PR #36.
- Mis documentos y avisos: PR #37.
- Adaptación al diseño de Figma: PR #47.
- CSS Modules comunes: PR #48.
- Gestión de datos incompletos: PR #49.