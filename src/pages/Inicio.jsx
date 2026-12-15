
import ListaDocumentos from '../components/ListaDocumentos.jsx'
import Chips from '../components/Chips.jsx'
import useDocumentos from '../hooks/useDocumentos.js'

export default function Inicio({ documentos, trabajadores, hoy }) {
  const { filtro, setFiltro, filas } = useDocumentos(documentos, trabajadores, hoy)

  return (
    <section className="seccion stack">
      <Chips
        opciones={['Todos', 'Válido', 'Por caducar', 'Caducado','Sin verificar']}
        valor={filtro}
        onCambio={setFiltro}
      />

      <p className="card-meta">
        {filas.length} documentos
      </p>

      <ListaDocumentos
        filas={filas}
        vacio="No hay documentos en este estado"
      />
    </section>
  )
}
