import { useState } from 'react'
import TarjetaProyecto from '../components/TarjetaProyecto.jsx'
import Vacio from '../components/Vacio.jsx'
import FormularioProyecto from '../components/FormularioProyecto.jsx'
import PanelProyecto from '../components/PanelProyecto.jsx'
import { proyectoEnRegla } from '../utils/proyectos.js'

export default function Proyectos({
  proyectos,
  documentos,
  trabajadores,
  hoy,
  onCrearProyecto,
}) {
  const [formularioAbierto, setFormularioAbierto] = useState(false)

  function cerrarFormulario() {
    setFormularioAbierto(false)
  }

  function crearProyecto(proyecto) {
    onCrearProyecto(proyecto)
    cerrarFormulario()
  }

  return (
    <section className="seccion stack">
      <button
        className="btn"
        type="button"
        onClick={() => setFormularioAbierto(true)}
      >
        ＋ Nuevo proyecto
      </button>

      {proyectos.length === 0 ? (
        <Vacio icono="🌳" texto="No hay proyectos" />
      ) : (
        proyectos.map((proyecto) => (
          <TarjetaProyecto
            key={proyecto.id}
            proyecto={proyecto}
            enRegla={proyectoEnRegla(proyecto, documentos, hoy)}
          />
        ))
      )}

      {formularioAbierto && (
        <PanelProyecto onCerrar={cerrarFormulario}>
          {!onCrearProyecto && (
            <p role="status">
              El guardado de proyectos está pendiente de conectar.
            </p>
          )}

          <FormularioProyecto
            trabajadores={trabajadores}
            onCrear={onCrearProyecto ? crearProyecto : undefined}
            onCancelar={cerrarFormulario}
          />
        </PanelProyecto>
      )}
    </section>
  )
}