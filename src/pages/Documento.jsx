import { Link, useLocation } from 'react-router'
import useDocumento from '../hooks/useDocumento.js'
import EtiquetaEstado from '../components/EtiquetaEstado.jsx'
import Vacio from '../components/Vacio.jsx'
import styles from './Documento.module.css'
import iconoVolver from '../assets/iconos/volver.svg'

export default function Documento({
  documentos,
  trabajadores,
  proyectos,
  hoy,
  cargando,
}) {
  const ubicacion = useLocation()

  const {
    documento,
    trabajador,
    proyectosRelacionados,
    estado,
    fecha,
  } = useDocumento(documentos, trabajadores, proyectos, hoy)

  const desdeMisDocumentos = ubicacion.state?.origen === '/misdocs'
  const rutaVolver = desdeMisDocumentos ? '/misdocs' : '/'
  const textoVolver = desdeMisDocumentos
    ? 'Volver a mis documentos'
    : 'Volver a documentos'

  const enlaceVolver = (
    <Link
      to={rutaVolver}
      className={styles.volver}
      aria-label={textoVolver}
      title={textoVolver}
    >
      <img src={iconoVolver} alt="" aria-hidden="true" />
    </Link>
  )

  if (cargando) {
    return <p role="status">Cargando documento...</p>
  }

  if (!documento) {
    return (
      <section className={styles.seccion}>
        {enlaceVolver}
        <Vacio icono="📄" texto="Documento no encontrado" />
      </section>
    )
  }

  return (
    <section className={styles.seccion}>
      {enlaceVolver}

      <article className={styles.tarjeta}>
        <div className={styles.cuerpo}>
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
        <p className={styles.meta}>Sin proyectos relacionados</p>
      ) : (
        <ul className={styles.lista}>
          {proyectosRelacionados.map((proyecto) => (
            <li key={proyecto.id} className={styles.proyecto}>
              <div>
                <h3>{proyecto.nombre}</h3>
                <p className={styles.meta}>{proyecto.cliente}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
