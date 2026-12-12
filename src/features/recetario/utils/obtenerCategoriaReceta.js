import { recetas as recetasBase } from '@/features/recetario/services/recetas'

function normalizarTextoCampo(valor) {
  if (valor == null || valor === '') return ''
  if (typeof valor === 'string' || typeof valor === 'number') {
    return String(valor).trim()
  }
  if (Array.isArray(valor)) {
    return valor.map(normalizarTextoCampo).filter(Boolean).join(', ')
  }
  if (typeof valor === 'object') {
    return normalizarTextoCampo(
      valor.nombre ?? valor.label ?? valor.titulo ?? valor.name ?? valor.valor,
    )
  }
  return String(valor).trim()
}

export function obtenerCategoriaReceta(receta, alternativo = 'Cocina tradicional') {
  const directa = normalizarTextoCampo(
    receta?.clasificacionTematica ??
      receta?.clasificacion ??
      receta?.categoria ??
      receta?.theme,
  )
  if (directa) return directa

  const recetaSemilla = recetasBase.find(
    (item) => String(item.id) === String(receta?.id),
  )
  return normalizarTextoCampo(recetaSemilla?.categoria) || alternativo
}
