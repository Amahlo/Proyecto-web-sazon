import {
  IconoCheck,
  IconoPausa,
  IconoPlay,
  IconoReiniciar,
  IconoTemporizador,
} from '@/features/recetario/components/IconosRecetario/IconosRecetario'
import { formatearTiempoCocina } from '@/features/recetario/hooks/useTemporizadoresCocina'
import botonesStyles from '@/features/recetario/styles/recetarioBotones.module.css'
import styles from './TemporizadorCocina.module.css'

/**
 * Temporizador interactivo persistente con tipografía amigable tabular-nums.
 *
 * @param {{
 *   segundosIniciales: number,
 *   segundosRestantes: number,
 *   activo: boolean,
 *   onAlternar: () => void,
 *   onReiniciar: () => void
 * }} props
 */
export default function TemporizadorCocina({
  segundosIniciales = 0,
  segundosRestantes = segundosIniciales,
  activo = false,
  onAlternar,
  onReiniciar,
}) {
  if (!segundosIniciales || segundosIniciales <= 0) return null

  const completado = segundosRestantes === 0
  const progresoPorcentaje = Math.round(
    ((segundosIniciales - segundosRestantes) / segundosIniciales) * 100,
  )

  return (
    <section
      className={`${styles.temporizador} ${completado ? styles.temporizadorListo : ''}`}
      aria-label="Temporizador del paso"
    >
      <div className={styles.cabecera}>
        <div className={styles.info}>
          <span className={styles.etiqueta}>
            <span className={styles.etiquetaIcono} aria-hidden="true">
              {completado ? (
                <IconoCheck className={styles.iconoSvg} />
              ) : (
                <IconoTemporizador className={styles.iconoSvg} />
              )}
            </span>
            <span>Temporizador sugerido</span>
          </span>
          <p className={styles.estadoTexto} role="status" aria-live="polite">
            {completado
              ? '¡Tiempo cumplido! Revisa tu olla.'
              : activo
                ? 'En marcha — puedes cambiar de paso y seguirá visible arriba'
                : 'Listo para iniciar cuando lo necesites'}
          </p>
        </div>

        <output className={styles.reloj} aria-label="Tiempo restante">
          {formatearTiempoCocina(segundosRestantes)}
        </output>
      </div>

      <progress
        className={`${styles.barra} ${completado ? styles.barraLista : ''}`}
        value={progresoPorcentaje}
        max={100}
        aria-label={`Progreso del temporizador: ${progresoPorcentaje}%`}
      />

      <div className={styles.controles}>
        <button
          type="button"
          className={`${botonesStyles.boton} ${botonesStyles.botonPrimario} ${styles.botonControl}`}
          onClick={onAlternar}
        >
          {activo ? (
            <IconoPausa className={styles.iconoBoton} />
          ) : (
            <IconoPlay className={styles.iconoBoton} />
          )}
          <span>
            {completado ? 'Repetir tiempo' : activo ? 'Pausar' : 'Iniciar'}
          </span>
        </button>

        <button
          type="button"
          className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonControl}`}
          onClick={onReiniciar}
          disabled={!activo && segundosRestantes === segundosIniciales}
        >
          <IconoReiniciar className={styles.iconoBoton} />
          <span>Reiniciar</span>
        </button>
      </div>
    </section>
  )
}
