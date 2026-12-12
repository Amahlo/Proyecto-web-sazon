import RecetaSugeridaCard from './RecetaSugeridaCard'
import styles from './PanelSugerenciasRecetas.module.css'

/**
 * Panel principal de recetas compatibles con la despensa actual ("Puedes cocinar X recetas").
 * @param {{
 *   sugerencias: Array<{ id: string|number, titulo: string, matchPorcentaje: number, tiempoPreparacion?: string }>,
 *   isLoading?: boolean,
 *   error?: string|null,
 *   empty?: boolean,
 *   despensaVacia?: boolean
 * }} props
 */

function PanelSugerenciasRecetas({
  sugerencias = [],
  isLoading = false,
  error = null,
  empty = false,
  despensaVacia = false,
}) {
  const totalRecetas = sugerencias.length
  const etiquetaRecetas = totalRecetas === 1 ? 'receta' : 'recetas'

  return (
    <section className={styles.panel} aria-labelledby="titulo-panel-sugerencias">
      <header className={styles.panelHeader}>
        <p className={styles.sobretitulo}>Sugerencias con tu despensa</p>
        <h2 id="titulo-panel-sugerencias" className={styles.panelTitle}>
          Puedes cocinar {totalRecetas} {etiquetaRecetas}
        </h2>
        <p className={styles.panelSubtitle}>
          Coincidencias ordenadas de mayor a menor según los ingredientes de tu despensa.
        </p>
      </header>

      {error ? (
        <p className={styles.errorBanner} role="alert">
          {error}
        </p>
      ) : null}

      {isLoading ? (
        <div className={styles.statusState} role="status">
          Calculando coincidencias con los ingredientes de tu despensa...
        </div>
      ) : null}

      {!isLoading && !error && (despensaVacia || empty) ? (
        <div className={styles.statusState}>
          {despensaVacia
            ? 'Agrega ingredientes a tu despensa para descubrir recetas compatibles en tiempo real.'
            : 'Aún no encontramos recetas que coincidan con tus ingredientes actuales.'}
        </div>
      ) : null}

      {!isLoading && !error && totalRecetas > 0 ? (
        <div className={styles.grid}>
          {sugerencias.map((receta) => (
            <RecetaSugeridaCard
              key={receta.id}
              titulo={receta.titulo}
              matchPorcentaje={receta.matchPorcentaje}
              tiempoPreparacion={receta.tiempoPreparacion}
              faltantes={receta.faltantes}
              imagen={receta.imagen}
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}
export default PanelSugerenciasRecetas