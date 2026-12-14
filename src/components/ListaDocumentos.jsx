import FilaDocumento from './FilaDocumento.jsx'
import Vacio from './Vacio.jsx'
import styles from './ListaDocumentos.module.css'

export default function ListaDocumentos({ filas, vacio }) {
  if (filas.length === 0) {
    return <Vacio icono="📄" texto={vacio} />
  }

  return (
    <ul className={styles.lista}>
      {filas.map(({ documento, trabajador, estado, fecha }) => (
        <FilaDocumento
          key={documento.id}
          documento={documento}
          trabajador={trabajador}
          estado={estado}
          fecha={fecha}
        />
      ))}
    </ul>
  )
}