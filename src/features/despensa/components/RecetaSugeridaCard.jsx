import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import { IconoReloj } from '@/features/comunidad/components/Iconos'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import styles from './PanelSugerenciasRecetas.module.css'
import BarraProgresoMatch from './BarraProgresoMatch'
import FaltanteLabel from './FaltanteLabel/FaltanteLabel'

const nivelCoincidencia = (porcentaje) => {
  if (porcentaje >= 75) return 'alta'
  if (porcentaje >= 40) return 'media'
  return 'baja'
}

function RecetaSugeridaCard({
  titulo = 'Receta sugerida',
  matchPorcentaje = 0,
  tiempoPreparacion = '',
  faltantes = [],
  imagen = '',
}) {
  const porcentajeNormalizado = Math.round(Number(matchPorcentaje) || 0)
  const inclinacion = useInclinacion3D()

  return (
    <article
      className={styles.card}
      data-nivel={nivelCoincidencia(porcentajeNormalizado)}
      aria-label={titulo}
      {...inclinacion}
    >
      <div className={styles.portada}>
        <ImagenReceta
          src={imagen}
          alt={titulo}
          className={styles.foto}
          sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw"
        />
        <span className={styles.velo} aria-hidden="true" />
        <span
          className={styles.matchBadge}
          aria-label={`Coincidencia del ${porcentajeNormalizado} por ciento`}
        >
          {porcentajeNormalizado}% match
        </span>
        <span className={styles.porcentaje} aria-hidden="true">
          {porcentajeNormalizado}
          <small>%</small>
        </span>
        <span className={styles.porcentajeTexto} aria-hidden="true">
          de tus ingredientes
        </span>
      </div>

      <div className={styles.recetaInfo}>
        <span className={styles.categoria}>Receta sugerida</span>
        <h3 className={styles.recetaTitulo}>{titulo}</h3>
        {tiempoPreparacion ? (
          <p className={styles.recetaDetalle}>
            <IconoReloj tamano={13} />
            Tiempo estimado: {tiempoPreparacion}
          </p>
        ) : null}
        <FaltanteLabel porcentajeCoincidencia={porcentajeNormalizado} faltantes={faltantes} />
        <div className={styles.matchSection}>
          <BarraProgresoMatch porcentaje={porcentajeNormalizado} />
        </div>
      </div>
    </article>
  )
}

export default RecetaSugeridaCard
