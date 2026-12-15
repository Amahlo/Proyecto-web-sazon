import { usePuntosUsuario } from '../hooks/usePuntosUsuario.jsx'
import { formatearPuntos } from '../utils/formatters.js'
import BarraProgreso from './BarraProgreso.jsx'
import styles from './PuntosCard.module.css'

export default function PuntosCard() {
  const { puntos, nivel, puntosSiguienteNivel, cargando, error } = usePuntosUsuario()

  if (cargando) {
    return (
      <aside className={styles.tarjeta}>
        <p className={styles.estado}>Cargando puntos...</p>
      </aside>
    )
  }

  if (error) {
    return (
      <aside className={styles.tarjeta}>
        <p className={`${styles.estado} ${styles.error}`}>{error}</p>
      </aside>
    )
  }

  const puntosFaltantes = Math.max(puntosSiguienteNivel - puntos, 0)

  return (
    <aside className={styles.tarjeta} aria-labelledby="mis-puntos-titulo">
      <div className={styles.encabezado}>
        <span id="mis-puntos-titulo" className={styles.etiqueta}>Mis puntos</span>
        <span className={styles.nivel}>Nivel {nivel}</span>
      </div>

      <h2 className={styles.puntos}>{formatearPuntos(puntos)}</h2>

      <BarraProgreso actual={puntos} meta={puntosSiguienteNivel} />

      <p className={styles.faltan}>
        {formatearPuntos(puntosFaltantes)} puntos para el siguiente nivel
      </p>
    </aside>
  )
}
