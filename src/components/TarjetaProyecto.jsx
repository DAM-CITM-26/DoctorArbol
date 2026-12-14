import styles from './TarjetaProyecto.module.css'

export default function TarjetaProyecto({ proyecto, enRegla }) {
  return (
    <article className={styles.tarjeta}>
      <div className={styles.cuerpo}>
        <h3>{proyecto.nombre}</h3>

        <p className={styles.meta}>
          {proyecto.cliente} · {proyecto.trabajadores.length}{' '}
          {proyecto.trabajadores.length === 1
            ? 'trabajador'
            : 'trabajadores'}
        </p>

        <span
          className={`${styles.etiqueta} ${
            enRegla ? styles.enRegla : styles.pendiente
          }`}
        >
          {enRegla
            ? 'Documentación en regla'
            : 'Falta documentación'}
        </span>
      </div>
    </article>
  )
}