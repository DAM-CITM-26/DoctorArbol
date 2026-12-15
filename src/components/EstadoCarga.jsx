import styles from './EstadoCarga.module.css'

export default function EstadoCarga({
  cargando,
  error,
  reintentar,
  children,
}) {
  if (cargando) {
    return <p role="status">Cargando datos…</p>
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p role="alert">{error}</p>

        <button
          type="button"
          className={styles.boton}
          onClick={reintentar}
        >
          Reintentar
        </button>
      </div>
    )
  }

  return children
}
