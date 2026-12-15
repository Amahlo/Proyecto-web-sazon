import { useEffect, useMemo, useState } from 'react'
import { RECETAS_COMUNIDAD } from '@/features/comunidad/services/comunidad'
import { recetaDesdeRecetario } from '@/features/comunidad/utils/recetaDesdeRecetario'
import { favoritosRecetaService } from '@/features/recetario/services/favoritosRecetaService'

const IDS_COMUNIDAD = new Set(RECETAS_COMUNIDAD.map((receta) => String(receta.id)))

export function useFavoritasRecetario() {
  const [entradas, setEntradas] = useState(() => favoritosRecetaService.favoritas.leerLocales())

  useEffect(() => favoritosRecetaService.favoritas.suscribirCambios(setEntradas), [])

  return useMemo(
    () =>
      entradas
        .filter((entrada) => entrada?.recetaId && !IDS_COMUNIDAD.has(String(entrada.recetaId)))
        .filter((entrada) => entrada.nombreReceta && entrada.nombreReceta !== 'Receta sin título')
        .map(recetaDesdeRecetario),
    [entradas],
  )
}
