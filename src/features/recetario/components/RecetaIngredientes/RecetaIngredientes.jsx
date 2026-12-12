import { useState } from 'react'
import useIngredientesReceta from '@/features/recetario/hooks/useIngredientesReceta'
import { formatoCantidad } from '@/features/recetario/utils/formatoCantidad'
import styles from '@/features/recetario/components/RecetaIngredientes/RecetaIngredientes.module.css'

function obtenerNombreIngrediente(ingrediente) {
  const nombre =
    ingrediente?.nombreIngrediente ??
    ingrediente?.nombre ??
    ingrediente?.ingrediente ??
    ingrediente?.name

  if (nombre && typeof nombre === 'object') {
    return nombre.nombre ?? nombre.titulo ?? nombre.name ?? 'Ingrediente'
  }

  return nombre ?? 'Ingrediente'
}

function obtenerNombreProducto(producto) {
  if (!producto || typeof producto !== 'object') return ''

  const nombre = producto.nombre ?? producto.nombreProducto ?? producto.name
  const marca = producto.marca ?? producto.brand

  if (nombre && marca && String(nombre) !== String(marca)) {
    return `${nombre} · ${marca}`
  }

  return nombre ?? marca ?? ''
}

function escalarCantidad(cantidad, factor) {
  if (cantidad == null || cantidad === '' || factor === 1) return cantidad
  const numero = Number(cantidad)
  if (!Number.isFinite(numero) || numero <= 0) return cantidad
  return Number((numero * factor).toFixed(2))
}

function RecetaIngredientes({
  recetaId,
  factorPorciones = 1,
  porcionesSeleccionadas = null,
  porcionesBase = null,
}) {
  const { ingredientes, isLoading, error, empty } = useIngredientesReceta(recetaId)
  const [seleccion, setSeleccion] = useState({ recetaId, marcados: {} })

  const marcados = seleccion.recetaId === recetaId ? seleccion.marcados : {}
  const totalIngredientes = ingredientes.length
  const totalListos = ingredientes.reduce((acc, ingrediente, indice) => {
    const clave = String(
      ingrediente.id ?? `${obtenerNombreIngrediente(ingrediente)}-${indice}`,
    )
    return acc + (marcados[clave] ? 1 : 0)
  }, 0)

  const porcionesModificadas =
    porcionesSeleccionadas != null &&
    porcionesBase != null &&
    porcionesSeleccionadas !== porcionesBase

  function alternarIngrediente(clave) {
    setSeleccion((actual) => {
      const mapaActual = actual.recetaId === recetaId ? actual.marcados : {}
      return {
        recetaId,
        marcados: {
          ...mapaActual,
          [clave]: !mapaActual[clave],
        },
      }
    })
  }

  function limpiarMarcados() {
    setSeleccion({ recetaId, marcados: {} })
  }

  return (
    <section
      className={styles['receta-ingredientes-lista']}
      aria-labelledby="receta-ingredientes-titulo"
    >
      <div className={styles.encabezadoIngredientes}>
        <div className={styles.tituloGrupo}>
          <h2 id="receta-ingredientes-titulo">Ingredientes</h2>
          {!isLoading && !error && !empty && porcionesModificadas && (
            <span className={styles.chipPorciones}>
              Ajustado para {porcionesSeleccionadas}{' '}
              {porcionesSeleccionadas === 1 ? 'porción' : 'porciones'}
            </span>
          )}
        </div>

        {!isLoading && !error && !empty && (
          <div className={styles.resumenChecklist}>
            <span
              className={`${styles.contadorListos} ${totalListos === totalIngredientes ? styles.contadorCompleto : ''}`}
              role="status"
              aria-live="polite"
            >
              {totalListos === totalIngredientes
                ? `✓ ¡Todos listos! (${totalListos}/${totalIngredientes})`
                : `${totalListos} de ${totalIngredientes} listos en mesa`}
            </span>
            {totalListos > 0 && (
              <button
                type="button"
                className={styles.botonLimpiar}
                onClick={limpiarMarcados}
              >
                Desmarcar
              </button>
            )}
          </div>
        )}
      </div>

      {isLoading && (
        <p className={styles.estado} role="status">
          Cargando ingredientes...
        </p>
      )}

      {!isLoading && error && (
        <p className={`${styles.estado} ${styles.estadoError}`} role="alert">
          No fue posible cargar los ingredientes de esta receta.
        </p>
      )}

      {!isLoading && !error && empty && (
        <p className={styles.estado} role="status">
          Esta receta aún no tiene ingredientes asociados.
        </p>
      )}

      {!isLoading && !error && !empty && (
        <div className={styles.libreta}>
          <p className={styles.subtituloLibreta}>
            Marca cada ingrediente que ya tengas listo sobre tu mesa
          </p>

          <ul className={styles.listaLibreta} aria-label="Lista de ingredientes">
            {ingredientes.map((ingrediente, indice) => {
              const nombre = obtenerNombreIngrediente(ingrediente)
              const clave = String(ingrediente.id ?? `${nombre}-${indice}`)
              const idCheck = `ingrediente-listo-${recetaId}-${indice}`
              const estaListo = Boolean(marcados[clave])
              const cantidadEscalada = escalarCantidad(
                ingrediente.cantidad ?? ingrediente.quantity,
                factorPorciones,
              )
              const cantidadTexto =
                formatoCantidad(
                  cantidadEscalada,
                  ingrediente.unidad ??
                    ingrediente.unidadMedida ??
                    ingrediente.unit,
                ) || 'Al gusto'
              const productoRecomendado = obtenerNombreProducto(
                ingrediente.productoNutresa,
              )

              return (
                <li
                  key={clave}
                  className={`${styles.filaIngrediente} ${estaListo ? styles.filaLista : ''}`}
                >
                  <label
                    htmlFor={idCheck}
                    className={styles.checkControl}
                    aria-label={`Marcar ${nombre} como listo`}
                  >
                    <input
                      id={idCheck}
                      type="checkbox"
                      className={styles.checkNativo}
                      checked={estaListo}
                      onChange={() => alternarIngrediente(clave)}
                    />
                    <span
                      className={`${styles.checkVisual} ${estaListo ? styles.checkVisualMarcado : ''}`}
                      aria-hidden="true"
                    >
                      {estaListo ? '✓' : ''}
                    </span>
                  </label>

                  <label htmlFor={idCheck} className={styles.nombreEtiqueta}>
                    {nombre}
                  </label>

                  <span className={styles.cantidadBadge}>{cantidadTexto}</span>

                  {productoRecomendado && (
                    <span className={styles.badgeNutresa}>
                      <span aria-hidden="true">★</span> Recomendado:{' '}
                      {productoRecomendado}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}

export default RecetaIngredientes
