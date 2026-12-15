import { Link } from 'react-router'
import Vacio from '../components/Vacio.jsx'
import styles from './NoEncontrado.module.css'

export default function NoEncontrado() {
  return (
    <section className={styles.seccion}>
      <Vacio icono="🌳" texto="Esta página no existe" />

      <Link to="/" className={styles.enlace}>
        ← Volver a documentos
      </Link>
    </section>
  )
}
