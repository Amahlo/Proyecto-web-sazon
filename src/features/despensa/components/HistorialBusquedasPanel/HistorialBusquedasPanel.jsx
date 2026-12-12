import { useState } from 'react'
import { IconoPapelera } from '@/features/comunidad/components/Iconos'
import { tiempoRelativo } from '@/features/despensa/utils/tiempoRelativo'
import styles from './HistorialBusquedasPanel.module.css'

function HistorialBusquedasPanel({
  historial = [],
  busquedaSeleccionada = null,
  onReintentar = () => {},
  onLimpiar = () => {},
}) {
  const [confirmando, setConfirmando] = useState(false)

  const confirmarLimpieza = () => {
    onLimpiar()
    setConfirmando(false)
  }

  return (
    <section className={styles.panel} aria-labelledby="titulo-historial-despensa">
      <div className={styles.header}>
        <div>
          <p className={styles.sobretitulo}>Historial</p>
          <h2 id="titulo-historial-despensa" className={styles.title}>
            Búsquedas recientes
          </h2>
        </div>

        {historial.length > 0 && !confirmando ? (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => setConfirmando(true)}
          >
            <IconoPapelera tamano={14} />
            Limpiar
          </button>
        ) : null}
      </div>

      {confirmando ? (
        <div className={styles.confirmacion} role="alertdialog" aria-labelledby="confirmar-limpiar-historial">
          <p id="confirmar-limpiar-historial">
            ¿Borrar las {historial.length} búsquedas guardadas?
          </p>
          <div className={styles.confirmacionAcciones}>
            <button type="button" className={styles.botonNo} onClick={() => setConfirmando(false)} autoFocus>
              Cancelar
            </button>
            <button type="button" className={styles.botonSi} onClick={confirmarLimpieza}>
              Sí, borrar
            </button>
          </div>
        </div>
      ) : null}

      <p className={styles.subtitle}>
        Toca una combinación para reintentarla.
      </p>

      {historial.length === 0 ? (
        <p className={styles.emptyState}>
          Aún no hay búsquedas recientes registradas.
        </p>
      ) : (
        <ul className={styles.lista} aria-label="Historial de combinaciones de ingredientes">
          {historial.map((entrada) => {
            const esActiva = busquedaSeleccionada?.id === entrada.id
            const total = entrada.ingredientes?.length ?? 0
            const cuando = tiempoRelativo(entrada.fechaISO)

            return (
              <li key={entrada.id}>
                <button
                  type="button"
                  className={`${styles.item} ${esActiva ? styles.itemActiva : ''}`}
                  onClick={() => onReintentar(entrada)}
                  aria-label={`Reintentar búsqueda con ${entrada.etiqueta}`}
                  aria-pressed={esActiva}
                  title={entrada.etiqueta}
                >
                  <span className={styles.contador} aria-hidden="true">{total}</span>
                  <span className={styles.textos}>
                    <span className={styles.etiqueta}>{entrada.etiqueta}</span>
                    <span className={styles.meta}>
                      {total} {total === 1 ? 'ingrediente' : 'ingredientes'}
                      {cuando ? ` · ${cuando}` : ''}
                    </span>
                  </span>
                  <span className={styles.icono} aria-hidden="true">↻</span>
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
