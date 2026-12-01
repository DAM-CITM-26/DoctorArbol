import { Link } from 'react-router'
import Vacio from '../components/Vacio.jsx'

// Se ve cuando la dirección no existe
export default function NoEncontrado() {
  return (
    <section className="seccion stack">
      <Vacio icono="🌳" texto="Esta página no existe" />
        <Link to="/" className="enlace-fila">← Volver a documentos</Link>
    </section>
  )
}