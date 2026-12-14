import { useState } from 'react'
import styles from './FormularioProyecto.module.css'

export default function FormularioProyecto({
  trabajadores,
  onCrear,
  onCancelar,
}) {
  const [nombre, setNombre] = useState('')
  const [cliente, setCliente] = useState('')
  const [seleccionados, setSeleccionados] = useState([])
  const [error, setError] = useState('')

  function cambiarTrabajador(id) {
    setSeleccionados((anteriores) =>
      anteriores.includes(id)
        ? anteriores.filter((trabajadorId) => trabajadorId !== id)
        : [...anteriores, id]
    )
  }

  function crearProyecto(evento) {
    evento.preventDefault()

    if (!nombre.trim() || !cliente.trim()) {
      setError('Completa el nombre y el cliente.')
      return
    }

    if (!onCrear) {
      return
    }

    setError('')

    onCrear({
      nombre: nombre.trim(),
      cliente: cliente.trim(),
      trabajadores: seleccionados,
    })
  }

  return (
    <form className={styles.formulario} onSubmit={crearProyecto}>
      <h2>Nuevo proyecto</h2>

      <label className={styles.campo}>
        Nombre
        <input
          className={styles.entrada}
          type="text"
          name="nombre"
          value={nombre}
          onChange={(evento) => setNombre(evento.target.value)}
          required
        />
      </label>

      <label className={styles.campo}>
        Cliente
        <input
          className={styles.entrada}
          type="text"
          name="cliente"
          value={cliente}
          onChange={(evento) => setCliente(evento.target.value)}
          required
        />
      </label>

      <fieldset className={styles.trabajadores}>
        <legend>Trabajadores asignados</legend>

        {trabajadores.map((trabajador) => (
          <label className={styles.opcion} key={trabajador.id}>
            <input
              className={styles.casilla}
              type="checkbox"
              name="trabajadores"
              value={trabajador.id}
              checked={seleccionados.includes(trabajador.id)}
              onChange={() => cambiarTrabajador(trabajador.id)}
            />
            {trabajador.nombre}
          </label>
        ))}
      </fieldset>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.acciones}>
        <button
          className={styles.boton}
          type="submit"
          disabled={!onCrear}
        >
          Crear proyecto
        </button>

        <button
          className={`${styles.boton} ${styles.secundario}`}
          type="button"
          onClick={onCancelar}
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}