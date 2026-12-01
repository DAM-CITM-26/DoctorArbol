import { Outlet } from 'react-router'
import Navegacion from './Navegacion.jsx'
import EstadoCarga from './EstadoCarga.jsx'

// El marco que sale igual en todas las pantallas: cabecera, hueco y pestañas
export default function Layout({ cargando, error, reintentar }) {
  return (
    <>
      <header className="cabecera">
        <h1>Doctor Árbol</h1>
      </header>
      <main>
        <EstadoCarga cargando={cargando} error={error} reintentar={reintentar}>
          <Outlet />
        </EstadoCarga>
      </main>
      <Navegacion />
    </>
  )
}