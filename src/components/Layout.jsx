import { Outlet } from 'react-router'
import Navegacion from './Navegacion.jsx'
import EstadoCarga from './EstadoCarga.jsx'
import styles from './Layout.module.css'

export default function Layout({ cargando, error, reintentar }) {
  return (
    <>
      <header className={styles.cabecera}>
        <h1>Doctor Árbol</h1>
      </header>

      <main className={styles.contenido}>
        <EstadoCarga cargando={cargando} error={error} reintentar={reintentar}>
          <Outlet />
        </EstadoCarga>
      </main>

      <Navegacion />
    </>
  )
}
