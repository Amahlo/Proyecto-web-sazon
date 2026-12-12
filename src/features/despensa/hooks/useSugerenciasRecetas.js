import { useEffect, useMemo, useState } from 'react'
import { despensaService } from '@/features/despensa/services/despensaService'
import { obtenerIngredientesFaltantes } from '@/features/despensa/utils/faltantesUtils'
import { ordenarRecetasPorMatch } from '@/features/despensa/utils/matchCalculator'

const MENSAJE_ERROR_SUGERENCIAS = 'No se pudieron recalcular las recetas sugeridas.'

export function useSugerenciasRecetas(ingredientes = []) {
  const [sugerencias, setSugerencias] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isActivo = true

    const sincronizarSugerencias = async () => {
      if (!Array.isArray(ingredientes) || ingredientes.length === 0) {
        if (isActivo) {
          setSugerencias([])
          setError(null)
          setIsLoading(false)
        }
        return
      }

      try {
        setIsLoading(true)
        setError(null)
        const data = await despensaService.obtenerSugerenciasRecetas(ingredientes)
        if (isActivo) {
          setSugerencias(
            Array.isArray(data)
              ? data.map((receta) => ({
                  ...receta,
                  faltantes: obtenerIngredientesFaltantes(receta),
                }))
              : [],
          )
        }
      } catch {
        if (isActivo) {
          setError(MENSAJE_ERROR_SUGERENCIAS)
        }
      } finally {
        if (isActivo) {
          setIsLoading(false)
        }
      }
    }

    sincronizarSugerencias()

    return () => {
      isActivo = false
    }
  }, [ingredientes])

  const sugerenciasOrdenadas = useMemo(
    () => ordenarRecetasPorMatch(sugerencias),
    [sugerencias],
  )

  const totalSugerencias = sugerenciasOrdenadas.length
  const empty = !isLoading && !error && totalSugerencias === 0

  return {
    sugerencias: sugerenciasOrdenadas,
    totalSugerencias,
    isLoading,
    error,
    empty,
  }
}