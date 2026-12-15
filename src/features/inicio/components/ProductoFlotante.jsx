import { Link } from 'react-router-dom'
import { buscarCategoria, rutaCategoria } from '@/features/catalogo/utils/categoriasCatalogo'
import { variablesPosicion } from '../utils/objetosPortada'
import styles from './ProductoFlotante.module.css'

function ProductoFlotante({ producto, indice, onEnfocar, onSoltar, en3D }) {
  const categoria = buscarCategoria(producto.categoria)
  const nombreCategoria = categoria?.nombre ?? 'Catálogo'

  return (
    <Link
      to={rutaCategoria(producto.categoria)}
      className={styles['inicio-producto']}
      style={variablesPosicion(producto, indice)}
      aria-label={`${producto.nombre}: ver ${nombreCategoria} en el catálogo`}
      onMouseEnter={() => onEnfocar(producto)}
      onMouseLeave={onSoltar}
      onFocus={() => onEnfocar(producto)}
      onBlur={onSoltar}
    >
      <span className={styles['inicio-producto-flota']}>
        <span
          className={`${styles['inicio-empaque']} ${styles[`inicio-forma-${producto.forma}`]} ${en3D ? styles['inicio-empaque-3d'] : ''}`}
        >
          <span className={styles['inicio-empaque-sello']}>
            {producto.logo ? (
              <img src={producto.logo} alt="" className={styles['inicio-empaque-logo']} loading="lazy" decoding="async" />
            ) : (
              <span className={styles['inicio-empaque-marca']}>{producto.marca}</span>
            )}
          </span>
        </span>
      </span>
      <span className={styles['inicio-producto-etiqueta']} aria-hidden="true">
        {nombreCategoria}
      </span>
    </Link>
  )
}

export default ProductoFlotante
