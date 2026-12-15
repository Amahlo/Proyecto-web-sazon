import { useCallback, useEffect, useState } from 'react'
import { productoServicio } from '../services/productoServicio'

const leerPresentaciones = async () => {
  try {
    const data = await productoServicio.listarPresentaciones()
    return { lista: Array.isArray(data) ? data : [], mensaje: null }
  } catch (err) {
    return {
      lista: [],
      mensaje: err?.message || 'No fue posible cargar las presentaciones comerciales.',
    }
  }
}

export function usePresentaciones() {
  const [presentaciones, setPresentaciones] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const aplicarResultado = useCallback(({ lista, mensaje }) => {
    if (mensaje) setError(mensaje)
    else setPresentaciones(lista)
    setIsLoading(false)
  }, [])

  const cargarPresentaciones = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    aplicarResultado(await leerPresentaciones())
  }, [aplicarResultado])

  useEffect(() => {
    let activo = true
    leerPresentaciones().then((resultado) => {
      if (activo) aplicarResultado(resultado)
    })
    return () => {
      activo = false
    }
  }, [aplicarResultado])

  const registrarPresentacion = useCallback(async (datosPresentacion) => {
    const creada = await productoServicio.crearPresentacion(datosPresentacion)
    setPresentaciones((prev) => [creada, ...prev])
    return creada
  }, [])

  const cargarPresentacionParaEdicion = useCallback(
    async (idPresentacion) => {
      return productoServicio.buscarPresentacionPorId(idPresentacion, presentaciones)
    },
    [presentaciones]
  )

  const editarPresentacion = useCallback(
    async (idPresentacion, datosActualizados, registroPrevio = {}) => {
      const actualizada = await productoServicio.actualizarPresentacion(
        idPresentacion,
        datosActualizados,
        registroPrevio
      )

      const idObjetivo = String(
        actualizada?.id ?? idPresentacion ?? ''
      ).trim()

      setPresentaciones((prev) =>
        prev.map((item) => {
          const coincideId = String(item.id ?? '').trim() === idObjetivo
          const coincideCodigo =
            registroPrevio?.idPresentacion &&
            String(item.idPresentacion ?? '').trim() ===
              String(registroPrevio.idPresentacion).trim()

          if (coincideId || coincideCodigo) {
            return {
              ...item,
              ...actualizada,
              id: item.id ?? actualizada.id,
            }
          }
          return item
        })
      )

      return actualizada
    },
    []
  )

  return {
    presentaciones,
    isLoading,
    error,
    isEmpty: !isLoading && !error && presentaciones.length === 0,
    registrarPresentacion,
    cargarPresentacionParaEdicion,
    editarPresentacion,
    recargarPresentaciones: cargarPresentaciones,
  }
}