# Modelo de datos — Doctor Árbol

## Sprint 1 · Pantalla Documentos

### Trabajador

| Campo | Tipo | Ejemplo |
| --- | --- | --- |
| `id` | Número entero | `1` |
| `nombre` | Cadena de texto | `Marta Soler` |
| `puesto` | Cadena de texto | `Podadora en altura` |

```json
{
  "id": 1,
  "nombre": "Marta Soler",
  "puesto": "Podadora en altura"
}
```

### Documento

| Campo | Tipo | Ejemplo |
| --- | --- | --- |
| `id` | Número entero | `1` |
| `nombre` | Cadena de texto | `Curso de trabajos en altura` |
| `tipo` | Cadena de texto | `Formación` |
| `trabajadorId` | Número entero | `1` |
| `caduca` | Cadena de texto con formato `AAAA-MM-DD` o `null` | `2027-03-16` |
```json
{
  "id": 1,
  "nombre": "Curso de trabajos en altura",
  "tipo": "Formación",
  "trabajadorId": 1,
  "caduca": "2027-03-16"
}
```

`trabajadorId` corresponde al `id` de un trabajador. La pantalla calcula el
estado del documento a partir de `caduca` y la fecha de consulta.


## Sprint 2 · API externa y pantalla Proyectos

Durante el Sprint 2, los datos dejan de obtenerse de
los arrays locales y pasan a recibirse desde la API
proporcionada por el profesor.

El archivo `src/data/datos.js`, utilizado durante el Sprint 1
para almacenar los datos estáticos, se elimina al finalizar
el Sprint 2, ya que todos los datos proceden de la API externa.

Se mantienen los modelos Trabajador y Documento del
Sprint 1 y se incorpora el modelo Proyecto.

### Proyecto

| Campo | Tipo | Ejemplo |
| --- | --- | --- |
| `id` | Número entero | `1` |
| `nombre` | Cadena de texto | `Poda del Parc de la Ciutadella` |
| `cliente` | Cadena de texto | `Ajuntament de Barcelona` |
| `trabajadores` | Array de números enteros | `[1, 2]` |

```json
{
  "id": 1,
  "nombre": "Poda del Parc de la Ciutadella",
  "cliente": "Ajuntament de Barcelona",
  "trabajadores": [1, 2]
}
```

### Relaciones entre los datos

- Un trabajador puede tener varios documentos.
- Cada documento pertenece a un trabajador mediante trabajadorId.
- Un proyecto puede tener varios trabajadores.
- Un trabajador puede participar en varios proyectos.
- Los elementos del array trabajadores corresponden
  a identificadores de trabajadores.

El estado de un documento se calcula a partir de su
fecha de caducidad y la fecha local de consulta.

Un proyecto está en regla cuando todos los documentos
de sus trabajadores están en estado Válido o Por caducar.

Si alguno está Caducado o Sin verificar, el proyecto
se considera pendiente de documentación.

### API externa

URL base:
https://arbol-fake-api.vercel.app/api

Documentación:
https://arbol-fake-api.vercel.app/

API de solo lectura mediante peticiones GET,
con CORS abierto y sin necesidad de API key.

| Endpoint | Datos | Pantallas que los utilizan |
| --- | --- | --- |
| `/workers` | Trabajadores | Documentos, ficha individual, Proyectos y Mis documentos |
| `/documents` | Documentos | Documentos, ficha individual, Proyectos y Mis documentos |
| `/projects` | Proyectos | Ficha individual y Proyectos |
| `/documents/:id` | Documento individual | Disponible en la API, pero no utilizado en la aplicación |

La ficha individual obtiene el documento mediante su identificador,
buscando en la colección de documentos previamente cargada.
No realiza una petición adicional a la API.

Las colecciones devuelven un objeto con esta estructura:

```json
{
  "results": [],
  "total": 28,
  "page": 1,
  "limit": 50
}
```

Los datos de cada página se encuentran en results.
Por defecto, la API devuelve hasta 50 elementos.

Un elemento individual se devuelve directamente,
sin estar dentro de results.

### Adaptación de los datos

El archivo `src/data/api.js` realiza las peticiones
y convierte los datos externos al modelo interno
de Doctor Árbol.

#### Trabajador

| Campo API | Campo interno |
| --- | --- |
| id | id |
| first_name + last_name | nombre |
| job_title | puesto |
| hired_at | No utilizado en S2 |

#### Documento

| Campo API | Campo interno |
| --- | --- |
| id | id |
| title | nombre |
| category | tipo |
| worker_id | trabajadorId |
| expires_at | caduca |
| issued_at | No utilizado en S2 |

Conversión de categorías:

| API | Modelo interno |
| --- | --- |
| training | Formación |
| health | Salud |
| certification | Acreditación |

La fecha expires_at se adapta al formato AAAA-MM-DD,
conservando la fecha indicada en el dato recibido.

#### Proyecto

| Campo API | Campo interno |
| --- | --- |
| id | id |
| name | nombre |
| client.name | cliente |
| team[].worker_id | trabajadores |
| client.city | No utilizado en S2 |
| team[].role | No utilizado en S2 |
| starts_at | No utilizado en S2 |

### Gestión de errores

- 404: elemento o colección inexistente.
- 405: método HTTP no permitido.
- 500: error del servidor.
- Error de conexión: no se recibe respuesta.

La API permite simular un error de servidor añadiendo
el parámetro ?fail=1 a una petición.

El custom hook `useDatos()` gestiona la carga,
los errores y los reintentos de las peticiones.

Los componentes reciben los datos ya adaptados
mediante props.

### Comprobación de la API (28/11/2026)

Se han realizado las tres peticiones GET desde la
consola del navegador.

- Trabajadores: 10 de 10.
- Documentos: 28 de 28.
- Proyectos: 7 de 7.

Todas las colecciones devuelven results, total,
page y limit correctamente.

En el Sprint 2 no se implementa la paginación, ya que todas
las colecciones caben en la primera página de la API.
El adaptador devuelve únicamente el array `results`.

Si en futuros sprints alguna colección supera los 50 elementos,
será necesario ampliar la lógica de obtención de datos.


### Custom hook useDatos

Archivo: `src/hooks/useDatos.js`

Centraliza la obtención y gestión de los datos
de la aplicación.

| Estado | Responsabilidad |
| --- | --- |
| trabajadores | Colección de trabajadores |
| documentos | Colección de documentos |
| proyectos | Colección de proyectos |
| cargando | Estado de carga |
| error | Mensaje de error |
| intento | Control de los reintentos |

Las tres peticiones se realizan en paralelo
mediante `Promise.all()` dentro de `useEffect()`.

La función `reintentar()` incrementa el estado
intento y provoca una nueva ejecución del efecto.

La función de limpieza del efecto evita actualizar
los estados desde efectos que ya no están activos.
No cancela las peticiones HTTP, sino que impide que
sus resultados actualicen los estados de la aplicación.

El hook se ejecuta desde App.jsx, que distribuye
los datos mediante props a las pantallas.

Desde el Sprint 3, useDatos recibe el parámetro necesitaDatos,
calculado en App.jsx mediante useLocation().

El efecto depende de intento y necesitaDatos.

Las peticiones se realizan al acceder a una ruta que necesita
datos y cuando se ejecuta la función reintentar().

Navegar entre pantallas que necesitan datos no provoca nuevas
peticiones mientras necesitaDatos mantenga el mismo valor.

Si la ruta no necesita datos, el efecto no realiza peticiones
y el hook devuelve cargando como false y error como null.

Si alguna de las tres peticiones falla, Promise.all()
rechaza la operación y el hook almacena el mensaje de error.

El componente EstadoCarga, integrado en Layout, muestra
el estado de carga, el mensaje de error y el botón de
reintento, manteniendo visible la navegación.

### Fecha local

Archivo: `src/utils/fechas.js`

La función `hoyLocal()` devuelve la fecha local
en formato AAAA-MM-DD, evitando las diferencias
horarias que puede provocar el uso de toISOString().

Esta fecha se obtiene desde useDatos() y se utiliza
para calcular el estado de caducidad de los documentos.

### Comprobaciones del custom hook

- Carga de las tres colecciones de la API.
- Adaptación de los datos al modelo interno.
- Estado de carga.
- Simulación de errores mediante ?fail=1.
- Error de conexión y reintento.
- Obtención de la fecha local.
- ESLint y build sin errores.

### Referencias del desarrollo

- Modelo de datos: PR #16.
- Adaptador API: PR #17.
- Custom hook y fecha local: PR #18.

## Sprint 3 · Proyectos guardados y persistencia

Durante el Sprint 3 se incorpora la posibilidad de crear
proyectos y almacenarlos localmente mediante localStorage.

Se mantiene la API externa como fuente de los datos
del profesor, sin realizar modificaciones sobre ella.

### Modelo de proyecto local

Los proyectos creados por el usuario mantienen la misma
estructura que los proyectos de la API.

| Campo | Tipo | Ejemplo |
| --- | --- | --- |
| `id` | Cadena de texto | `local-1797278142766` |
| `nombre` | Cadena de texto | `Remodelacion Parque Piera` |
| `cliente` | Cadena de texto | `Ayuntamiento de Piera` |
| `trabajadores` | Array de números enteros | `[1, 3, 5, 8]` |

```json
{
  "id": "local-1797278142766",
  "nombre": "Remodelacion Parque Piera",
  "cliente": "Ayuntamiento de Piera",
  "trabajadores": [1, 3, 5, 8]
}
```

Los identificadores locales se generan mediante Date.now()
y el prefijo local-, para diferenciarlos de los identificadores
numéricos procedentes de la API.

### Origen de los datos

| Datos | Procedencia | Responsable |
| --- | --- | --- |
| Trabajadores | API externa | useDatos |
| Documentos | API externa | useDatos |
| Proyectos externos | API externa | useDatos |
| Proyectos locales | Usuario | GuardadosProvider |

Los proyectos externos y locales se mantienen separados.

App.jsx combina ambos arrays para distribuir todos los
proyectos a las pantallas Documento y Proyectos.

El listado combinado es información derivada y no
se almacena en un estado independiente.

### Persistencia mediante localStorage

Archivo: `src/context/GuardadosProvider.jsx`

Clave de almacenamiento: `doctor-arbol-proyectos`.

La función recuperarProyectos() obtiene los datos guardados
mediante localStorage.getItem() y JSON.parse().

El estado se inicializa mediante una función para evitar
leer localStorage en cada renderizado.

Cuando cambia el estado proyectosGuardados, useEffect
sincroniza los datos con localStorage mediante JSON.stringify()
y localStorage.setItem().

Solo se almacenan los proyectos creados por el usuario,
sin duplicar los datos procedentes de la API.

### Gestión de errores

- Si no existen datos guardados, se devuelve un array vacío.
- Si el JSON es incorrecto, try/catch evita que la aplicación falle.
- Si el JSON recuperado no es un array, se devuelve un array vacío.
- Si se produce un error de escritura, se informa en la consola.

La persistencia es local al navegador y no sincroniza
automáticamente los proyectos entre dispositivos.

### Comprobaciones realizadas

- Creación de proyectos.
- Conservación de los proyectos anteriores.
- Almacenamiento de los datos en localStorage.
- Persistencia al recargar la página.
- Persistencia al cerrar y volver a abrir el navegador.
- Recuperación de proyectos guardados.
- Ausencia de datos almacenados.
- JSON incorrecto.
- JSON válido que no es un array.

### Gestión de datos incompletos

Tras el feedback de la Sprint Review 2, se modifica
el adaptador de la API para gestionar la ausencia de
determinados campos mediante los operadores ?. y ??.

| Información ausente | Valor alternativo |
| --- | --- |
| Nombre | Nombre no disponible |
| Puesto | Puesto no disponible |
| Categoría | Categoría no disponible |
| Cliente | Cliente no disponible |
| Fecha de caducidad | null |

Cuando la fecha de caducidad no está disponible,
estadoDocumento() devuelve el estado Sin verificar.

Los estados de los documentos son:

| Estado | Condición |
| --- | --- |
| Válido | Faltan más de 30 días |
| Por caducar | Faltan entre 0 y 30 días |
| Caducado | La fecha de caducidad es anterior a hoy |
| Sin verificar | No hay fecha de caducidad |

La función fechaCorta() devuelve No disponible cuando
no existe una fecha.

No se inventan identificadores, relaciones ni fechas
para completar los datos recibidos.

La aplicación todavía no realiza una validación completa
de la estructura de las respuestas de la API.

### Referencias del Sprint 3

- Context y persistencia de proyectos: PR #36.
- Mis documentos y avisos: PR #37.
- Pruebas unitarias de proyectos: PR #39.
- Pruebas unitarias de filtrado: PR #41.
- Pruebas unitarias de caducidad: PR #43.
- Pruebas unitarias de trabajadores: PR #45.
- Optimización de peticiones y datos incompletos: PR #49.