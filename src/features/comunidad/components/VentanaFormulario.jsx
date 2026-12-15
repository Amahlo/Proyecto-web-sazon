import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { IconoCerrar } from '@/features/comunidad/components/Iconos'
import styles from './VentanaFormulario.module.css'

const ENFOCABLES =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function VentanaFormulario({ etiqueta, onCerrar, amplia = false, compacta = false, children }) {
  const ventanaRef = useRef(null)
  const onCerrarRef = useRef(onCerrar)

  useEffect(() => {
    onCerrarRef.current = onCerrar
  }, [onCerrar])

  useEffect(() => {
    const anterior = document.activeElement
    const desbordeAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ventanaRef.current?.querySelector('input, select, textarea')?.focus()

    const alPresionar = (evento) => {
      if (evento.key === 'Escape') onCerrarRef.current()
      if (evento.key !== 'Tab') return
      const enfocables = [...(ventanaRef.current?.querySelectorAll(ENFOCABLES) ?? [])]
      if (enfocables.length === 0) return
      const primero = enfocables[0]
      const ultimo = enfocables[enfocables.length - 1]
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault()
        primero.focus()
      }
    }

    document.addEventListener('keydown', alPresionar)
    return () => {
      document.removeEventListener('keydown', alPresionar)
      document.body.style.overflow = desbordeAnterior
      if (anterior instanceof HTMLElement && anterior.isConnected) anterior.focus()
    }
  }, [])

  return createPortal(
    <div className={styles.fondo} onClick={onCerrar} role="presentation">
      <div
        ref={ventanaRef}
        className={`${styles.ventana} ${amplia ? styles.amplia : ''} ${compacta ? styles.compacta : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={etiqueta}
        onClick={(evento) => evento.stopPropagation()}
      >
        <button type="button" className={styles.cerrar} onClick={onCerrar} aria-label="Cerrar ventana">
          <IconoCerrar tamano={16} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}

export default VentanaFormulario
