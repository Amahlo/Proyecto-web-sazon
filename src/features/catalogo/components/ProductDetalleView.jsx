import { Link } from 'react-router-dom'
import { IconoCarpeta, IconoEstrella, IconoReloj } from '@/features/comunidad/components/Iconos'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import styles from './ProductDetalleView.module.css'

function ProductDetalleView({ producto, recetas = [] }) {
  const {
    nombre = '',
    marca = '',
    categoria = '',
    descripcion = '',
    imagen = '',
    disponible = true,
  } = producto

  const inclinacion = useInclinacion3D(4)
  const altText = `Fotografía oficial de ${nombre}, marca ${marca}`
  const totalRecetas = `${recetas.length} ${recetas.length === 1 ? 'receta' : 'recetas'}`

  return (
    <div className={styles.detailWrapper}>
      <Link to="/catalogo" className={styles.backLink}>
        ← Volver al catálogo
      </Link>

      <article className={`${styles.productCard} catalogo-producto-detalle`}>
        <figure className={styles.mediaBox} {...inclinacion}>
          <img src={imagen} alt={altText} className={styles.productImage} />
        </figure>

        <div className={styles.infoBox}>
          <p className={styles.sobretitulo}>Sa·zón · Ficha de producto</p>

          <div className={styles.metaRow}>
            <span className={styles.brandBadge}>{marca}</span>
            <span className={styles.categoryTag}>{categoria}</span>
          </div>

          <h1 className={styles.title}>{nombre}</h1>
          <p className={styles.description}>{descripcion}</p>

          <p
            className={`${styles.statusRow} ${disponible ? styles.statusDisponible : styles.statusAgotado}`}
          >
            <span className={styles.statusPunto} aria-hidden="true" />
            {disponible ? 'Disponible en portafolio Nutresa' : 'No disponible temporalmente'}
          </p>

          <section className={styles.recipesSection} aria-labelledby="recetas-relacionadas-titulo">
            <div className={styles.recipesEncabezado}>
              <h2 id="recetas-relacionadas-titulo" className={styles.recipesHeading}>
                Recetas donde aparece este producto
              </h2>
              <span className={styles.recipesConteo}>{totalRecetas}</span>
            </div>

            {recetas.length === 0 ? (
              <p className={styles.emptyRecipes}>
                Aún no hay recetas asociadas a este producto en el recetario.
              </p>
            ) : (
              <div className={styles.recipesGrid}>
                {recetas.map((receta) => (
                  <article key={receta.id} className={styles.recipeItem}>
                    <span className={styles.recipeIcono} aria-hidden="true">
                      <IconoCarpeta tamano={16} />
                    </span>
                    <h3 className={styles.recipeTitle}>{receta.titulo}</h3>
                    <div className={styles.recipeMeta}>
                      {receta.tiempoPreparacion ? (
                        <span className={styles.recipeDato}>
                          <IconoReloj tamano={14} /> {receta.tiempoPreparacion}
                        </span>
                      ) : null}
                      {receta.dificultad ? (
                        <span className={styles.recipeDato}>
                          <IconoEstrella tamano={14} /> Dificultad: {receta.dificultad}
                        </span>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </article>
    </div>
  )
}

export default ProductDetalleView
