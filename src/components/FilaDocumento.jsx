import { Link } from 'react-router'
import EtiquetaEstado from './EtiquetaEstado.jsx'

export default function FilaDocumento({ documento, trabajador, estado, fecha }) {
  return (
<li>
<span className="avatar avatar-documento">
  {trabajador?.nombre?.[0] ?? '?'}
</span>

      <Link
        to={`/documento/${documento.id}`}
        className="crece enlace-fila"
      >
        <h3>{documento.nombre}</h3>
        <p className="card-meta">
          {trabajador?.nombre ?? 'Trabajador desconocido'} · {documento.tipo} · caduca el {fecha}
        </p>
      </Link>

      <EtiquetaEstado estado={estado} />
</li>
  )
}
