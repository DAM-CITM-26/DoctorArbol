const BASE = 'https://arbol-fake-api.vercel.app/api'

async function pedirLista(coleccion) {
    const respuesta = await fetch(`${BASE}/${coleccion}`)

    if (!respuesta.ok) {
        throw new Error(`La API respondió ${respuesta.status}`)
    }

    const datos = await respuesta.json()

    return datos.results
}
function aTrabajador(trabajadorApi) {
   
    return {
        id: trabajadorApi.id,
        nombre: `${trabajadorApi.first_name ?? ''} ${trabajadorApi.last_name ?? ''}`.trim() || 'Nombre no disponible',
        puesto: trabajadorApi.job_title ?? 'Puesto no disponible'
    }
}

export async function obtenerTrabajadores() {
    const trabajadores = await pedirLista('workers')

    return trabajadores.map(trabajador => aTrabajador(trabajador))
}
const TIPOS = {
    training: 'Formación',
    health: 'Salud',
    certification: 'Acreditación'
}
function aDocumento(documentoApi) {
 
    return {
        id: documentoApi.id,
        nombre: documentoApi.title ?? 'Nombre no disponible',
        tipo: TIPOS[documentoApi.category] ?? 'Categoría no disponible',
        trabajadorId: documentoApi.worker_id,
        caduca: documentoApi.expires_at?.slice(0, 10) ?? null
    }
}
export async function obtenerDocumentos() {
  const documentos = await pedirLista('documents')

    return documentos.map(documento => aDocumento(documento))
}
function aProyecto(proyectoApi) {
    
    return {
        id: proyectoApi.id,
        nombre: proyectoApi.name ?? 'Nombre no disponible',
        cliente: proyectoApi.client?.name ?? 'Cliente no disponible',
        trabajadores: proyectoApi.team.map(trabajador => trabajador.worker_id)
    }
}

export async function obtenerProyectos() {
    const proyectos = await pedirLista('projects')

    return proyectos.map(proyecto => aProyecto(proyecto))
}