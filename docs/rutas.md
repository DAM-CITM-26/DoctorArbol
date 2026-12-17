# Rutas de Doctor Árbol

React Router en modo declarativo. HashRouter envuelve
la aplicación en src/main.jsx y las rutas se definen
en src/App.jsx.

## Árbol de rutas

```text
Layout
├── /                 → Inicio
├── /documento/:id    → Documento
├── /proyectos        → Proyectos
├── /misdocs          → MisDocumentos
└── *                 → NoEncontrado
```

## Pantallas y props

| Ruta | Componente | Props que recibe |
| --- | --- | --- |
| `/` | `pages/Inicio.jsx` | documentos, trabajadores, hoy |
| `/documento/:id` | `pages/Documento.jsx` | documentos, trabajadores, proyectos, hoy, cargando |
| `/proyectos` | `pages/Proyectos.jsx` | proyectos, documentos, trabajadores, hoy, onCrearProyecto |
| `/misdocs` | `pages/MisDocumentos.jsx` | documentos, trabajadores, hoy |
| `*` | `pages/NoEncontrado.jsx` | Ninguna |

## Layout y navegación

Layout contiene la cabecera, EstadoCarga, Outlet
y la navegación inferior.

Outlet muestra la pantalla correspondiente a la ruta activa.

Navegacion utiliza NavLink para las tres pestañas:

- Documentos.
- Proyectos.
- Mis documentos.

La pestaña activa se identifica mediante isActive
y los estilos de Navegacion.module.css.

La ruta principal utiliza end para evitar coincidencias
con otras rutas.

## Navegación desde la ficha individual

FilaDocumento utiliza useLocation para identificar
si el usuario accede desde Documentos o Mis documentos.

Mediante la propiedad state de Link se transmite
la pantalla de origen.

Documento recupera esta información mediante useLocation
para mostrar el enlace de vuelta correspondiente.

Si se accede directamente a una ficha sin información
sobre su origen, el enlace devuelve a Documentos.

## Datos y peticiones a la API

useDatos se utiliza una sola vez en App.jsx.

App obtiene la ruta actual mediante useLocation
y calcula la variable necesitaDatos.

Las pantallas Documentos, Documento, Proyectos
y Mis documentos necesitan datos de la API.

Si necesitaDatos es false, el efecto de useDatos
no realiza peticiones.

Navegar entre pantallas que necesitan datos no provoca
nuevas peticiones mientras necesitaDatos no cambie.

Al volver desde una ruta inexistente a una ruta
que necesita datos, se ejecuta de nuevo la carga.

La ficha individual busca el documento mediante su ID
en la colección cargada, sin realizar una petición
individual adicional.

## Comportamiento de errores

| Situación | Respuesta de la aplicación |
| --- | --- |
| Datos cargando | Mensaje Cargando datos |
| Error de conexión o de la API | Mensaje de error y botón Reintentar |
| Ruta inexistente | Esta página no existe y enlace a Documentos |
| Documento inexistente | Documento no encontrado y enlace de vuelta |
| Lista sin resultados | Componente Vacio |
| Fecha de caducidad ausente | Estado Sin verificar |

## Publicación en GitHub Pages

Durante el Sprint 3 se sustituye BrowserRouter por
HashRouter para permitir la navegación y la recarga
de las pantallas en GitHub Pages.

Las rutas publicadas son:

| Pantalla | Ruta publicada |
| --- | --- |
| Documentos | `#/` |
| Ficha individual | `#/documento/:id` |
| Proyectos | `#/proyectos` |
| Mis documentos | `#/misdocs` |

También se configura `base: './'` en vite.config.js
para utilizar rutas relativas en los recursos generados.

La publicación se automatiza mediante GitHub Actions
con el workflow `.github/workflows/deploy.yml`,
que se ejecuta al actualizar la rama main.

Aplicación publicada:
https://dam-citm-26.github.io/DoctorArbol/

## Referencias

- Integración de rutas: PR #27.
- Publicación en GitHub Pages: PR #40.
- Navegación y adaptación visual: PR #47.
- Optimización de peticiones a la API: PR #49.