export function normalizarPorcentajeMatch(receta) {
  const valorBruto =
    receta?.matchPorcentaje ??
    receta?.porcentajeCoincidencia ??
    receta?.matchPercentage ??
    0

  const numero = Math.round(Number(valorBruto))
  if (!Number.isFinite(numero)) return 0
  return Math.min(100, Math.max(0, numero))
}

export function ordenarRecetasPorMatch(recetas = []) {
  if (!Array.isArray(recetas) || recetas.length === 0) {
    return []
  }

  return [...recetas]
    .map((receta, index) => ({
      ...receta,
      id: receta?.id ?? `receta-${index + 1}`,
      titulo: receta?.titulo ?? receta?.nombre ?? 'Receta sugerida',
      matchPorcentaje: normalizarPorcentajeMatch(receta),
    }))
    .sort((a, b) => b.matchPorcentaje - a.matchPorcentaje)
}