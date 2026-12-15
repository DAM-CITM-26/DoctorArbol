import styles from './EtiquetaEstado.module.css'

export default function EtiquetaEstado({ estado }) {
  const clases = {
    'Válido': styles.valido,
    'Por caducar': styles.porCaducar,
    'Caducado': styles.caducado,
    'Sin verificar': styles.sinVerificar
  }

  return (
    <span className={`${styles.etiqueta} ${clases[estado] ?? ''}`}>
      {estado}
    </span>
  )
}