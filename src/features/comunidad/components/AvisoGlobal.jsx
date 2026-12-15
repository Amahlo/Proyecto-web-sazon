import { IconoCerrar, IconoVerificado } from '@/features/comunidad/components/Iconos'
import { useAvisoGlobal } from '@/features/comunidad/hooks/useAvisoGlobal'
import styles from './AvisoGlobal.module.css'

function AvisoGlobal() {
  const { aviso, cerrar } = useAvisoGlobal()

  return (
    <div className={styles.region} role="status" aria-live="polite">
      {aviso && (
        <p key={aviso.id} className={styles.aviso}>
          <span className={styles.icono} aria-hidden="true">
            <IconoVerificado tamano={14} />
          </span>
          <span className={styles.texto}>{aviso.texto}</span>
          <button type="button" className={styles.cerrar} onClick={cerrar} aria-label="Cerrar aviso">
            <IconoCerrar tamano={14} />
          </button>
        </p>
      )}
    </div>
  )
}

export default AvisoGlobal
