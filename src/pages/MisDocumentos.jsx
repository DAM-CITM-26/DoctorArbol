import ListaDocumentos from '../components/ListaDocumentos.jsx'
import Vacio from '../components/Vacio.jsx'
import styles from './MisDocumentos.module.css'
import {
  trabajadorPorId,
  estadoDocumento,
  fechaCorta
} from '../utils/documentos.js'

const TRABAJADOR_ID = 1

export default function MisDocumentos({ documentos, trabajadores, hoy }) {
  // Buscamos al trabajador de ejemplo
  const trabajador = trabajadorPorId(TRABAJADOR_ID, trabajadores)

  if (!trabajador) {
    return <Vacio icono="👷" texto="Trabajador no encontrado" />
  }

  // Obtenemos únicamente sus documentos
  const suyos = documentos.filter(
    (documento) => documento.trabajadorId === trabajador.id
  )

  // Contamos los documentos que necesitan renovación
  const avisos = suyos.filter(
    (documento) => estadoDocumento(documento, hoy) !== 'Válido'
  )

  // Preparamos los datos para reutilizar ListaDocumentos
  const filas = suyos.map((documento) => ({
    documento,
    trabajador,
    estado: estadoDocumento(documento, hoy),
    fecha: fechaCorta(documento.caduca)
  }))

  return (
    <section className={styles.seccion}>
        <p className={styles.trabajador}>
         Entras como <b>{trabajador.nombre}</b> ({trabajador.puesto}).
        </p>

      {avisos.length > 0 && (
        <p role="status" className={styles.aviso}>
          ⚠️ Tienes <b>{avisos.length}</b> documentos por renovar.
        </p>
      )}

      <ListaDocumentos
        filas={filas}
        vacio="No tienes documentos."
      />
    </section>
  )
}