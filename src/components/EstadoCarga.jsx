export default function EstadoCarga({
  cargando,
  error,
  reintentar,
  children
}) {
  if (cargando) {
    return <p role="status">Cargando datos…</p>
  }

  if (error) {
    return (
      <div className="stack">
        <p role="alert">{error}</p>

        <button
          type="button"
          className="btn"
          onClick={reintentar}
        >
          Reintentar
        </button>
      </div>
    )
  }

  return children
}