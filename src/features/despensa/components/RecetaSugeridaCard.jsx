import styles from './PanelSugerenciasRecetas.module.css'
import BarraProgresoMatch from './BarraProgresoMatch'

/**

 * @param {{
 *   titulo: string,
 *   matchPorcentaje: number,
 *   tiempoPreparacion?: string
 * }} props
 */
function RecetaSugeridaCard({
  titulo = 'Receta sugerida',
  matchPorcentaje = 0,
  tiempoPreparacion = '',
}) {
  const porcentajeNormalizado = Math.round(Number(matchPorcentaje) || 0)

  return (
    <article className={styles.card}>
      <div className={styles.recetaInfo}>
        <h3 className={styles.recetaTitulo}>{titulo}</h3>
        {tiempoPreparacion ? (
          <p className={styles.recetaDetalle}>Tiempo estimado: {tiempoPreparacion}</p>
        ) : null}
      </div>

      <div className={styles.matchSection}>
        <span
          className={styles.matchBadge}
          aria-label={`Coincidencia del ${porcentajeNormalizado} por ciento`}
        >
          {porcentajeNormalizado}% match
        </span>
        <BarraProgresoMatch porcentaje={porcentajeNormalizado} />
      </div>
    </article>
  )
}

export default RecetaSugeridaCard