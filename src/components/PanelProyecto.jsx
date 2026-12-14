import { useEffect, useRef } from 'react'
import styles from './PanelProyecto.module.css'

export default function PanelProyecto({ children, onCerrar }) {
  const panelRef = useRef(null)

  useEffect(() => {
    const panel = panelRef.current
    panel.showModal()

    return () => {
      panel.close()
    }
  }, [])

  function cancelarPanel(evento) {
    evento.preventDefault()
    onCerrar()
  }

  return (
    <dialog
      ref={panelRef}
      className={styles.panel}
      aria-label="Nuevo proyecto"
      onCancel={cancelarPanel}
    >
      {children}
    </dialog>
  )
}