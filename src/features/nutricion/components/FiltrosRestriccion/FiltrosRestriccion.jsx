import { useRecetasFiltradas } from '../../hooks/useRecetasFiltradas'
import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import styles from './FiltrosRestriccion.module.css'

function TarjetaReceta({ receta }) {
  const inclinacion = useInclinacion3D(5)

  return (
    <li className={styles.tarjeta} {...inclinacion}>
      <div className={styles.media}>
        <ImagenReceta
          src={receta.imagen}
          alt={receta.nombre}
          sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw"
          className={styles.imagen}
        />
      </div>
      <div className={styles.cuerpo}>
        <h3>{receta.nombre}</h3>
        <p>{receta.descripcion}</p>
        <ul className={styles.etiquetas} aria-label="Preferencias que cumple">
          {receta.restricciones.map((restriccion) => (
            <li key={restriccion} className={styles.etiqueta}>{restriccion}</li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function FiltrosRestriccion() {
  const { recetas, cargando, error } = useRecetasFiltradas()

  return (
    <section className={styles.filtros} aria-labelledby="titulo-filtros-restriccion">
      <div className={styles.encabezado}>
        <h2 id="titulo-filtros-restriccion">Recetas para tu perfil</h2>
        {!cargando && !error && (
          <span className={styles.conteo}>
            {recetas.length} {recetas.length === 1 ? 'receta' : 'recetas'}
          </span>
        )}
      </div>
      <p>Se muestran según las preferencias alimentarias que tengas activas.</p>

      {cargando && <p role="status">Cargando recetas…</p>}
      {error && <p role="alert">{error}</p>}
      {!cargando && !error && recetas.length === 0 && (
        <p role="alert" className={styles.vacio}>
          Ninguna receta cumple con todas tus preferencias alimentarias. Prueba desactivando alguna.
        </p>
      )}

      {recetas.length > 0 && (
        <ul className={styles.listaRecetas} role="list">
          {recetas.map((receta) => (
            <TarjetaReceta key={receta.id} receta={receta} />
          ))}
        </ul>
      )}
    </section>
  )
}
