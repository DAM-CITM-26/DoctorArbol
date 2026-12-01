
import { useParams } from 'react-router'
import { estadoDocumento, fechaCorta } from '../utils/documentos.js'

export default function useDocumento(documentos, trabajadores, proyectos, hoy) {
  const { id } = useParams()
  const documentoId = Number(id)

  const documento = documentos.find(
    (item) => item.id === documentoId
  )

  const trabajador = documento
    ? trabajadores.find(
        (item) => item.id === documento.trabajadorId
      )
    : undefined

  const proyectosRelacionados = trabajador
    ? proyectos.filter(
        (proyecto) => proyecto.trabajadores.includes(trabajador.id)
      )
    : []

  const estado = documento
    ? estadoDocumento(documento, hoy)
    : null

  const fecha = documento
    ? fechaCorta(documento.caduca)
    : ''

  return {
    documento,
    trabajador,
    proyectosRelacionados,
    estado,
    fecha
  }
}
