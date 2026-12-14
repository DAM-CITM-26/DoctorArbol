import { NavLink } from 'react-router'
import iconoDocumentos from '../assets/iconos/documentos.svg'
import iconoProyectos from '../assets/iconos/proyectos.svg'
import iconoMisDocumentos from '../assets/iconos/mis-documentos.svg'
import styles from './Navegacion.module.css'

const PESTANAS = [
  { to: '/', icono: iconoDocumentos, texto: 'Documentos' },
  { to: '/proyectos', icono: iconoProyectos, texto: 'Proyectos' },
  { to: '/misdocs', icono: iconoMisDocumentos, texto: 'Mis docs' },
]

export default function Navegacion() {
  return (
    <nav className={styles.navegacion} aria-label="Secciones">
      {PESTANAS.map((pestana) => (
        <NavLink
          key={pestana.to}
          to={pestana.to}
          end={pestana.to === '/'}
          className={({ isActive }) =>
            `${styles.enlace} ${isActive ? styles.activo : ''}`
          }
        >
          <span className={styles.indicador} aria-hidden="true">
            <img className={styles.icono} src={pestana.icono} alt="" />
          </span>

          <span className={styles.texto}>{pestana.texto}</span>
        </NavLink>
      ))}
    </nav>
  )
}