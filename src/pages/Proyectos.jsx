import { useState } from 'react'
import TarjetaProyecto from '../components/TarjetaProyecto.jsx'
import Vacio from '../components/Vacio.jsx'
import FormularioProyecto from '../components/FormularioProyecto.jsx'
import PanelProyecto from '../components/PanelProyecto.jsx'
import { proyectoEnRegla } from '../utils/proyectos.js'
import styles from './Proyectos.module.css'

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
    <section
      className={styles.seccion}
      aria-labelledby="titulo-proyectos"
    >
      <header className={styles.cabecera}>
        <p className={styles.contexto}>PROYECTOS</p>
        <h2 id="titulo-proyectos" className={styles.titulo}>
          Gestión de proyectos
        </h2>
      </header>

      <div className={styles.lista}>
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
      </div>

      <button
        className={styles.botonCrear}
        type="button"
        aria-label="Crear proyecto"
        title="Crear proyecto"
        onClick={() => setFormularioAbierto(true)}
      >
        <span aria-hidden="true">＋</span>
      </button>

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