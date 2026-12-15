import { Link } from 'react-router'
import EtiquetaEstado from './EtiquetaEstado.jsx'
import styles from './FilaDocumento.module.css'

export default function FilaDocumento({
  documento,
  trabajador,
  estado,
  fecha
}) {
  return (
    <li className={styles.fila}>

      <span className={styles.avatar}>
        {trabajador?.nombre?.[0] ?? '?'}
      </span>

      <Link
        to={`/documento/${documento.id}`}
        className={styles.enlace}
      >
        <h3>{documento.nombre}</h3>

        <p className={styles.meta}>
          {trabajador?.nombre ?? 'Trabajador desconocido'}
          {' · '}
          {documento.tipo}
          {' · '}
          caduca el {fecha}
        </p>
      </Link>

      <EtiquetaEstado estado={estado} />

    </li>
  )
}