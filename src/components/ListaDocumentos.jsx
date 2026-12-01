
import FilaDocumento from './FilaDocumento.jsx'
import Vacio from './Vacio.jsx'

export default function ListaDocumentos({ filas, vacio }) {
  if (filas.length === 0) {
    return <Vacio icono="📄" texto={vacio} />
  }

  return (
    <ul className="list">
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
