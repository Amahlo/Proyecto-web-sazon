import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/core/context/useAuth'
import {
  calcularResumenCalificacion,
  resenasRecetaService,
} from '@/features/recetario/services/resenasRecetaService'

export function useResenasRecetas() {
  const { isAuthenticated, user } = useAuth()
  const [resenas, setResenas] = useState(() =>
    resenasRecetaService.leerLocales(),
  )
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true

    async function cargar() {
      setIsLoading(true)
      setError(null)
      try {
        const lista = await resenasRecetaService.listar()
        if (activo) setResenas(lista)
      } catch (err) {
        if (activo) {
          setError(err?.message ?? 'No fue posible cargar las reseñas.')
        }
      } finally {
        if (activo) setIsLoading(false)
      }
    }

    cargar()

    const cancelar = resenasRecetaService.suscribirCambios((actualizadas) => {
      if (activo) setResenas(actualizadas)
    })

    return () => {
      activo = false
      cancelar()
    }
  }, [])

  const obtenerResumen = useCallback(
    (receta) => calcularResumenCalificacion(resenas, receta),
    [resenas],
  )

  const registrarCalificacion = useCallback(
    async (recetaId, puntuacion, comentario = '') => {
      const actualizadas = await resenasRecetaService.registrarCalificacion({
        recetaId,
        puntuacion,
        comentario,
        usuario: isAuthenticated ? user : null,
        sincronizarApi: isAuthenticated,
      })
      setResenas(actualizadas)
      return actualizadas
    },
    [isAuthenticated, user],
  )

  return {
    resenas,
    isLoading,
    error,
    empty: resenas.length === 0,
    obtenerResumen,
    registrarCalificacion,
  }
}

export default useResenasRecetas
