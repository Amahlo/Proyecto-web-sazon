import { formatearPuntos, formatearVigencia } from '../utils/campanaFormatters'
import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import BotonParticipar from './BotonParticipar'
import styles from './campanaBanner.module.css'

function CampanaBanner({
  idCampana,
  titulo,
  descripcion,
  imagen,
  puntos,
  vigenciaHasta,
  participando = false,
  cargando = false,
  onParticipar,
}) {
  const inclinacion = useInclinacion3D(4)

  return (
    <article className={`mercadeo-banner-card ${styles.card}`} {...inclinacion}>
      <div className={styles.media}>
        <ImagenReceta
          src={imagen}
          alt={titulo}
          sizes="(min-width: 768px) 40rem, 100vw"
          className={styles.imagen}
        />
        <span className={styles.puntos}>+{formatearPuntos(puntos)}</span>
      </div>

      <div className={styles.contenido}>
        <h2 className={styles.titulo}>{titulo}</h2>
        <p className={styles.descripcion}>
          {descripcion}{' '}
          <span aria-hidden="true">·</span>{' '}
          <time dateTime={vigenciaHasta?.slice(0, 10)}>{formatearVigencia(vigenciaHasta)}</time>
        </p>
      </div>

      <div className={styles.acciones}>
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