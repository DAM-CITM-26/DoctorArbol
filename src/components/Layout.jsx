import { Outlet } from 'react-router'
import Navegacion from './Navegacion.jsx'

// El marco que sale igual en todas las pantallas: cabecera, hueco y pestañas
export default function Layout() {
  return (
    <>
      <header className="cabecera">
        <h1>Doctor Árbol</h1>
      </header>
      <main>
        <Outlet />
      </main>
      <Navegacion />
    </>
  )
}