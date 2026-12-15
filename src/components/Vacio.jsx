import styles from './Vacio.module.css'

export default function Vacio({ icono, texto }) {
  return (
    <div className={styles.vacio}>
      <p className={styles.icono} aria-hidden="true">
        {icono}
      </p>
      <p>{texto}</p>
    </div>
  )
}
