import { recetaServicio } from '@/features/recetario/services/recetaService'

export const modoCocinaService = {
  async buscarPorId(id) {
    const [receta, pasos] = await Promise.all([
      recetaServicio.buscarPorId(id),
      recetaServicio.obtenerPasosPorReceta(id),
    ])

    if (!receta) return null

    return {
      ...receta,
      pasos,
    }
  },
}

