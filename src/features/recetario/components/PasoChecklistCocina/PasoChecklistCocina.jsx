import { IconoCheck } from '@/features/recetario/components/IconosRecetario/IconosRecetario'
import { resaltarTextoCocina } from '@/features/recetario/utils/resaltarInstruccion'
import styles from './PasoChecklistCocina.module.css'

/**
 * Checklist voluntario de sub-acciones con refuerzo visual suave en verde menta.
 *
 * @param {{
 *   numeroPaso: number,
 *   subpasos: string[],
 *   completados: boolean[],
 *   onAlternar: (indiceSubpaso: number) => void
 * }} props
 */
export default function PasoChecklistCocina({
  numeroPaso,
  subpasos = [],
  completados = [],
  onAlternar,
}) {
  const total = subpasos.length
  const realizados = completados.filter(Boolean).length
  const porcentaje = total > 0 ? Math.round((realizados / total) * 100) : 100
  const pasoListo = total > 0 && realizados === total

  return (
    <section
      className={styles.checklistSeccion}
      aria-labelledby={`checklist-paso-${numeroPaso}`}
    >
      <div
        className={`${styles.progresoInterno} ${pasoListo ? styles.progresoInternoListo : ''}`}
      >
        <div className={styles.progresoEncabezado}>
          <h3 id={`checklist-paso-${numeroPaso}`} className={styles.subtitulo}>
            Acciones de este paso
          </h3>
          <span
            className={`${styles.porcentajePill} ${pasoListo ? styles.porcentajeCompleto : ''}`}
            aria-live="polite"
          >
            {realizados}/{total}
          </span>
        </div>

        <p
          className={`${styles.resumenProgreso} ${pasoListo ? styles.resumenListo : ''}`}
          role="status"
          aria-live="polite"
        >
          {pasoListo && (
            <span className={styles.checkBannerIcono} aria-hidden="true">
              <IconoCheck className={styles.iconoCheckPequeno} />
            </span>
          )}
          <span>
            {pasoListo
              ? '¡Listo! Ya completaste las acciones de este paso'
              : `Ayuda visual opcional: ${realizados} de ${total} acciones marcadas`}
          </span>
        </p>

        <progress
          className={`${styles.barraProgreso} ${pasoListo ? styles.barraCompleta : ''}`}
          value={porcentaje}
          max={100}
          aria-label={`Avance de este paso: ${realizados} de ${total} acciones marcadas (${porcentaje}%)`}
        />
      </div>

      <ul className={styles.lista}>
        {subpasos.map((accion, indice) => {
          const marcada = Boolean(completados[indice])
          const idCheckbox = `paso-${numeroPaso}-accion-${indice}`

          return (
            <li key={idCheckbox}>
              <label
                htmlFor={idCheckbox}
                className={`${styles.tarea} ${marcada ? styles.tareaCompletada : ''}`}
              >
                <input
                  id={idCheckbox}
                  type="checkbox"
                  className={styles.checkboxNativo}
                  checked={marcada}
                  onChange={() => onAlternar(indice)}
                />
                <span className={styles.casillaVisual} aria-hidden="true">
                  {marcada && <IconoCheck className={styles.iconoCheck} />}
                </span>
                <span className={styles.textoTarea}>
                  {resaltarTextoCocina(accion, {
                    claseTiempo: styles.resaltadoTiempo,
                    claseCantidad: styles.resaltadoCantidad,
                  })}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
