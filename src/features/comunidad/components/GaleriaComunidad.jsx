import { IconoCamara } from '@/features/comunidad/components/Iconos'
import styles from './GaleriaComunidad.module.css'

function GaleriaComunidad({ comentarios = [] }) {
  const conFoto = comentarios.filter((comentario) => comentario.imagenUrl ?? comentario.imagen)

  if (conFoto.length === 0) {
    return (
      <p className={styles.vacia}>
        <IconoCamara tamano={18} /> Aún no hay fotos. Sé la primera persona en subir su plato.
      </p>
    )
  }

  return (
    <ul className={styles.galeria} aria-label="Fotos de la comunidad">
      {conFoto.map((comentario) => (
        <li key={comentario.id}>
          <figure className={styles.foto}>
            <img
              src={comentario.imagenUrl ?? comentario.imagen}
              alt={`Galería: plato de ${comentario.autor}`}
              loading="lazy"
            />
            <figcaption>
              <strong>{comentario.autor}</strong>
              {comentario.calificacion ? <span>★ {comentario.calificacion}</span> : null}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}

export default GaleriaComunidad
