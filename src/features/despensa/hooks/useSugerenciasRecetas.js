import { useEffect, useState } from 'react'
import { despensaService } from '@/features/despensa/services/despensaService'
import { obtenerIngredientesFaltantes } from '@/features/despensa/utils/faltantesUtils'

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
          setError('No se pudieron recalcular las recetas sugeridas.')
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

  const empty = !isLoading && !error && sugerencias.length === 0

  return {
    sugerencias,
    isLoading,
    error,
    empty,
  }
}