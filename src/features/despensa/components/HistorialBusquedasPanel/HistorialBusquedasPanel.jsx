import styles from './HistorialBusquedasPanel.module.css'

/**
 * Panel de búsquedas recientes en la despensa con acciones de reintento y limpieza.
 * @param {{
 *   historial?: Array<{ id: string, etiqueta: string, ingredientes: string[], fechaISO?: string }>,
 *   busquedaSeleccionada?: { id?: string } | null,
 *   onReintentar?: (entrada: object) => void,
 *   onLimpiar?: () => void
 * }} props
 */
function HistorialBusquedasPanel({
  historial = [],
  busquedaSeleccionada = null,
  onReintentar = () => {},
  onLimpiar = () => {},
}) {
  return (
    <section className={styles.panel} aria-labelledby="titulo-historial-despensa">
      <div className={styles.header}>
        <div>
          <h2 id="titulo-historial-despensa" className={styles.title}>
            Búsquedas recientes en tu despensa
          </h2>
          <p className={styles.subtitle}>
            Reintenta una combinación anterior o limpia el historial guardado.
          </p>
        </div>

        {historial.length > 0 ? (
          <button
            type="button"
            className={styles.clearButton}
            onClick={onLimpiar}
          >
            Limpiar historial
          </button>
        ) : null}
      </div>

      {historial.length === 0 ? (
        <p className={styles.emptyState}>
          Aún no hay búsquedas recientes registradas.
        </p>
      ) : (
        <ul className={styles.lista} aria-label="Historial de combinaciones de ingredientes">
          {historial.map((entrada) => {
            const esActiva = busquedaSeleccionada?.id === entrada.id

            return (
              <li
                key={entrada.id}
                className={`${styles.item} ${esActiva ? styles.itemActiva : ''}`}
              >
                <span className={styles.etiqueta}>{entrada.etiqueta}</span>
                <button
                  type="button"
                  className={styles.retryButton}
                  onClick={() => onReintentar(entrada)}
                  aria-label={`Reintentar búsqueda con ${entrada.etiqueta}`}
                >
                  Reintentar
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default HistorialBusquedasPanel