import { useCallback, useEffect, useState } from 'react'
import { productoServicio } from '@/features/catalogo/services/productoServicio'

const leerCategorias = async () => {
  try {
    const data = await productoServicio.listarCategorias()
    return { lista: Array.isArray(data) ? data : [], mensaje: null }
  } catch (err) {
    return {
      lista: [],
      mensaje: err?.message || 'No fue posible cargar las categorías del catálogo.',
    }
  }
}

export function useCategorias() {
  const [categorias, setCategorias] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState(null)

  const [categoriaSeleccionadaId, setCategoriaSeleccionadaId] = useState(null)
  const [categoriaDetalle, setCategoriaDetalle] = useState(null)
  const [isLoadingDetalle, setIsLoadingDetalle] = useState(false)
  const [errorDetalle, setErrorDetalle] = useState(null)

  const aplicarResultado = useCallback(({ lista, mensaje }) => {
    setCategorias(lista)
    setError(mensaje)
    setIsLoading(false)
  }, [])

  const cargarCategorias = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    aplicarResultado(await leerCategorias())
  }, [aplicarResultado])

  useEffect(() => {
    let activo = true
    leerCategorias().then((resultado) => {
      if (activo) aplicarResultado(resultado)
    })
    return () => {
      activo = false
    }
  }, [aplicarResultado])

  const crearCategoria = useCallback(async (nuevaCategoria) => {
    setIsCreating(true)

    try {
      const categoriaCreada = await productoServicio.crearCategoria(nuevaCategoria)
      setCategorias((prevCategorias) => [...prevCategorias, categoriaCreada])
      return categoriaCreada
    } finally {
      setIsCreating(false)
    }
  }, [])

  const consultarCategoriaPorId = useCallback(
    async (id) => {
      const idNumerico = Number(id)

      if (categoriaSeleccionadaId !== null && Number(categoriaSeleccionadaId) === idNumerico) {
        setCategoriaSeleccionadaId(null)
        setCategoriaDetalle(null)
        setErrorDetalle(null)
        return null
      }

      setCategoriaSeleccionadaId(idNumerico)
      setIsLoadingDetalle(true)
      setErrorDetalle(null)

      try {
        const detalle = await productoServicio.buscarCategoriaPorId(idNumerico)

        if (!detalle) {
          setCategoriaDetalle(null)
          setErrorDetalle(`No se encontró ninguna categoría asociada al identificador #${idNumerico}.`)
          return null
        }

        setCategoriaDetalle(detalle)
        return detalle
      } catch (err) {
        setCategoriaDetalle(null)
        setErrorDetalle(
          err?.message || 'No fue posible consultar el detalle de la categoría.'
        )
        return null
      } finally {
        setIsLoadingDetalle(false)
      }
    },
    [categoriaSeleccionadaId]
  )

  const limpiarDetalle = useCallback(() => {
    setCategoriaSeleccionadaId(null)
    setCategoriaDetalle(null)
    setErrorDetalle(null)
  }, [])

  const isEmpty = !isLoading && !error && categorias.length === 0

  return {
    categorias,
    isLoading,
    isCreating,
    error,
    isEmpty,
    categoriaSeleccionadaId,
    categoriaDetalle,
    isLoadingDetalle,
    errorDetalle,
    recargarCategorias: cargarCategorias,
    crearCategoria,
    consultarCategoriaPorId,
    limpiarDetalle,
  }
}