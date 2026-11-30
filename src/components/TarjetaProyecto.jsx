export default function TarjetaProyecto({ proyecto, enRegla }) {
  return (
    <article className="card">
      <div className="card-cuerpo">
        <h3>{proyecto.nombre}</h3>

        <p className="card-meta">
          {proyecto.cliente} · {proyecto.trabajadores.length}{' '}
          {proyecto.trabajadores.length === 1 ? 'trabajador' : 'trabajadores'}
        </p>

        {enRegla ? (
          <span className="tag tag-rapida">
            Documentación en regla
          </span>
        ) : (
          <span className="tag tag-larga">
            Falta documentación
          </span>
        )}
      </div>
    </article>
  )
}