/**
 * Extrae y normaliza los nombres de ingredientes faltantes de una receta.
 * @param {object} receta - Objeto de receta devuelto por el servicio de sugerencias.
 * @returns {string[]}
 */
export function obtenerIngredientesFaltantes(receta = {}) {
  const rawFaltantes =
    receta?.ingredientesFaltantes ??
    receta?.faltantes ??
    receta?.missingIngredients ??
    []

  if (!Array.isArray(rawFaltantes)) {
    return []
  }

  return rawFaltantes
    .map((item) => {
      const valor =
        typeof item === 'string'
          ? item
          : item?.nombre ?? item?.nombreItem ?? item?.ingrediente ?? ''

      return String(valor)
        .replace(/^te falta:\s*/i, '')
        .normalize('NFC')
        .trim()
    })
    .filter(Boolean)
}

/**
 * Determina si una receta debe mostrar etiquetas de ingredientes faltantes.
 * Regla: solo cuando el porcentaje de coincidencia es menor al 100% y existen faltantes.
 * @param {number|string} porcentajeCoincidencia
 * @param {string[]} faltantes
 * @returns {boolean}
 */
export function debeMostrarFaltantes(porcentajeCoincidencia, faltantes = []) {
  const porcentaje = Number(porcentajeCoincidencia ?? 0)
  return Number.isFinite(porcentaje) && porcentaje < 100 && faltantes.length > 0
}