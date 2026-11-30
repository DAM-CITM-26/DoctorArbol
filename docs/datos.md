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
| `caduca` | Cadena de texto con formato `AAAA-MM-DD` | `2027-03-16` |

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

Un proyecto está en regla cuando ninguno de los
documentos de sus trabajadores está caducado.

### API externa

URL base:
https://arbol-fake-api.vercel.app/api

Documentación:
https://arbol-fake-api.vercel.app/

API de solo lectura mediante peticiones GET,
con CORS abierto y sin necesidad de API key.

| Endpoint | Datos | Pantallas que los utilizan |
| --- | --- | --- |
| `/workers` | Trabajadores | Documentos y ficha individual |
| `/documents` | Documentos | Documentos, ficha individual y Proyectos |
| `/projects` | Proyectos | Ficha individual y Proyectos |
| `/documents/:id` | Documento individual | Disponible si se necesita una petición de detalle |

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

El archivo src/data/api.js será responsable de
realizar las peticiones y convertir los datos
externos al modelo interno de Doctor Árbol.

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

El custom hook de datos gestionará la carga,
los errores y el reintento.

Las pantallas recibirán los datos ya adaptados
mediante props.

### Comprobación de la API (28/11/2026)

Se han realizado las tres peticiones GET desde la
consola del navegador.

- Trabajadores: 10 de 10.
- Documentos: 28 de 28.
- Proyectos: 7 de 7.

Todas las colecciones devuelven results, total,
page y limit correctamente.

No es necesario implementar paginación en el
Sprint 2 con el conjunto de datos actual.