import styles from './BarraProgresoMatch.module.css'

export function BarraProgresoMatch({
  porcentaje = 0,
  label = 'Coincidencia con despensa',
}) {
  const valorNormalizado = Math.min(
    100,
    Math.max(0, Math.round(Number(porcentaje) || 0)),
  )
  const paso = Math.round(valorNormalizado / 5) * 5

  return (
    <div className={styles.container}>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={label}
        aria-valuenow={valorNormalizado}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={`${styles.fill} ${styles[`step${paso}`]}`} />
      </div>
    </div>
  )
}

export default BarraProgresoMatch