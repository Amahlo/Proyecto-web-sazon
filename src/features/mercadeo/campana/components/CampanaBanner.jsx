import { formatearPuntos, formatearVigencia } from '../utils/campanaFormatters'
import BotonParticipar from './BotonParticipar'
import styles from './campanaBanner.module.css'

function CampanaBanner({
  idCampana,
  titulo,
  descripcion,
  puntos,
  vigenciaHasta,
  participando = false,
  cargando = false,
  onParticipar,
}) {
  return (
    <article className={`mercadeo-banner-card ${styles.card}`}>
      <div className={styles.contenido}>
        <h2 className={styles.titulo}>{titulo}</h2>
        <p className={styles.descripcion}>
          {descripcion}{' '}
          <span aria-hidden="true">·</span>{' '}
          <time dateTime={vigenciaHasta?.slice(0, 10)}>{formatearVigencia(vigenciaHasta)}</time>
        </p>
      </div>

      <div className={styles.acciones}>
        <span className={styles.puntos}>+{formatearPuntos(puntos)}</span>
        <BotonParticipar
          idCampana={idCampana}
          participando={participando}
          cargando={cargando}
          onParticipar={onParticipar}
        />
      </div>
    </article>
  )
}

export default CampanaBanner