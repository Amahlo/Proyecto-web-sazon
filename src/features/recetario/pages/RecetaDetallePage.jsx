import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import BotonFavoritoReceta from '@/features/recetario/components/BotonFavoritoReceta/BotonFavoritoReceta'
import EstrellasReceta from '@/features/recetario/components/EstrellasReceta/EstrellasReceta'
import EtiquetaDificultad from '@/features/recetario/components/EtiquetaDificultad/EtiquetaDificultad'
import {
  IconoCoccion,
  IconoDificultad,
  IconoEstado,
  IconoLapiz,
  IconoPorciones,
  IconoReloj,
} from '@/features/recetario/components/IconosRecetario/IconosRecetario'
import RecetaIngredientes from '@/features/recetario/components/RecetaIngredientes/RecetaIngredientes'
import RecetaPasos from '@/features/recetario/components/RecetaPasos/RecetaPasos'
import useFavoritosRecetas from '@/features/recetario/hooks/useFavoritosRecetas'
import useRecetaDetalle from '@/features/recetario/hooks/useRecetaDetalle.js'
import useResenasRecetas from '@/features/recetario/hooks/useResenasRecetas'
import { obtenerCategoriaReceta } from '@/features/recetario/utils/obtenerCategoriaReceta'
import { puedeEditarReceta } from '@/features/recetario/utils/permisosRecetario'
import botonesStyles from '@/features/recetario/styles/recetarioBotones.module.css'
import styles from '@/features/recetario/pages/RecetaDetallePage.module.css'

const PORCIONES_MIN = 1
const PORCIONES_MAX = 50

function obtenerTexto(valor, alternativo = '') {
  if (valor == null || valor === '') return alternativo
  if (typeof valor === 'string' || typeof valor === 'number') {
    return String(valor)
  }
  if (Array.isArray(valor)) {
    return valor
      .map((elemento) => obtenerTexto(elemento))
      .filter(Boolean)
      .join(', ')
  }
  if (typeof valor === 'object') {
    return obtenerTexto(
      valor.descripcion ??
        valor.nombreReceta ??
        valor.titulo ??
        valor.nombre ??
        valor.label ??
        valor.name ??
        valor.valor,
      alternativo,
    )
  }
  return String(valor)
}

const ESTADO_ETIQUETAS = {
  publicada: 'Publicada',
  borrador: 'Borrador',
}

function formatearMinutos(valor, alternativo = 'No especificado') {
  const texto = obtenerTexto(valor, '')
  if (!texto) return alternativo
  return /^\d+(\.\d+)?$/.test(texto.trim()) ? `${texto.trim()} min` : texto
}

function obtenerNumeroPorciones(receta) {
  const crudo = receta?.porciones ?? receta?.raciones ?? receta?.servings
  const numero = Number(crudo)
  return Number.isFinite(numero) && numero >= PORCIONES_MIN
    ? Math.round(numero)
    : null
}

function RecetaDetallePage() {
  const { id } = useParams()
  const { isAuthenticated, user, token } = useAuth()
  const { receta, isLoading, error, empty } = useRecetaDetalle(id)
  const { esFavorita, estaGuardada, alternarFavorita, alternarGuardada } =
    useFavoritosRecetas()
  const { obtenerResumen } = useResenasRecetas()
  const [imagenFallida, setImagenFallida] = useState('')
  const [ajustePorciones, setAjustePorciones] = useState({ id: null, valor: null })

  const puedeEditar = puedeEditarReceta(user, { isAuthenticated, token })
  const recetaDisponible = !isLoading && !error && !empty && Boolean(receta)
  const favorita = recetaDisponible ? esFavorita(receta.id ?? id) : false
  const guardada = recetaDisponible ? estaGuardada(receta.id ?? id) : false
  const resumenResenas = recetaDisponible
    ? obtenerResumen({ ...receta, id: receta.id ?? id })
    : { promedio: 0, total: 0 }

  const titulo = obtenerTexto(
    receta?.nombreReceta ?? receta?.titulo ?? receta?.nombre ?? receta?.title,
    'Receta sin título',
  )
  const descripcion = obtenerTexto(receta?.descripcion ?? receta?.resumen, '')
  const categoria = receta ? obtenerCategoriaReceta(receta) : ''
  const imagen = obtenerTexto(
    receta?.imagenPrincipal ??
      receta?.imagenUrl ??
      receta?.imagen ??
      receta?.urlImagen ??
      receta?.image,
  )
  const mostrarImagen = Boolean(imagen) && imagenFallida !== imagen

  const dificultadCruda = obtenerTexto(
    receta?.dificultad ?? receta?.difficulty,
    '',
  )
  const estadoCrudo = obtenerTexto(
    receta?.estadoPublicacion ?? receta?.estado,
    '',
  )

  const porcionesBase = obtenerNumeroPorciones(receta)
  const porcionesSeleccionadas =
    porcionesBase != null
      ? ajustePorciones.id === id && ajustePorciones.valor != null
        ? ajustePorciones.valor
        : porcionesBase
      : null
  const factorPorciones =
    porcionesBase != null && porcionesSeleccionadas != null
      ? porcionesSeleccionadas / porcionesBase
      : 1

  function cambiarPorciones(delta) {
    if (porcionesBase == null || porcionesSeleccionadas == null) return
    const siguiente = Math.min(
      PORCIONES_MAX,
      Math.max(PORCIONES_MIN, porcionesSeleccionadas + delta),
    )
    setAjustePorciones({ id, valor: siguiente })
  }

  function restablecerPorciones() {
    setAjustePorciones({ id, valor: porcionesBase })
  }

  const metadatos = [
    {
      clave: 'preparacion',
      etiqueta: 'Preparación',
      icono: <IconoReloj className={styles.iconoSvg} />,
      valor: formatearMinutos(
        receta?.tiempoPreparacion ?? receta?.tiempo ?? receta?.preparationTime,
      ),
    },
    {
      clave: 'coccion',
      etiqueta: 'Cocción',
      icono: <IconoCoccion className={styles.iconoSvg} />,
      valor: formatearMinutos(receta?.tiempoCoccion ?? receta?.cookingTime),
      acentoCalido: true,
    },
    {
      clave: 'porciones',
      etiqueta: 'Porciones',
      icono: <IconoPorciones className={styles.iconoSvg} />,
      anchoMovil: true,
      valor:
        porcionesSeleccionadas != null ? (
          <div className={styles.selectorPorciones}>
            <div className={styles.controlesPorciones} role="group" aria-label="Ajustar porciones">
              <button
                type="button"
                className={styles.botonPorcion}
                onClick={() => cambiarPorciones(-1)}
                disabled={porcionesSeleccionadas <= PORCIONES_MIN}
                aria-label="Disminuir porciones"
              >
                −
              </button>
              <span className={styles.numeroPorciones} aria-live="polite">
                {porcionesSeleccionadas}
              </span>
              <button
                type="button"
                className={styles.botonPorcion}
                onClick={() => cambiarPorciones(1)}
                disabled={porcionesSeleccionadas >= PORCIONES_MAX}
                aria-label="Aumentar porciones"
              >
                +
              </button>
            </div>
            {porcionesSeleccionadas !== porcionesBase && (
              <button
                type="button"
                className={styles.botonResetPorciones}
                onClick={restablecerPorciones}
              >
                Original ({porcionesBase})
              </button>
            )}
          </div>
        ) : (
          obtenerTexto(
            receta?.porciones ?? receta?.raciones ?? receta?.servings,
            'No especificadas',
          )
        ),
    },
    {
      clave: 'dificultad',
      etiqueta: 'Dificultad',
      icono: <IconoDificultad className={styles.iconoSvg} />,
      anchoMovil: !puedeEditar,
      valor: dificultadCruda ? (
        <EtiquetaDificultad dificultad={dificultadCruda} tamano="sm" />
      ) : (
        'No especificada'
      ),
    },
    ...(puedeEditar
      ? [
          {
            clave: 'estado',
            etiqueta: 'Estado (Admin)',
            icono: <IconoEstado className={styles.iconoSvg} />,
            valor:
              ESTADO_ETIQUETAS[estadoCrudo.toLowerCase()] ??
              (estadoCrudo || 'Sin publicar'),
            anchoCompleto: true,
          },
        ]
      : []),
  ]

  return (
    <div className={styles.detalle}>
      <nav className={styles.barraSuperior} aria-label="Navegación y gestión de receta">
        <Link
          className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
          to="/recetario"
        >
          ← Volver al recetario
        </Link>

        {recetaDisponible && (
          <div className={styles.barraSuperiorAcciones}>
            <BotonFavoritoReceta
              receta={{ ...receta, id: receta.id ?? id }}
              activo={favorita}
              tipo="favorito"
              onAlternar={alternarFavorita}
              variante="pildora"
            />

            <BotonFavoritoReceta
              receta={{ ...receta, id: receta.id ?? id }}
              activo={guardada}
              tipo="guardar"
              onAlternar={alternarGuardada}
              variante="pildora"
            />

            {puedeEditar && (
              <Link
                className={styles.botonEditarSutil}
                to={`/recetas/${encodeURIComponent(id)}/editar`}
              >
                <IconoLapiz className={styles.iconoEditar} />
                <span>Editar receta</span>
              </Link>
            )}
          </div>
        )}
      </nav>

      {isLoading && (
        <p className={styles.estado} role="status">
          Cargando receta...
        </p>
      )}

      {!isLoading && error && (
        <p className={`${styles.estado} ${styles.estadoError}`} role="alert">
          No fue posible cargar la receta. Inténtalo de nuevo más tarde.
        </p>
      )}

      {!isLoading && !error && (empty || !receta) && (
        <p className={styles.estado} role="status">
          No se encontró la receta solicitada.
        </p>
      )}

      {recetaDisponible && (
        <section className={styles.seccion} aria-label={`Receta: ${titulo}`}>
          <article className={styles.contenidoPrincipal}>
            <div className={styles.encabezado}>
              <div className={styles.encabezadoMeta}>
                <EtiquetaDificultad dificultad={dificultadCruda} tamano="md" />
                {categoria && (
                  <span className={styles.chipCategoria}>{categoria}</span>
                )}
                <EstrellasReceta
                  promedio={resumenResenas.promedio}
                  total={resumenResenas.total}
                  tamano="md"
                  mostrarTextoResenas
                />
              </div>

              <h1>{titulo}</h1>

              {descripcion ? (
                <p className={styles.entradilla}>{descripcion}</p>
              ) : null}
            </div>

            <RecetaIngredientes
              recetaId={id}
              factorPorciones={factorPorciones}
              porcionesSeleccionadas={porcionesSeleccionadas}
              porcionesBase={porcionesBase}
            />
            <RecetaPasos recetaId={id} />

            {receta.notas || receta.consejos || receta.contenido ? (
              <section className={styles.seccionContenido}>
                <h2>Notas adicionales</h2>
                <p>
                  {obtenerTexto(
                    receta.notas ?? receta.consejos ?? receta.contenido,
                  )}
                </p>
              </section>
            ) : null}
          </article>

          <aside
            className={styles.panelLateral}
            aria-label="Imagen, datos y acción principal de la receta"
          >
            <div className={styles.imagenPrincipal}>
              {mostrarImagen ? (
                <img
                  src={imagen}
                  alt={titulo}
                  onError={() => setImagenFallida(imagen)}
                />
              ) : (
                <p className={styles.imagenNoDisponible}>
                  Imagen de receta no disponible
                </p>
              )}
            </div>

            <section
              className={styles.tarjetaMetadatos}
              aria-labelledby="metadatos-titulo"
            >
              <h2 id="metadatos-titulo">Detalles de la receta</h2>
              <ul
                className={styles.metadatos}
                aria-label="Información de la receta"
              >
                {metadatos.map(({ clave, etiqueta, icono, valor, anchoCompleto, anchoMovil, acentoCalido }) => (
                  <li
                    className={`${styles.metadato} ${anchoCompleto ? styles.metadatoAncho : ''} ${anchoMovil ? styles.metadatoAnchoMovil : ''}`.trim()}
                    key={clave}
                  >
                    <div className={styles.metadatoCabecera}>
                      <span
                        className={`${styles.iconoBadge} ${acentoCalido ? styles.iconoBadgeCalido : ''}`}
                      >
                        {icono}
                      </span>
                      <span className={styles.etiquetaMetadato}>
                        {etiqueta}
                      </span>
                    </div>
                    <div className={styles.valorMetadato}>{valor}</div>
                  </li>
                ))}
              </ul>
            </section>

            <Link
              className={`${botonesStyles.boton} ${botonesStyles.botonPrimario} ${botonesStyles.botonTactil} ${styles.botonCocinaLateral}`}
              to={`/recetas/${encodeURIComponent(id)}/cocina`}
            >
              Iniciar modo cocina
            </Link>
          </aside>
        </section>
      )}
    </div>
  )
}

export default RecetaDetallePage