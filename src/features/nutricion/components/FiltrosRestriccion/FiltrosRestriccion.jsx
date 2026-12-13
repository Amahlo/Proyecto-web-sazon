import { useRecetasFiltradas } from '../../hooks/useRecetasFiltradas'
import styles from './FiltrosRestriccion.module.css'

export default function FiltrosRestriccion() {
  const { recetas, cargando, error } = useRecetasFiltradas()

  return (
    <section className={styles.filtros} aria-labelledby="titulo-filtros-restriccion">
      <h2 id="titulo-filtros-restriccion">Recetas para tu perfil</h2>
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
            <li key={receta.id} className={styles.tarjeta}>
              <h3>{receta.nombre}</h3>
              <p>{receta.descripcion}</p>
              <p className={styles.etiquetas}>{receta.restricciones.join(' · ')}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
