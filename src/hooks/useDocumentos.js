import { useState } from 'react'
import {
  filtrarPorEstado,
  trabajadorPorId,
  estadoDocumento,
  fechaCorta
} from '../utils/documentos.js'

export default function useDocumentos(documentos, trabajadores, hoy) {
  const [filtro, setFiltro] = useState('Todos')

  const documentosFiltrados = filtrarPorEstado(documentos, filtro, hoy)

  const filas = documentosFiltrados.map((documento) => ({
    documento,
    trabajador: trabajadorPorId(documento.trabajadorId, trabajadores),
    estado: estadoDocumento(documento, hoy),
    fecha: fechaCorta(documento.caduca)
  }))

  return { filtro, setFiltro, documentosFiltrados, filas }
}
