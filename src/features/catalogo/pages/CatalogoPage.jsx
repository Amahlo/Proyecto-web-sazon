
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import { IconoCarpeta, IconoCerrar } from '@/features/comunidad/components/Iconos'
import PresentacionesTabla from '@/features/catalogo/components/PresentacionesTabla'
import PresentacionForm from '@/features/catalogo/components/PresentacionForm'
import PresentacionEditarForm from '@/features/catalogo/components/PresentacionEditarForm'
import { usePresentaciones } from '@/features/catalogo/hooks/usePresentaciones'
import ProductCard from '@/features/catalogo/components/ProductCard'
import ProductForm from '@/features/catalogo/components/ProductForm'
import VentanaFormulario from '@/features/comunidad/components/VentanaFormulario'
import { mostrarAviso } from '@/features/comunidad/utils/avisos'
import { useCatalogo } from '@/features/catalogo/hooks/useCatalogo'
import { productoTienePresentacion } from '@/features/catalogo/utils/coincidePresentacion'
import CategoriaList from '@/features/catalogo/components/CategoriaList'
import { categoriaDelMaestro } from '@/features/catalogo/utils/categoriasCatalogo'
import { useCategorias } from '@/features/catalogo/hooks/useCategorias'
import MarcaFiltro from '@/features/catalogo/components/MarcaFiltro'
import { useMarcas } from '@/features/catalogo/hooks/useMarcas'
import styles from './CatalogoPage.module.css'
import { useSearch } from '@/core/context/useSearch'

const PRODUCTOS_POR_PAGINA = 6

const normalizarTexto = (texto = '') =>
  String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

const obtenerTextoPresentacion = (item) => {
  if (!item) return ''
  if (typeof item === 'string') return item
  return (
    item.nombrePresentacion ??
    item.nombre ??
    item.presentacion ??
    item.descripcion ??
    item.peso ??
    ''
  )
}

function CatalogoPage() {
  const {
    productos = [],
    isLoading,
    error,
    agregarProducto,
    editarProducto,
    borrarProducto,
  } = useCatalogo()

  const [productoEditando, setProductoEditando] = useState(null)

  const [formProductoAbierto, setFormProductoAbierto] = useState(false)

  const handleSeleccionarParaEditar = (producto) => {
    setProductoEditando(producto)
  }

  const cerrarFormProducto = () => {
    setFormProductoAbierto(false)
    setProductoEditando(null)
  }

  const handleAgregarProducto = async (datosProducto) => {
    const creado = await agregarProducto(datosProducto)
    mostrarAviso(`«${creado?.nombre ?? datosProducto.nombre}» se agregó al catálogo.`)
    return creado
  }

  const handleEliminarProducto = async (id) => {
    const eliminado = productos.find((item) => String(item.id) === String(id))
    await borrarProducto(id)
    mostrarAviso(eliminado?.nombre ? `«${eliminado.nombre}» se eliminó del catálogo.` : 'El producto se eliminó del catálogo.')
    if (productoEditando && String(productoEditando.id) === String(id)) {
      setProductoEditando(null)
    }
  }

  const { terminoBusqueda = '', limpiarBusqueda } = useSearch()
  const termino = normalizarTexto(terminoBusqueda)

  const {
    categorias,
    isLoading: isLoadingCategorias,
    isCreating: isCreatingCategoria,
    error: errorCategorias,
    isEmpty: isEmptyCategorias,
    categoriaSeleccionadaId,
    categoriaDetalle,
    isLoadingDetalle: isLoadingDetalleCategoria,
    errorDetalle: errorDetalleCategoria,
    crearCategoria,
    consultarCategoriaPorId,
    limpiarDetalle: limpiarDetalleCategoria,
  } = useCategorias()

  const [parametros] = useSearchParams()
  const slugCategoria = parametros.get('categoria')
  const slugAplicado = useRef(null)

  useEffect(() => {
    if (!slugCategoria || slugAplicado.current === slugCategoria) return
    const categoria = categoriaDelMaestro(slugCategoria, categorias)
    if (!categoria) return
    slugAplicado.current = slugCategoria
    if (Number(categoriaSeleccionadaId) !== Number(categoria.idCategoria)) {
      consultarCategoriaPorId(categoria.idCategoria)
    }
  }, [slugCategoria, categorias, categoriaSeleccionadaId, consultarCategoriaPorId])

  const siguienteIdCategoria =
    (categorias || []).reduce((max, c) => Math.max(max, Number(c.idCategoria) || 0), 0) + 1

  const categoriaActual =
    categoriaDetalle ||
    (categorias || []).find(
      (c) => Number(c.idCategoria) === Number(categoriaSeleccionadaId),
    )

  const {
    marcas,
    cargandoMarcas,
    errorMarcas,
    crearMarca,
    creandoMarca,
    siguienteIdMarca,
  } = useMarcas()

  const [marcaSeleccionada, setMarcaSeleccionada] = useState(null)

  const marcaActual = (marcas || []).find(
    (m) => Number(m.idMarca) === Number(marcaSeleccionada),
  )

  const productosPorMarca =
    marcaSeleccionada === null
      ? productos || []
      : (productos || []).filter((p) => {
          if (p.idMarca !== undefined && p.idMarca !== null) {
            return Number(p.idMarca) === Number(marcaSeleccionada)
          }
          return (
            normalizarTexto(p.marca) ===
            normalizarTexto(marcaActual?.nombreMarca)
          )
        })

  const {
    presentaciones,
    isLoading: isLoadingPresentaciones,
    error: errorPresentaciones,
    isEmpty: isEmptyPresentaciones,
    registrarPresentacion,
    cargarPresentacionParaEdicion,
    editarPresentacion,
  } = usePresentaciones()

  const [presentacionEditando, setPresentacionEditando] = useState(null)
  const [mostrarFormPresentacion, setMostrarFormPresentacion] = useState(false)

  const [presentacionSeleccionada, setPresentacionSeleccionada] = useState('')

  const obtenerOpcionesPresentaciones = () => {
    const mapa = new Map()
    const presentacionesBase = Array.isArray(presentaciones) ? presentaciones : []
    const productosBase = Array.isArray(productos) ? productos : []

    presentacionesBase.forEach((item) => {
      const texto = String(obtenerTextoPresentacion(item) || '').trim()
      if (texto) mapa.set(normalizarTexto(texto), texto)
    })

    productosBase.forEach((producto) => {
      const textoSimple = String(
        obtenerTextoPresentacion(producto.presentacion) || '',
      ).trim()
      if (textoSimple) mapa.set(normalizarTexto(textoSimple), textoSimple)

      if (Array.isArray(producto.presentaciones)) {
        producto.presentaciones.forEach((p) => {
          const textoItem = String(obtenerTextoPresentacion(p) || '').trim()
          if (textoItem) mapa.set(normalizarTexto(textoItem), textoItem)
        })
      }
    })

    return Array.from(mapa.values())
  }

  const opcionesPresentaciones = obtenerOpcionesPresentaciones()

  const productosPorCategoria =
    categoriaSeleccionadaId === null
      ? productosPorMarca
      : productosPorMarca.filter((p) => {
          const coincidePorId =
            p.idCategoria !== undefined &&
            p.idCategoria !== null &&
            Number(p.idCategoria) === Number(categoriaSeleccionadaId)

          const nombreCategoriaProducto = normalizarTexto(
            p.categoria ?? p.nombreCategoria ?? '',
          )
          const nombreCategoriaSeleccionada = normalizarTexto(
            categoriaActual?.nombreCategoria ?? '',
          )
          const coincidePorNombre =
            Boolean(nombreCategoriaProducto) &&
            Boolean(nombreCategoriaSeleccionada) &&
            nombreCategoriaProducto === nombreCategoriaSeleccionada

          return coincidePorId || coincidePorNombre
        })

  const productosPorPresentacion = !presentacionSeleccionada
    ? productosPorCategoria
    : productosPorCategoria.filter((producto) => {
        const presNorm = normalizarTexto(presentacionSeleccionada)
        const presSimple = normalizarTexto(
          obtenerTextoPresentacion(producto.presentacion),
        ).includes(presNorm)

        const presEnArray = Array.isArray(producto.presentaciones)
          ? producto.presentaciones.some((item) =>
              normalizarTexto(obtenerTextoPresentacion(item)).includes(presNorm),
            )
          : false

        const presEnNombre = normalizarTexto(producto.nombre).includes(presNorm)

        const presEnTabla = productoTienePresentacion(
          producto,
          presentaciones,
          presentacionSeleccionada,
          obtenerTextoPresentacion,
        )

        return presSimple || presEnArray || presEnNombre || presEnTabla
      })

  const productosFiltrados = productosPorPresentacion.filter((producto) => {
    if (!termino) return true

    const coincideNombre = normalizarTexto(producto.nombre).includes(termino)
    const coincideMarca = normalizarTexto(producto.marca).includes(termino)
    const coincideCategoria = normalizarTexto(producto.categoria).includes(termino)
    const coincideDescripcion = normalizarTexto(producto.descripcion).includes(termino)

    const estadoTexto = producto.disponible
      ? 'disponible disponibles'
      : 'no disponible agotado agotados'

    const coincideDisponibilidad =
      producto.disponibilidad?.toLowerCase().includes(termino) ||
      estadoTexto.includes(termino)

    return (
      coincideNombre ||
      coincideMarca ||
      coincideCategoria ||
      coincideDescripcion ||
      coincideDisponibilidad
    )
  })

  const claveFiltros = `${termino}|${marcaSeleccionada ?? ''}|${categoriaSeleccionadaId ?? ''}|${presentacionSeleccionada}`

  const [estadoPaginacion, setEstadoPaginacion] = useState({
    clave: claveFiltros,
    pagina: 1,
  })

  const paginaActual =
    estadoPaginacion.clave === claveFiltros ? estadoPaginacion.pagina : 1

  const setPaginaActual = (valorOActualizador) => {
    setEstadoPaginacion((prev) => {
      const paginaBase = prev.clave === claveFiltros ? prev.pagina : 1
      const siguientePagina =
        typeof valorOActualizador === 'function'
          ? valorOActualizador(paginaBase)
          : valorOActualizador

      return { clave: claveFiltros, pagina: siguientePagina }
    })
  }

  const respuestaPaginada = useMemo(() => {
    const totalElements = productosFiltrados.length
    const totalPages = Math.max(1, Math.ceil(totalElements / PRODUCTOS_POR_PAGINA))
    const pageSafe = Math.min(paginaActual, totalPages)
    const inicio = (pageSafe - 1) * PRODUCTOS_POR_PAGINA
    const content = productosFiltrados.slice(inicio, inicio + PRODUCTOS_POR_PAGINA)

    return {
      content,
      page: pageSafe,
      size: PRODUCTOS_POR_PAGINA,
      totalElements,
      totalPages,
    }
  }, [productosFiltrados, paginaActual])

  const hayFiltrosActivos =
    Boolean(termino) ||
    marcaSeleccionada !== null ||
    categoriaSeleccionadaId !== null ||
    Boolean(presentacionSeleccionada)

  const limpiarTodosLosFiltros = () => {
    setMarcaSeleccionada(null)
    if (categoriaSeleccionadaId !== null) {
      limpiarDetalleCategoria?.()
    }
    setPresentacionSeleccionada('')
    limpiarBusqueda?.()
  }

  const sinResultadosDeBusqueda = Boolean(termino) && productosFiltrados.length === 0
  const sinResultadosPorMarca =
    !termino &&
    (marcaSeleccionada !== null ||
      categoriaSeleccionadaId !== null ||
      Boolean(presentacionSeleccionada)) &&
    productosFiltrados.length === 0
  const catalogoVacio = !hayFiltrosActivos && (!productos || productos.length === 0)

  const accionesEncabezado = (
    <div className={styles.accionesHero}>
      <button
        type="button"
        className={styles.botonHero}
        onClick={() => setFormProductoAbierto(true)}
        aria-haspopup="dialog"
      >
        + Agregar producto
      </button>
      <button
        type="button"
        className={styles.botonHero}
        onClick={() => setMostrarFormPresentacion(true)}
        aria-haspopup="dialog"
      >
        + Agregar presentación
      </button>
    </div>
  )

  return (
    <section className={styles.module} aria-labelledby="catalogo-titulo">
      <EncabezadoComunidad
        etiqueta="Sa·zón · Catálogo"
        icono={<IconoCarpeta tamano={14} />}
        titulo={<span id="catalogo-titulo">Catálogo Nutresa</span>}
        descripcion="Explora el portafolio oficial por marca, categoría y disponibilidad."
        aside={
          <PanelDato
            valor={productos.length}
            titulo={productos.length === 1 ? 'producto' : 'productos'}
            detalle="del portafolio Grupo Nutresa"
          />
        }
        accion={accionesEncabezado}
      />

      <ProductForm
        marcas={marcas}
        categorias={categorias}
        onCrearProducto={handleAgregarProducto}
        productoAEditar={productoEditando}
        onActualizarProducto={editarProducto}
        onCancelarEdicion={cerrarFormProducto}
        abierto={formProductoAbierto || Boolean(productoEditando)}
      />

      {mostrarFormPresentacion ? (
        <VentanaFormulario etiqueta="Registrar nueva presentación" onCerrar={() => setMostrarFormPresentacion(false)}>
          <PresentacionForm onCrearPresentacion={registrarPresentacion} />
        </VentanaFormulario>
      ) : null}

      {isLoading ? (
        <article className={styles.statusCard} role="status">
          Cargando productos del catálogo...
        </article>
      ) : null}

      {error ? (
        <article className={`${styles.statusCard} ${styles.statusError}`} role="alert">
          {error}
        </article>
      ) : null}

      {!isLoading && !error && catalogoVacio ? (
        <article className={styles.statusCard}>
          No hay productos disponibles en este momento
        </article>
      ) : null}

      {!isLoading && !error && !catalogoVacio ? (
        <div className={styles.vitrinaEncabezado}>
          <div>
            <p className={styles.vitrinaSobretitulo}>Vitrina</p>
            <h2 id="catalogo-vitrina-titulo" className={styles.vitrinaTitulo}>
              Productos Nutresa
            </h2>
          </div>

          <div className={styles.vitrinaControles}>
            <div
              className={`${styles.pildoraFiltro} ${presentacionSeleccionada ? styles.pildoraFiltroActiva : ''}`}
            >
              <label htmlFor="filtro-presentacion-select" className={styles.pildoraEtiqueta}>
                Presentación:
              </label>
              <select
                id="filtro-presentacion-select"
                className={styles.pildoraSelect}
                value={presentacionSeleccionada}
                onChange={(e) => setPresentacionSeleccionada(e.target.value)}
              >
                <option value="">Todas</option>
                {opcionesPresentaciones.map((pres) => (
                  <option key={pres} value={pres}>
                    {pres}
                  </option>
                ))}
              </select>
              {presentacionSeleccionada ? (
                <button
                  type="button"
                  className={styles.pildoraQuitar}
                  onClick={() => setPresentacionSeleccionada('')}
                  aria-label="Quitar filtro de presentación"
                >
                  <IconoCerrar tamano={12} />
                </button>
              ) : null}
            </div>

            {hayFiltrosActivos ? (
              <button type="button" className={styles.btnLimpiarFiltros} onClick={limpiarTodosLosFiltros}>
                Limpiar filtros
              </button>
            ) : null}

            <span className={styles.vitrinaConteo}>
              {respuestaPaginada.totalElements}{' '}
              {respuestaPaginada.totalElements === 1 ? 'producto' : 'productos'}
            </span>
          </div>
        </div>
      ) : null}

      {!isLoading && !error && sinResultadosPorMarca ? (
        <article className={styles.statusCard} role="alert">
          No hay productos para los filtros seleccionados.
        </article>
      ) : null}

      {!isLoading && !error && sinResultadosDeBusqueda ? (
        <article className={styles.statusCard} role="alert">
          No se encontraron productos disponibles para "{terminoBusqueda}".
        </article>
      ) : null}

      {!isLoading && !error && respuestaPaginada.content.length > 0 ? (
        <>
          <div className={styles.vitrinaGrid}>
            {respuestaPaginada.content.map((producto) => (
              <ProductCard
                key={producto.id}
                id={producto.id}
                nombre={producto.nombre}
                marca={producto.marca}
                categoria={producto.categoria}
                imagen={producto.imagen}
                onEditar={() => handleSeleccionarParaEditar(producto)}
                onEliminar={handleEliminarProducto}
              />
            ))}
          </div>

          {respuestaPaginada.totalPages > 1 ? (
            <nav className={styles.paginacionNav} aria-label="Paginación del catálogo">
              <button
                type="button"
                className={styles.paginacionBtn}
                disabled={respuestaPaginada.page <= 1}
                onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
              >
                Anterior
              </button>

              <div className={styles.paginacionNumeros}>
                {Array.from(
                  { length: respuestaPaginada.totalPages },
                  (_, index) => index + 1,
                ).map((numeroPagina) => (
                  <button
                    key={numeroPagina}
                    type="button"
                    aria-current={
                      numeroPagina === respuestaPaginada.page ? 'page' : undefined
                    }
                    className={`${styles.paginacionBtn} ${
                      numeroPagina === respuestaPaginada.page
                        ? styles.paginacionBtnActivo
                        : ''
                    }`}
                    onClick={() => setPaginaActual(numeroPagina)}
                  >
                    {numeroPagina}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className={styles.paginacionBtn}
                disabled={respuestaPaginada.page >= respuestaPaginada.totalPages}
                onClick={() =>
                  setPaginaActual((p) =>
                    Math.min(respuestaPaginada.totalPages, p + 1),
                  )
                }
              >
                Siguiente
              </button>
            </nav>
          ) : null}
        </>
      ) : null}

      <div className={styles.filtrosSuperioresGrid}>
        <MarcaFiltro
          marcas={marcas}
          marcaSeleccionada={marcaSeleccionada}
          onSeleccionarMarca={setMarcaSeleccionada}
          cargando={cargandoMarcas}
          error={errorMarcas}
          onCrearMarca={crearMarca}
          siguienteId={siguienteIdMarca}
          creando={creandoMarca}
        />

        <CategoriaList
          categorias={categorias}
          isLoading={isLoadingCategorias}
          error={errorCategorias}
          isEmpty={isEmptyCategorias}
          onCrearCategoria={crearCategoria}
          siguienteId={siguienteIdCategoria}
          isCreating={isCreatingCategoria}
          categoriaSeleccionadaId={categoriaSeleccionadaId}
          categoriaDetalle={categoriaDetalle}
          isLoadingDetalle={isLoadingDetalleCategoria}
          errorDetalle={errorDetalleCategoria}
          onSeleccionarCategoria={consultarCategoriaPorId}
          onCerrarDetalle={limpiarDetalleCategoria}
        />
      </div>

      <PresentacionesTabla
        presentaciones={presentaciones}
        isLoading={isLoadingPresentaciones}
        error={errorPresentaciones}
        isEmpty={isEmptyPresentaciones}
        onEditarPresentacion={setPresentacionEditando}
        presentacionEditandoId={presentacionEditando?.id ?? null}
      />

      <PresentacionEditarForm
        presentacionSeleccionada={presentacionEditando}
        onCargarPresentacion={cargarPresentacionParaEdicion}
        onGuardarPresentacion={editarPresentacion}
        onCancelar={() => setPresentacionEditando(null)}
      />
    </section>
  )
}

export default CatalogoPage
