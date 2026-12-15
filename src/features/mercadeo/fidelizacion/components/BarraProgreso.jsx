import styles from './BarraProgreso.module.css'

export default function BarraProgreso({ actual = 0, meta = 0 }) {
  const actualSeguro = Number.isFinite(Number(actual)) ? Math.max(Number(actual), 0) : 0
  const metaSegura = Number.isFinite(Number(meta)) && Number(meta) > 0 ? Number(meta) : 0
  const porcentaje = metaSegura > 0 ? Math.min((actualSeguro / metaSegura) * 100, 100) : 0

  return (
    <div
      className={styles.pista}
      role="progressbar"
      aria-label="Progreso al siguiente nivel"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={Math.round(porcentaje)}
    >
      <div className={styles.relleno} style={{ width: `${porcentaje}%` }} />
    </div>
  )
}
