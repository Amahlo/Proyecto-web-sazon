import { useEffect, useState } from 'react'
import { modoCocinaService } from '@/features/recetario/services/modoCocinaService'
import { normalizarPasosCocina } from '@/features/recetario/utils/normalizarPasoCocina'

function useModoCocina(id) {
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    let isActive = true

    if (id) {
      modoCocinaService
        .buscarPorId(id)
        .then((data) => {
          if (!isActive) return

          const pasos = normalizarPasosCocina(data)

          setResultado({
            id,
            receta: data,
            pasos,
            error: null,
            empty: pasos.length === 0,
          })
        })
        .catch((requestError) => {
          if (!isActive) return
          setResultado({
            id,
            receta: null,
            pasos: [],
            error:
              requestError instanceof Error
                ? requestError.message
                : 'No fue posible cargar los pasos de la receta.',
            empty: false,
          })
        })
    }

    return () => {
      isActive = false
    }
  }, [id])

  const resultadoActual = resultado?.id === id ? resultado : null
  return {
    receta: resultadoActual?.receta || null,
    pasos: resultadoActual?.pasos || [],
    isLoading: Boolean(id) && !resultadoActual,
    error: resultadoActual?.error || null,
    empty: id ? Boolean(resultadoActual?.empty) : true,
  }
}

export default useModoCocina