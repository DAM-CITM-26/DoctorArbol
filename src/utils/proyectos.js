import { estadoDocumento } from './documentos.js'

export function proyectoEnRegla(proyecto, documentos, hoy) {
  const documentosDelProyecto = documentos.filter((documento) =>
    proyecto.trabajadores.includes(documento.trabajadorId)
  )

  return documentosDelProyecto.every(
    (documento) => estadoDocumento(documento, hoy) !== 'Caducado'
  )
}