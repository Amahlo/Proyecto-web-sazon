import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Alerta from '@/features/recetario/components/Alerta/Alerta'
import BotonFavoritoReceta from '@/features/recetario/components/BotonFavoritoReceta/BotonFavoritoReceta'
import EstrellasReceta from '@/features/recetario/components/EstrellasReceta/EstrellasReceta'
import EtiquetaDificultad from '@/features/recetario/components/EtiquetaDificultad/EtiquetaDificultad'
import {
  IconoCorazon,
  IconoDesayunos,
  IconoMarcador,
  IconoPorciones,
  IconoRapidas,
  IconoReloj,
  IconoSopas,
  IconoTodos,
  IconoTradicionales,
} from '@/features/recetario/components/IconosRecetario/IconosRecetario'
import RecetaBtnNuevo from '@/features/recetario/components/RecetaBtnNuevo/RecetaBtnNuevo'
import useFavoritosRecetas from '@/features/recetario/hooks/useFavoritosRecetas'
import useRecetaEditor from '@/features/recetario/hooks/useRecetaEditor'
import useResenasRecetas from '@/features/recetario/hooks/useResenasRecetas'
import { obtenerCategoriaReceta } from '@/features/recetario/utils/obtenerCategoriaReceta'
import styles from './RecetarioPage.module.css'
import filtroStyles from './RecetarioFiltros.module.css'

const CATEGORIAS_RAPIDAS = [
  { id: 'todos', etiqueta: 'Todos', Icono: IconoTodos },
  { id: 'desayunos', etiqueta: 'Desayunos', Icono: IconoDesayunos },
  { id: 'sopas', etiqueta: 'Sopas', Icono: IconoSopas },
  { id: 'tradicionales', etiqueta: 'Tradicionales', Icono: IconoTradicionales },
  { id: 'rapidas', etiqueta: 'Rápidas < 30 min', Icono: IconoRapidas },
]

function normalizarTexto(valor) {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
}

function obtenerTiempoTotal(receta) {
  const prep = Number(receta?.tiempoPreparacion ?? receta?.tiempo ?? 0) || 0
  const coccion = Number(receta?.tiempoCoccion ?? 0) || 0
  return prep + coccion
}

function coincideTiempo(receta, filtroTiempo) {
  if (filtroTiempo === 'todos') return true
  const total = obtenerTiempoTotal(receta)
  if (filtroTiempo === 'rapida') return total > 0 && total <= 30
  if (filtroTiempo === 'media') return total > 30 && total <= 60
  if (filtroTiempo === 'larga') return total > 60
  return true
}

function coincideDificultad(receta, filtroDificultad) {
  if (filtroDificultad === 'todas') return true
  return normalizarTexto(receta?.dificultad) === normalizarTexto(filtroDificultad)
}

function coincideCategoriaRapida(receta, categoriaRapida) {
  if (categoriaRapida === 'todos') return true

  if (categoriaRapida === 'rapidas') {
    const total = obtenerTiempoTotal(receta)
    return total > 0 && total <= 30
  }

  const texto = normalizarTexto(
    `${obtenerCategoriaReceta(receta, '')} ${receta?.nombreReceta ?? receta?.titulo ?? ''} ${receta?.descripcion ?? ''}`,
  )

  if (categoriaRapida === 'desayunos') {
    return /desayun|meriend|arepa/.test(texto)
  }

  if (categoriaRapida === 'sopas') {
    return /sopa|caldo|ajiaco|sancocho|crema/.test(texto)
  }

  if (categoriaRapida === 'tradicionales') {
    return /tradicional|costen|casero|tipic|antojos|entradas/.test(texto)
  }

  return true
}

function RecetarioPage() {
  const { recetas, isLoading, error, cargarRecetas } = useRecetaEditor()
  const {
    totalFavoritas,
    totalGuardadas,
    esFavorita,
    estaGuardada,
    alternarFavorita,
    alternarGuardada,
  } = useFavoritosRecetas()
  const { obtenerResumen } = useResenasRecetas()

  const [filtroTiempo, setFiltroTiempo] = useState('todos')
  const [filtroDificultad, setFiltroDificultad] = useState('todas')
  const [categoriaRapida, setCategoriaRapida] = useState('todos')
  const [imagenesFallidas, setImagenesFallidas] = useState({})

  useEffect(() => {
    cargarRecetas()
  }, [cargarRecetas])

  const recetasFiltradas = useMemo(() => {
    return recetas.filter(
      (receta) =>
        coincideTiempo(receta, filtroTiempo) &&
        coincideDificultad(receta, filtroDificultad) &&
        coincideCategoriaRapida(receta, categoriaRapida),
    )
  }, [recetas, filtroTiempo, filtroDificultad, categoriaRapida])

  const hayFiltrosActivos =
    filtroTiempo !== 'todos' ||
    filtroDificultad !== 'todas' ||
    categoriaRapida !== 'todos'

  function limpiarFiltros() {
    setFiltroTiempo('todos')
    setFiltroDificultad('todas')
    setCategoriaRapida('todos')
  }

  function marcarImagenFallida(clave, url) {
    setImagenesFallidas((actual) => ({ ...actual, [clave]: url }))
  }

  const hayInteraccionesComunidad = totalFavoritas > 0 || totalGuardadas > 0

  return (
    <section className={styles.module}>
      <header className={styles.header}>
        <div>
          <h1>Recetario y Contenido</h1>
          <p>Descubre recetas oficiales, técnicas culinarias y contenido temático por ocasión.</p>
        </div>

        <div className={styles.headerActions}>
          {hayInteraccionesComunidad && (
            <Link
              className={styles.enlaceComunidadGuardadas}
              to="/comunidad"
              title="Ver tus recetas favoritas y guardadas en Comunidad"
            >
              {totalFavoritas > 0 && (
                <span className={styles.contadorComunidadItem}>
                  <IconoCorazon className={styles.iconoCorazonResumen} relleno />
                  <span>{totalFavoritas}</span>
                </span>
              )}
              {totalGuardadas > 0 && (
                <span className={styles.contadorComunidadItem}>
                  <IconoMarcador className={styles.iconoMarcadorResumen} relleno />
                  <span>{totalGuardadas}</span>
                </span>
              )}
              <span>· Comunidad</span>
            </Link>
          )}
          <RecetaBtnNuevo />
        </div>
      </header>

      {error && <Alerta tipo="error">{error}</Alerta>}
      {isLoading && <p role="status">Cargando recetas...</p>}

      {!isLoading && !error && recetas.length > 0 && (
        <div className={styles.filtrosSeccion}>
          <div className={filtroStyles.filtrosPanel} aria-label="Filtros de recetas">
            <div className={filtroStyles.filtrosControles}>
              <label className={filtroStyles.filtroGrupo}>
                <span className={filtroStyles.filtroEtiqueta}>Tiempo</span>
                <select
                  className={filtroStyles.filtroSelect}
                  value={filtroTiempo}
                  onChange={(e) => setFiltroTiempo(e.target.value)}
                >
                  <option value="todos">Todos</option>
                  <option value="rapida">Hasta 30 min</option>
                  <option value="media">31 a 60 min</option>
                  <option value="larga">Más de 60 min</option>
                </select>
              </label>

              <label className={filtroStyles.filtroGrupo}>
                <span className={filtroStyles.filtroEtiqueta}>Dificultad</span>
                <select
                  className={filtroStyles.filtroSelect}
                  value={filtroDificultad}
                  onChange={(e) => setFiltroDificultad(e.target.value)}
                >
                  <option value="todas">Todas</option>
                  <option value="facil">Fácil</option>
                  <option value="media">Media</option>
                  <option value="dificil">Difícil</option>
                </select>
              </label>
            </div>

            <div className={filtroStyles.filtrosResumen}>
              <span className={filtroStyles.contadorResultados}>
                Mostrando {recetasFiltradas.length} de {recetas.length} recetas
              </span>

              {hayFiltrosActivos && (
                <button
                  type="button"
                  className={filtroStyles.botonLimpiar}
                  onClick={limpiarFiltros}
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          </div>

          <div
            className={styles.categoriasRapidas}
            role="group"
            aria-label="Categorías rápidas"
          >
            {CATEGORIAS_RAPIDAS.map(({ id, etiqueta, Icono }) => {
              const activa = categoriaRapida === id
              return (
                <button
                  key={id}
                  type="button"
                  className={`${styles.categoriaRapidaBtn} ${activa ? styles.categoriaRapidaActiva : ''}`}
                  aria-pressed={activa}
                  onClick={() => setCategoriaRapida(id)}
                >
                  <Icono className={styles.categoriaRapidaIcono} />
                  <span>{etiqueta}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {!isLoading && !error && recetas.length === 0 && (
        <article className={styles.placeholderCard}>
          <p>No hay recetas disponibles todavía. Crea una receta nueva para comenzar.</p>
          <Link className={styles.editLink} to="/recetas/1">
            Ver detalle de receta de ejemplo
          </Link>
        </article>
      )}

      {!isLoading && !error && recetas.length > 0 && recetasFiltradas.length === 0 && (
        <article className={styles.placeholderCard}>
          <p>No hay recetas que coincidan con los filtros seleccionados.</p>
          <button
            type="button"
            className={filtroStyles.botonLimpiar}
            onClick={limpiarFiltros}
          >
            Restablecer filtros
          </button>
        </article>
      )}

      {recetasFiltradas.length > 0 && (
        <ul className={styles.recipeList}>
          {recetasFiltradas.map((receta) => {
            const titulo = receta.nombreReceta ?? receta.titulo ?? 'Receta sin título'
            const categoria = obtenerCategoriaReceta(receta)
            const imagen =
              receta.imagenUrl ?? receta.imagenPrincipal ?? receta.imagen ?? receta.urlImagen
            const mostrarImagen =
              Boolean(imagen) && imagenesFallidas[receta.id] !== imagen
            const tiempoTotal = obtenerTiempoTotal(receta)
            const favorita = esFavorita(receta.id)
            const guardada = estaGuardada(receta.id)
            const { promedio, total: totalResenas } = obtenerResumen(receta)

            return (
              <li className={styles.recipeCard} key={receta.id}>
                <div className={styles.recipeFloatingActions}>
                  <BotonFavoritoReceta
                    receta={receta}
                    activo={favorita}
                    tipo="favorito"
                    onAlternar={alternarFavorita}
                    variante="flotante"
                  />
                  <BotonFavoritoReceta
                    receta={receta}
                    activo={guardada}
                    tipo="guardar"
                    onAlternar={alternarGuardada}
                    variante="flotante"
                  />
                </div>

                <Link
                  className={styles.recipeCardLink}
                  to={`/recetas/${encodeURIComponent(receta.id)}`}
                  aria-label={`Ver receta ${titulo}`}
                >
                  <div className={styles.recipeMedia}>
                    {mostrarImagen ? (
                      <img
                        className={styles.recipeImagen}
                        src={imagen}
                        alt={`Fotografía de ${titulo}`}
                        loading="lazy"
                        onError={() => marcarImagenFallida(receta.id, imagen)}
                      />
                    ) : (
                      <div className={styles.recipeSinImagen} aria-hidden="true">
                        Imagen no disponible
                      </div>
                    )}
                    <EtiquetaDificultad
                      dificultad={receta.dificultad}
                      tamano="sm"
                      className={styles.recipeBadge}
                    />
                  </div>

                  <div className={styles.recipeContent}>
                    <h2 className={styles.recipeTitle}>{titulo}</h2>

                    {categoria && (
                      <span className={styles.recipeCategoryPill}>{categoria}</span>
                    )}

                    <EstrellasReceta
                      promedio={promedio}
                      total={totalResenas}
                      tamano="sm"
                    />

                    {receta.descripcion && (
                      <p className={styles.recipeDescription}>{receta.descripcion}</p>
                    )}

                    <div className={styles.recipeMeta}>
                      <span className={styles.metaDato}>
                        <IconoReloj className={styles.metaIcono} />
                        <span>{tiempoTotal} min</span>
                      </span>
                      {receta.porciones != null && (
                        <span className={styles.metaDato}>
                          <IconoPorciones className={styles.metaIcono} />
                          <span>{receta.porciones} porciones</span>
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default RecetarioPage
