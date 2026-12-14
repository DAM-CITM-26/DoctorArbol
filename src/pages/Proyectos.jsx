import TarjetaProyecto from '../components/TarjetaProyecto.jsx'
import Vacio from '../components/Vacio.jsx'
import { proyectoEnRegla } from '../utils/proyectos.js'
import styles from './Proyectos.module.css'

export default function Proyectos({ proyectos, documentos, hoy }) {
  if (proyectos.length === 0) {
    return <Vacio icono="🌳" texto="No hay proyectos" />
  }

  return (
    <section className={styles.seccion}>
      {proyectos.map((proyecto) => (
        <TarjetaProyecto
          key={proyecto.id}
          proyecto={proyecto}
          enRegla={proyectoEnRegla(proyecto, documentos, hoy)}
        />
      ))}
    </section>
  )
}