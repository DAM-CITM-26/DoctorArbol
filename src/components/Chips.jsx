import styles from './Chips.module.css'

export default function Chips({ opciones, valor, onCambio }) {
  return (
    <div className={styles.chips}>
      {opciones.map((opcion) => (
        <button
          key={opcion}
          type="button"
          className={`${styles.chip} ${opcion === valor ? styles.activo : ''}`}
          aria-pressed={opcion === valor}
          onClick={() => onCambio(opcion)}
        >
          {opcion}
        </button>
      ))}
    </div>
  )
}