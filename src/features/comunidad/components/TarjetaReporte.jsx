import { Link } from 'react-router-dom'
import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import { IconoBandera, IconoChat, IconoLibro } from '@/features/comunidad/components/Iconos'
import { fechaIso, formatearFecha } from '@/features/comunidad/utils/formatearFecha'
import styles from './TarjetaReporte.module.css'

const ACCIONES = [
  { estado: 'aprobado', etiqueta: 'Aprobar' },
  { estado: 'bloqueado', etiqueta: 'Bloquear' },
]

function TarjetaReporte({ reporte, actualizando, onCambiarEstado }) {
  const esComentario = reporte.tipo !== 'receta'

  return (
    <article className={`${styles.tarjeta} ${styles[reporte.estado] ?? ''}`} aria-label={`Reporte #${reporte.id}`}>
      <Link to={`/comunidad/recetas/${reporte.idReceta}`} className={styles.receta}>
        <ImagenReceta src={reporte.imagenReceta} alt={reporte.nombreReceta} sizes="14rem" className={styles.foto} />
        <span className={styles.recetaNombre}>{reporte.nombreReceta}</span>
      </Link>

      <div className={styles.cuerpo}>
        <header className={styles.cabecera}>
          <span className={styles.id}>#{reporte.id}</span>
          <span className={styles.tipo}>
            {esComentario ? <IconoChat tamano={14} /> : <IconoLibro tamano={14} />}
            {esComentario ? 'Comentario' : 'Receta'}
          </span>
          <span className={`${styles.estado} ${styles[`estado-${reporte.estado}`] ?? ''}`}>{reporte.estado}</span>
        </header>

        <h3 className={styles.motivo}>
          <IconoBandera tamano={16} /> {reporte.motivo}
        </h3>
        <p className={styles.descripcion}>{reporte.descripcion}</p>

        {reporte.comentario && (
          <blockquote className={styles.cita}>
            <p>«{reporte.comentario.texto}»</p>
            <footer>— {reporte.comentario.autor}</footer>
          </blockquote>
        )}

        <footer className={styles.pie}>
          <span className={styles.meta}>
            Reportado por <strong>{reporte.nombreUsuario}</strong> ·{' '}
            <time dateTime={fechaIso(reporte.fecha)}>{formatearFecha(reporte.fecha)}</time>
          </span>
          {reporte.estado === 'pendiente' ? (
            <div className={styles.acciones}>
              {ACCIONES.map(({ estado, etiqueta }) => (
                <button
                  key={estado}
                  type="button"
                  className={`${styles.accion} ${styles[`accion-${estado}`]}`}
                  disabled={actualizando === reporte.id}
                  aria-label={`${etiqueta} reporte #${reporte.id}`}
                  onClick={() => onCambiarEstado(reporte.id, estado)}
                >
                  {etiqueta}
                </button>
              ))}
            </div>
          ) : (
            <span className={styles.resuelto}>Resuelto</span>
          )}
        </footer>
      </div>
    </article>
  )
}

export default TarjetaReporte
