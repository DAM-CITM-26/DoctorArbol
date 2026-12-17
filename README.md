# Doctor Árbol

Aplicación para gestionar la documentación de trabajadores y
proyectos, y consultar el estado de validez de los documentos.

## Equipo

- Adrián Honrubia (@adriiklk)
- Santiago Guerrero (@icyface)
- Jorge Sunyer (@randomyura)
- Joel Torroba (@joeltorroba)

## Tecnologías

- React
- Vite
- JavaScript
- CSS y CSS Modules
- React Router
- API REST
- Context
- localStorage
- Vitest
- PWA (Manifest y Service Worker)
- GitHub Actions y GitHub Pages

## Cómo arrancar el proyecto

```bash
npm install
npm run dev
```

Después, abrir la dirección local que muestra Vite en el navegador.

## Comprobaciones

```bash
npm run lint
npm run build
npm test
```

Para ejecutar las pruebas mostrando el resultado individual
de cada una:

```bash
npm test -- --reporter=verbose
```

Las pruebas se realizan con Vitest y los archivos `.test.js`
se sitúan junto a las funciones que se quieren comprobar.

Para comprobar localmente la versión de producción:

```bash
npm run build
npm run preview
```

## Sprint 1

- Configuración del proyecto React con Vite.
- Modelo de datos y datos de ejemplo.
- Componentes reutilizables.
- Listado de documentos.
- Cálculo del estado de caducidad.
- Filtros y contador de documentos.

## Sprint 2

- Obtención de datos mediante una API externa.
- Adaptación de los datos al modelo interno de la aplicación.
- Centralización de los datos mediante el custom hook useDatos.
- Refactorización del listado y los filtros de documentos.
- Ficha individual del documento.
- Pantalla de proyectos y estado de su documentación.
- Navegación mediante React Router.
- Pantalla de ruta no encontrada.
- Gestión de carga, error y reintento.

## Sprint 3

- Pantalla Mis documentos y avisos de renovación.
- Formulario de creación de proyectos.
- Estado compartido mediante Context.
- Persistencia de proyectos mediante localStorage.
- Combinación de proyectos locales y de la API.
- Adaptación de la interfaz al diseño de Figma.
- Estilos específicos mediante CSS Modules.
- Publicación en GitHub Pages.
- Navegación mediante HashRouter.
- Instalación en dispositivos móviles como PWA.
- Pruebas unitarias mediante Vitest.
- Optimización de peticiones a la API en rutas inexistentes.
- Gestión de campos ausentes y estado Sin verificar.

## Publicación e instalación

Aplicación publicada:

https://dam-citm-26.github.io/DoctorArbol/

El despliegue se realiza mediante GitHub Actions al actualizar
la rama main.

La aplicación puede instalarse en dispositivos móviles desde
un navegador compatible con PWA.

El service worker permite abrir la aplicación sin conexión
después de haberla cargado previamente. Si no se puede
consultar la API, se muestra el estado de error y la opción
de reintentar.

## API externa

API proporcionada por el profesor, de solo lectura y sin API key.

URL base: https://arbol-fake-api.vercel.app/api

Endpoints utilizados:

- `/workers`: trabajadores.
- `/documents`: documentos.
- `/projects`: proyectos.

Documentación: https://arbol-fake-api.vercel.app/

## Alcance y limitaciones

- Los datos de trabajadores, documentos y proyectos externos
  proceden de una API de solo lectura.
- Los proyectos creados por el usuario se almacenan localmente.
- Los proyectos locales no se sincronizan entre dispositivos.
- Mis documentos utiliza un trabajador de ejemplo.
- La aplicación no incorpora autenticación real, subida de
  documentos ni edición o eliminación de proyectos.
- El funcionamiento sin conexión no incluye la consulta
  de los datos de la API.

## Estructura de carpetas

- `src/components/`: componentes reutilizables de React.
- `src/pages/`: pantallas de la aplicación.
- `src/data/`: acceso a la API y adaptación de datos.
- `src/hooks/`: custom hooks para gestionar datos y lógica.
- `src/utils/`: funciones de lógica, fechas y pruebas unitarias.
- `src/context/`: estado compartido y persistencia de proyectos.
- `public/`: recursos estáticos, manifest y service worker.
- `.github/workflows/`: configuración del despliegue.
- `docs/`: documentación técnica del proyecto.

## Documentación

- [Modelo de datos y API](docs/datos.md)
- [Mapa de componentes](docs/componentes.md)
- [Árbol de rutas](docs/rutas.md)
- [Instrucciones para el uso de IA](AGENTS.md)

## Enlaces

- Repositorio: https://github.com/DAM-CITM-26/DoctorArbol
- Trello: https://trello.com/b/ZItGZ0bc
- Referencia: https://dam-citm-26.github.io/referencias/doctor-arbol/
- Aplicación publicada: https://dam-citm-26.github.io/DoctorArbol/