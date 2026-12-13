import { useCallback, useEffect, useState } from 'react'
import { despensaService } from '@/features/despensa/services/despensaService'
import { detectarDuplicado, generarSiguienteIdIngrediente } from '@/features/despensa/utils/despensaValidaciones'

const MENSAJE_ERROR_CARGA = 'No pudimos cargar tu despensa. Revisa tu conexión e intenta de nuevo.'
const MENSAJE_ERROR_GUARDAR = 'No pudimos guardar el ingrediente. Intenta de nuevo.'
const MENSAJE_ERROR_ELIMINAR = 'No se pudo eliminar el ingrediente.'
const MENSAJE_ERROR_ACTUALIZAR = 'No se pudo actualizar la cantidad.'
const MENSAJE_NOMBRE_VACIO = 'Escribe el nombre del ingrediente.'
const MENSAJE_CANTIDAD_VACIA = 'Escribe una cantidad, por ejemplo 500 g o 2 und.'
const MENSAJE_CODIGO_REPETIDO = 'Ya existe un ingrediente con ese código en tu despensa.'
const DURACION_AVISO_MS = 4000

const nombreDe = (item) => item?.nombreItem ?? item?.nombre ?? item?.name ?? 'El ingrediente'

export function useDespensa() {
  const [ingredientes, setIngredientes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [eliminandoId, setEliminandoId] = useState(null)
  const [editandoId, setEditandoId] = useState(null)
  const [aviso, setAviso] = useState(null)
  const [accionFallida, setAccionFallida] = useState(null)
  const [versionCarga, setVersionCarga] = useState(0)

  useEffect(() => {
    let isActive = true

    const cargarDespensa = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const data = await despensaService.getDespensa()
        if (isActive) {
          setIngredientes(Array.isArray(data) ? data : [])
          setAccionFallida(null)
        }
      } catch {
        if (isActive) {
          setError(MENSAJE_ERROR_CARGA)
          setAccionFallida({ tipo: 'cargar' })
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    cargarDespensa()

    return () => {
      isActive = false
    }
  }, [versionCarga])

  useEffect(() => {
    if (!aviso) return undefined
    const temporizador = setTimeout(() => setAviso(null), DURACION_AVISO_MS)
    return () => clearTimeout(temporizador)
  }, [aviso])

  const agregarIngrediente = useCallback(
    async ({ nombreItem, cantidad }) => {
      const payload = {
        idIngrediente: generarSiguienteIdIngrediente(ingredientes),
        nombreItem: String(nombreItem ?? '').trim(),
        cantidad: String(cantidad ?? '').trim() || '1 unidad',
      }

      if (!payload.nombreItem) {
        setError(MENSAJE_NOMBRE_VACIO)
        return false
      }

      const motivoDuplicado = detectarDuplicado(ingredientes, payload)
      if (motivoDuplicado) {
        setError(
          motivoDuplicado === 'codigo'
            ? MENSAJE_CODIGO_REPETIDO
            : `"${payload.nombreItem}" ya está en tu despensa.`,
        )
        return false
      }

      try {
        const ingredienteCreado = await despensaService.agregarItem(payload)
        setIngredientes((listaActual) => [
          ...listaActual,
          ingredienteCreado ?? { ...payload, id: String(Date.now()) },
        ])
        setError(null)
        setAccionFallida(null)
        setAviso(`«${payload.nombreItem}» se agregó a tu despensa.`)
        return true
      } catch {
        setError(MENSAJE_ERROR_GUARDAR)
        return false
      }
    },
    [ingredientes],
  )

  const eliminarIngrediente = useCallback(
    async (id) => {
      const nombre = nombreDe(ingredientes.find((item) => item.id === id))
      try {
        setError(null)
        setAccionFallida(null)
        setEliminandoId(id)
        await despensaService.eliminarItem(id)
        setIngredientes((prev) => prev.filter((item) => item.id !== id))
        setAviso(`«${nombre}» se eliminó de tu despensa.`)
      } catch {
        setError(`${MENSAJE_ERROR_ELIMINAR} («${nombre}»)`)
        setAccionFallida({ tipo: 'eliminar', id })
      } finally {
        setEliminandoId(null)
      }
    },
    [ingredientes],
  )

  const actualizarCantidad = useCallback(
    async (id, cantidad) => {
      const cantidadLimpia = String(cantidad ?? '').trim()
      if (!cantidadLimpia) {
        setError(MENSAJE_CANTIDAD_VACIA)
        return false
      }

      const nombre = nombreDe(ingredientes.find((item) => item.id === id))
      try {
        setError(null)
        setAccionFallida(null)
        setEditandoId(id)
        const actualizado = await despensaService.actualizarItem(id, { cantidad: cantidadLimpia })
        setIngredientes((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, ...(actualizado ?? {}), cantidad: cantidadLimpia } : item,
          ),
        )
        setAviso(`Cantidad de «${nombre}» actualizada a ${cantidadLimpia}.`)
        return true
      } catch {
        setError(`${MENSAJE_ERROR_ACTUALIZAR} («${nombre}»)`)
        setAccionFallida({ tipo: 'cantidad', id, cantidad: cantidadLimpia })
        return false
      } finally {
        setEditandoId(null)
      }
    },
    [ingredientes],
  )

  const reintentar = useCallback(() => {
    if (!accionFallida) return
    if (accionFallida.tipo === 'cargar') setVersionCarga((version) => version + 1)
    if (accionFallida.tipo === 'eliminar') eliminarIngrediente(accionFallida.id)
    if (accionFallida.tipo === 'cantidad') actualizarCantidad(accionFallida.id, accionFallida.cantidad)
  }, [accionFallida, eliminarIngrediente, actualizarCantidad])

  const limpiarError = useCallback(() => {
    setError(null)
    setAccionFallida(null)
  }, [])

  const cerrarAviso = useCallback(() => setAviso(null), [])

  const empty = !isLoading && !error && ingredientes.length === 0

  return {
    ingredientes,
    isLoading,
    error,
    empty,
    eliminandoId,
    editandoId,
    aviso,
    puedeReintentar: Boolean(accionFallida),
    agregarIngrediente,
    eliminarIngrediente,
    actualizarCantidad,
    reintentar,
    limpiarError,
    cerrarAviso,
  }
}
