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
        nombre: `${trabajadorApi.first_name} ${trabajadorApi.last_name}`,
        puesto: trabajadorApi.job_title,
       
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
        nombre: documentoApi.title,
        tipo: TIPOS[documentoApi.category],
        trabajadorId: documentoApi.worker_id,
        caduca: documentoApi.expires_at.slice(0, 10)
    }
}
export async function obtenerDocumentos() {
  const documentos = await pedirLista('documents')

    return documentos.map(documento => aDocumento(documento))
}
function aProyecto(proyectoApi) {
    return {
        id: proyectoApi.id,
        nombre: proyectoApi.name,
        cliente: proyectoApi.client.name,
        trabajadores: proyectoApi.team.map(trabajador => trabajador.worker_id)
    }
}
export async function obtenerProyectos() {
    const proyectos = await pedirLista('projects')

    return proyectos.map(proyecto => aProyecto(proyecto))
}