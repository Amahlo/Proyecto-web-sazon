import { debeMostrarFaltantes } from '@/features/despensa/utils/faltantesUtils'
import styles from './FaltanteLabel.module.css'

/**
 * Etiquetas declarativas de ingredientes faltantes para una receta sugerida.
 * @param {{ porcentajeCoincidencia?: number, faltantes?: string[] }} props
 */
function FaltanteLabel({ porcentajeCoincidencia = 0, faltantes = [] }) {
  if (!debeMostrarFaltantes(porcentajeCoincidencia, faltantes)) {
    return null
  }

  return (
    <ul className={styles.listaFaltantes} aria-label="Ingredientes faltantes">
      {faltantes.map((ingrediente, index) => (
        <li
          key={`${ingrediente}-${index}`}
          className={`despensa-faltante-label ${styles.etiquetaFaltante}`}
        >
          Te falta: {ingrediente}
        </li>
      ))}
    </ul>
  )
}

export default FaltanteLabel