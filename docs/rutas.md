# Rutas de Doctor Árbol

React Router en modo declarativo. `BrowserRouter` envuelve la app una vez en `src/main.jsx` y las rutas están en `src/App.jsx`.

## Árbol de rutas

```
<Layout>                     cabecera + Outlet + pestañas (ruta sin path)
├── /                 → Inicio        lista de documentos y filtros
├── /documento/:id    → Documento     ficha de un documento (useParams)
├── /proyectos        → Proyectos     estado de la documentación por proyecto
├── /misdocs          → Vacio         aviso provisional (Sprint 3)
└── *                 → NoEncontrado  cualquier dirección que no existe
```

## Qué pantalla pinta cada ruta

| Ruta | Componente | Props que recibe |
|---|---|---|
| `/` (index) | `pages/Inicio.jsx` | documentos, trabajadores, hoy |
| `/documento/:id` | `pages/Documento.jsx` | documentos, trabajadores, proyectos, hoy, cargando |
| `/proyectos` | `pages/Proyectos.jsx` | proyectos, documentos, hoy |
| `/misdocs` | `components/Vacio.jsx` | icono, texto |
| `*` | `pages/NoEncontrado.jsx` | — |

## Layout y pestañas

- `components/Layout.jsx`: cabecera, `<Outlet />` (donde se pinta la pantalla de cada ruta) y `Navegacion`.
- `components/Navegacion.jsx`: las tres pestañas con `NavLink`; la activa lleva la clase `activa`. La de `/` usa `end` para que no quede marcada en todas las rutas.

## Datos

`useDatos()` se llama una sola vez en `App` (padre común) y los datos llegan a cada pantalla por props. Al cambiar de pestaña no se vuelve a pedir la API.

## Comportamiento de errores

| Situación | Qué se ve |
|---|---|
| Datos cargando | «Cargando datos…» (`EstadoCarga` en el Layout) |
| La API falla | Mensaje de error y botón **Reintentar** (`EstadoCarga`) |
| Dirección inexistente (`/loquesea`) | `NoEncontrado`: «Esta página no existe» y enlace a Documentos |
| Documento inexistente (`/documento/999`) | La ficha muestra «Documento no encontrado» y enlace para volver |
| Lista sin resultados | `Vacio` dentro de cada pantalla |

## Sprint 3 — Adaptación a GitHub Pages

Se sustituye BrowserRouter por HashRouter para permitir
la navegación y la recarga de las pantallas en GitHub Pages.

Las rutas internas de App.jsx se mantienen sin cambios.

También se configura `base: './'` en vite.config.js
para utilizar rutas relativas en los recursos generados.

La publicación se automatiza mediante GitHub Actions
con el workflow `.github/workflows/deploy.yml`,
que se ejecuta al actualizar la rama main.