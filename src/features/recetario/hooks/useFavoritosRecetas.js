import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/core/context/useAuth'
import { mostrarAviso } from '@/features/comunidad/utils/avisos'
import { favoritosRecetaService } from '@/features/recetario/services/favoritosRecetaService'

const nombreDe = (receta) => {
  const nombre = receta?.nombreReceta ?? receta?.titulo ?? receta?.nombre
  return nombre ? `«${nombre}»` : 'La receta'
}

export function useFavoritosRecetas() {
  const { isAuthenticated, user } = useAuth()
  const [favoritas, setFavoritas] = useState(() =>
    favoritosRecetaService.favoritas.leerLocales(),
  )
  const [guardadas, setGuardadas] = useState(() =>
    favoritosRecetaService.guardadas.leerLocales(),
  )
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true

    async function cargar() {
      setIsLoading(true)
      setError(null)
      try {
        const [listaFavoritas, listaGuardadas] = await Promise.all([
          favoritosRecetaService.favoritas.listar({
            sincronizarApi: isAuthenticated,
          }),
          favoritosRecetaService.guardadas.listar({
            sincronizarApi: isAuthenticated,
          }),
        ])
        if (activo) {
          setFavoritas(listaFavoritas)
          setGuardadas(listaGuardadas)
        }
      } catch (err) {
        if (activo) {
          setError(
            err?.message ??
              'No fue posible sincronizar tus recetas favoritas y guardadas.',
          )
        }
      } finally {
        if (activo) {
          setIsLoading(false)
        }
      }
    }

    cargar()

    const cancelarFavoritas = favoritosRecetaService.favoritas.suscribirCambios(
      (actualizadas) => {
        if (activo) setFavoritas(actualizadas)
      },
    )
    const cancelarGuardadas = favoritosRecetaService.guardadas.suscribirCambios(
      (actualizadas) => {
        if (activo) setGuardadas(actualizadas)
      },
    )

    return () => {
      activo = false
      cancelarFavoritas()
      cancelarGuardadas()
    }
  }, [isAuthenticated])

  const idsFavoritas = useMemo(
    () => new Set(favoritas.map((item) => String(item.recetaId))),
    [favoritas],
  )

  const idsGuardadas = useMemo(
    () => new Set(guardadas.map((item) => String(item.recetaId))),
    [guardadas],
  )

  const esFavorita = useCallback(
    (recetaId) => idsFavoritas.has(String(recetaId ?? '')),
    [idsFavoritas],
  )

  const estaGuardada = useCallback(
    (recetaId) => idsGuardadas.has(String(recetaId ?? '')),
    [idsGuardadas],
  )

  const alternarFavorita = useCallback(
    async (receta) => {
      const resultado = await favoritosRecetaService.favoritas.alternar(receta, {
        usuario: isAuthenticated ? user : null,
        sincronizarApi: isAuthenticated,
      })
      setFavoritas(resultado.lista)
      mostrarAviso(
        resultado.activa
          ? `${nombreDe(receta)} se agregó a tus favoritas.`
          : `${nombreDe(receta)} se quitó de tus favoritas.`,
      )
      return resultado
    },
    [isAuthenticated, user],
  )

  const alternarGuardada = useCallback(
    async (receta) => {
      const resultado = await favoritosRecetaService.guardadas.alternar(receta, {
        usuario: isAuthenticated ? user : null,
        sincronizarApi: isAuthenticated,
      })
      setGuardadas(resultado.lista)
      mostrarAviso(
        resultado.activa
          ? `${nombreDe(receta)} se guardó en tu colección.`
          : `${nombreDe(receta)} se quitó de tu colección.`,
      )
      return resultado
    },
    [isAuthenticated, user],
  )

  return {
    favoritas,
    guardadas,
    idsFavoritas,
    idsGuardadas,
    totalFavoritas: favoritas.length,
    totalGuardadas: guardadas.length,
    empty: favoritas.length === 0 && guardadas.length === 0,
    isLoading,
    error,
    esFavorita,
    estaGuardada,
    alternarFavorita,
    alternarGuardada,
  }
}

export default useFavoritosRecetas
