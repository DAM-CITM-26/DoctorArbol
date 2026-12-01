
import { Link } from 'react-router'
import useDocumento from '../hooks/useDocumento.js'
import EtiquetaEstado from '../components/EtiquetaEstado.jsx'
import Vacio from '../components/Vacio.jsx'

export default function Documento({ documentos, trabajadores, proyectos, hoy, cargando }) {
  const {
    documento,
    trabajador,
    proyectosRelacionados,
    estado,
    fecha
  } = useDocumento(documentos, trabajadores, proyectos, hoy)

  if (cargando) {
    return <p role="status">Cargando documento...</p>
  }

  

  if (!documento) {
    return (
      <section className="seccion stack">
        <Vacio icono="📄" texto="Documento no encontrado" />

        <Link to="/" className="enlace-fila">
          ← Volver a documentos
        </Link>
      </section>
    )
  }

  return (
    <section className="seccion stack">
      <Link to="/" className="enlace-fila">
        ← Volver a documentos
      </Link>

      <article className="card">
        <div className="card-cuerpo stack">
          <h2>{documento.nombre}</h2>

          <EtiquetaEstado estado={estado} />

          <p>Tipo: {documento.tipo}</p>
          <p>Caducidad: {fecha}</p>
          <p>
            Trabajador: {trabajador?.nombre ?? 'Trabajador desconocido'}
          </p>

          {trabajador && (
            <p>Puesto: {trabajador.puesto}</p>
          )}
        </div>
      </article>

      <h2>Proyectos relacionados</h2>

      {proyectosRelacionados.length === 0 ? (
        <p className="card-meta">Sin proyectos relacionados</p>
      ) : (
        <ul className="list">
          {proyectosRelacionados.map((proyecto) => (
            <li key={proyecto.id}>
              <div>
                <h3>{proyecto.nombre}</h3>
                <p className="card-meta">{proyecto.cliente}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
