import { useId } from 'react'
import { IconoEstrella } from '@/features/recetario/components/IconosRecetario/IconosRecetario'
import styles from './EstrellasReceta.module.css'

const POSICIONES = [1, 2, 3, 4, 5]

function obtenerEstadoEstrella(promedio, posicion) {
  if (promedio >= posicion - 0.25) return 'llena'
  if (promedio >= posicion - 0.75) return 'media'
  return 'vacia'
}

/**
 * Muestra la calificación promedio en estrellas redondeadas proveniente del módulo de Reseñas.
 *
 * @param {{
 *   promedio?: number,
 *   total?: number,
 *   tamano?: 'sm' | 'md',
 *   mostrarTextoResenas?: boolean,
 *   className?: string
 * }} props
 */
export default function EstrellasReceta({
  promedio = 0,
  total = 0,
  tamano = 'sm',
  mostrarTextoResenas = false,
  className = '',
}) {
  const idBase = useId()
  const tieneResenas = total > 0 && promedio > 0
  const promedioFormateado = tieneResenas ? promedio.toFixed(1) : '0.0'
  const etiqueta = tieneResenas
    ? `Calificación de ${promedioFormateado} de 5 estrellas basada en ${total} ${total === 1 ? 'reseña' : 'reseñas'}`
    : 'Sin reseñas de usuarios todavía'

  return (
    <div
      className={`${styles.contenedor} ${tamano === 'md' ? styles.mediano : styles.compacto} ${className}`.trim()}
      role="img"
      aria-label={etiqueta}
      title={etiqueta}
    >
      <span className={styles.grupoEstrellas} aria-hidden="true">
        {POSICIONES.map((posicion) => {
          const estado = tieneResenas
            ? obtenerEstadoEstrella(promedio, posicion)
            : 'vacia'
          return (
            <IconoEstrella
              key={posicion}
              estado={estado}
              clipId={`${idBase}-estrella-${posicion}`}
              className={`${styles.estrella} ${estado === 'vacia' ? styles.estrellaVacia : styles.estrellaActiva}`}
            />
          )
        })}
      </span>

      {tieneResenas ? (
        <span className={styles.textoResumen}>
          <strong className={styles.promedio}>{promedioFormateado}</strong>
          <span className={styles.conteo}>
            ({total}
            {mostrarTextoResenas ? ` ${total === 1 ? 'reseña' : 'reseñas'}` : ''})
          </span>
        </span>
      ) : (
        <span className={styles.sinResenas}>Sin reseñas</span>
      )}
    </div>
  )
}
