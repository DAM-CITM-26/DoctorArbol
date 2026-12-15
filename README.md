
# Doctor Árbol

Aplicación para gestionar la documentación de trabajadores y
proyectos, y consultar el estado de validez de los documentos.

## Equipo

- Adrian Honrubia (@adriiklk)
- Santiago Guerrero (@icyface)
- Jorge Sunyer (@randomyura)
- Joel Torroba (@joeltorroba)

## Tecnologías

- React
- Vite
- JavaScript
- CSS
- React Router
- API REST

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
```
### Pruebas unitarias

Ejecutar todas las pruebas unitarias:

npm test

Ejecutar las pruebas mostrando el resultado individual de cada una:

npm test -- --reporter=verbose

Las pruebas se realizan con Vitest y los archivos `.test.js`
se sitúan junto a las funciones que se quieren comprobar.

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

La integración final de la ficha, las rutas y los estados de carga
se realizó en el PR #27.

La pantalla Mis documentos se mantiene como una pantalla
provisional para su desarrollo en el Sprint 3.

## API externa

API proporcionada por el profesor, de solo lectura y sin API key.

URL base: https://arbol-fake-api.vercel.app/api

Endpoints utilizados:

- `/workers`: trabajadores.
- `/documents`: documentos.
- `/projects`: proyectos.

Documentación: https://arbol-fake-api.vercel.app/

## Estructura de carpetas

- `src/components/`: componentes reutilizables de React.
- `src/pages/`: pantallas de la aplicación.
- `src/data/`: acceso a la API y adaptación de los datos al modelo interno.
- `src/hooks/`: custom hooks para gestionar datos y lógica.
- `src/utils/`: funciones de lógica y fechas.
- `docs/`: documentación técnica del proyecto.

## Documentación

- [Modelo de datos y API](docs/datos.md)
- [Mapa de componentes](docs/componentes.md)
- [Árbol de rutas](docs/rutas.md)

## Enlaces

- Repositorio: https://github.com/DAM-CITM-26/DoctorArbol
- Trello: https://trello.com/b/ZItGZ0bc
- Referencia: https://dam-citm-26.github.io/referencias/doctor-arbol/
- Aplicación publicada: https://dam-citm-26.github.io/DoctorArbol/