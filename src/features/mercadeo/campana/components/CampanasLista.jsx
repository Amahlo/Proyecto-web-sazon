import { useMemo } from 'react'
import { useCampanas } from '../hooks/useCampanas'
import { useParticipacion } from '../hooks/useParticipacion'
import { filtrarParticipacionesValidas } from '../utils/campanaSemillaValidator'
import CampanaBanner from './CampanaBanner'
import styles from './campanaBanner.module.css'

function CampanasLista({ onPuntosGanados }) {
  const { campanas, cargando, error } = useCampanas()
  const {
    idsParticipando,
    idEnProceso,
    error: errorParticipacion,
    participar,
  } = useParticipacion({
    onParticipacionExitosa: ({ idCampana, puntos }) =>
      onPuntosGanados?.(puntos, `campana-${idCampana}`),
  })

  const idsValidos = useMemo(
    () => filtrarParticipacionesValidas(campanas, idsParticipando),
    [campanas, idsParticipando],
  )

  if (cargando) {
    return <p role="status" className={styles.estado}>Cargando campañas...</p>
  }

  if (error) {
    return <p role="alert" className={styles.estado}>{error}</p>
  }

  if (campanas.length === 0) {
    return <p className={styles.estado}>No hay campañas vigentes por ahora.</p>
  }

  return (
    <section aria-label="Campañas de temporada" className={styles.lista}>
      {errorParticipacion ? (
        <p role="alert" className={styles.estado}>{errorParticipacion}</p>
      ) : null}

      {campanas.map((campana) => (
        <CampanaBanner
          key={campana.id}
          idCampana={campana.id}
          titulo={campana.titulo}
          descripcion={campana.descripcion}
          imagen={campana.imagen}
          puntos={campana.puntos}
          vigenciaHasta={campana.vigenciaHasta}
          participando={idsValidos.includes(campana.id)}
          cargando={idEnProceso === campana.id}
          onParticipar={participar}
        />
      ))}
    </section>
  )
}

export default CampanasLista