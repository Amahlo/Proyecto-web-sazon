import { normalizarTexto } from '@/features/recetario/utils/stringNormalizer'
import styles from './EtiquetaDificultad.module.css'

const CONFIGURACION_DIFICULTAD = {
  facil: {
    etiqueta: 'Fácil',
    clase: styles.facil,
  },
  media: {
    etiqueta: 'Media',
    clase: styles.media,
  },
  dificil: {
    etiqueta: 'Difícil',
    clase: styles.dificil,
  },
}

/**
 * Etiqueta orgánica con jerarquía de color según la dificultad de la receta:
 * - Fácil: verde claro
 * - Media: amarillo cálido
 * - Difícil: rojo
 *
 * @param {{
 *   dificultad?: string,
 *   className?: string,
 *   tamano?: 'sm' | 'md'
 * }} props
 */
export default function EtiquetaDificultad({
  dificultad = '',
  className = '',
  tamano = 'md',
}) {
  const clave = normalizarTexto(dificultad)
  if (!clave) return null

  const configuracion = CONFIGURACION_DIFICULTAD[clave] ?? {
    etiqueta: String(dificultad).trim(),
    clase: styles.neutra,
  }

  const claseTamano = tamano === 'sm' ? styles.sm : styles.md

  return (
    <span
      className={`${styles.etiqueta} ${claseTamano} ${configuracion.clase} ${className}`.trim()}
      aria-label={`Dificultad: ${configuracion.etiqueta}`}
    >
      <span className={styles.punto} aria-hidden="true" />
      {configuracion.etiqueta}
    </span>
  )
}
