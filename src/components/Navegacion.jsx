import { NavLink } from 'react-router'

// Las pestañas de la referencia, en una constante: se pintan con .map()
const PESTANAS = [
  { to: '/', icono: '📄', texto: 'Documentos' },
  { to: '/proyectos', icono: '🌳', texto: 'Proyectos' },
  { to: '/misdocs', icono: '👷', texto: 'Mis docs' },
]

export default function Navegacion() {
  return (
    <nav className="pestanas" aria-label="Secciones">
      {PESTANAS.map((pestana) => (
        <NavLink
          key={pestana.to}
          to={pestana.to}
          end={pestana.to === '/'}
          className={({ isActive }) => (isActive ? 'activa' : '')}
        >
          <span aria-hidden="true">{pestana.icono}</span>
          {pestana.texto}
        </NavLink>
      ))}
    </nav>
  )
}