import { useCallback, useEffect, useState } from 'react'
import { despensaService } from '@/features/despensa/services/despensaService'

/**
 * Gestiona el historial de combinaciones de ingredientes consultadas en la despensa.
 * @param {Array<object>} ingredientesActivos
 * @param {(nombres: string[]) => Promise<void>|void} [onReintentarCombinacion]
 */
export function useHistorialDespensa(ingredientesActivos = [], onReintentarCombinacion) {
  const [historial, setHistorial] = useState(() => despensaService.obtenerHistorialBusquedas())
  const [busquedaSeleccionada, setBusquedaSeleccionada] = useState(null)

  useEffect(() => {
    if (!Array.isArray(ingredientesActivos) || ingredientesActivos.length === 0) {
      return
    }

    let activo = true
    Promise.resolve().then(() => {
      if (!activo) return
      const actualizado = despensaService.registrarBusquedaHistorial(ingredientesActivos)
      setHistorial(actualizado)
    })

    return () => {
      activo = false
    }
  }, [ingredientesActivos])

  const reintentarBusqueda = useCallback(
    async (entrada) => {
      if (!entrada) return
      setBusquedaSeleccionada(entrada)
      const actualizado = despensaService.registrarBusquedaHistorial(entrada.ingredientes ?? [])
      setHistorial(actualizado)

      if (typeof onReintentarCombinacion === 'function') {
        await onReintentarCombinacion(entrada.ingredientes ?? [])
      }
    },
    [onReintentarCombinacion],
  )

  const limpiarHistorial = useCallback(() => {
    const vacio = despensaService.limpiarHistorialBusquedas()
    setHistorial(vacio)
    setBusquedaSeleccionada(null)
  }, [])

  return {
    historial,
    busquedaSeleccionada,
    reintentarBusqueda,
    limpiarHistorial,
  }
}