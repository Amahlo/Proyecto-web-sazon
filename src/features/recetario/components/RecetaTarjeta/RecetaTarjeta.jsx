import { useState } from 'react'
import { Link } from 'react-router-dom'
import EtiquetaDificultad from '@/features/recetario/components/EtiquetaDificultad/EtiquetaDificultad'
import styles from './RecetaTarjeta.module.css'

/**
 * Tarjeta de receta con imagen, etiqueta de dificultad por color y navegación en toda la ficha.
 *
 * @param {{ receta: Record<string, unknown> }} props
 */
export default function RecetaTarjeta({ receta = {} }) {
  const [imagenFallida, setImagenFallida] = useState('')

  const id = receta.id ?? receta._id
  const titulo =
    receta.nombreReceta ?? receta.titulo ?? receta.nombre ?? receta.title ?? 'Receta sin título'
  const descripcion = receta.descripcion ?? receta.resumen ?? ''
  const imagenUrl =
    receta.imagenUrl ??
    receta.imagenPrincipal ??
    receta.imagen ??
    receta.urlImagen ??
    receta.image ??
    ''
  const tiempoPreparacion = receta.tiempoPreparacion
  const tiempoCoccion = receta.tiempoCoccion
  const porciones = receta.porciones ?? receta.raciones
  const dificultadCruda = receta.dificultad ?? receta.nivelDificultad ?? ''
  const momentoDelDia = receta.momentoDelDia ?? receta.momentoDia ?? receta.momento ?? ''

  const mostrarImagen = Boolean(imagenUrl) && imagenFallida !== imagenUrl
  const altTexto = `Fotografía de ${titulo}`
  const rutaDetalle = id != null ? `/recetas/${encodeURIComponent(id)}` : null

  const contenidoTarjeta = (
    <>
      <figure className={styles.figura}>
        {mostrarImagen ? (
          <img
            src={imagenUrl}
            alt={altTexto}
            className={styles.imagen}
            loading="lazy"
            onError={() => setImagenFallida(imagenUrl)}
          />
        ) : (
          <div className={styles.sinImagen} aria-hidden="true">
            Imagen no disponible
          </div>
        )}
        <EtiquetaDificultad
          dificultad={dificultadCruda}
          tamano="sm"
          className={styles.insigniaDificultad}
        />
      </figure>

      <div className={styles.contenido}>
        <h2 className={styles.titulo}>{titulo}</h2>

        {descripcion ? <p className={styles.descripcion}>{descripcion}</p> : null}

        <dl className={styles.metadatos}>
          {tiempoPreparacion != null && (
            <div className={styles.dato}>
              <dt>Preparación</dt>
              <dd>{tiempoPreparacion} min</dd>
            </div>
          )}
          {tiempoCoccion != null && (
            <div className={styles.dato}>
              <dt>Cocción</dt>
              <dd>{tiempoCoccion} min</dd>
            </div>
          )}
          {porciones != null && (
            <div className={styles.dato}>
              <dt>Porciones</dt>
              <dd>{porciones}</dd>
            </div>
          )}
          {momentoDelDia && (
            <div className={styles.dato}>
              <dt>Momento</dt>
              <dd>{momentoDelDia}</dd>
            </div>
          )}
        </dl>
      </div>
    </>
  )

  return (
    <article className={styles.tarjeta}>
      {rutaDetalle ? (
        <Link
          className={styles.tarjetaEnlace}
          to={rutaDetalle}
          aria-label={`Ver receta ${titulo}`}
        >
          {contenidoTarjeta}
        </Link>
      ) : (
        contenidoTarjeta
      )}
    </article>
  )
}