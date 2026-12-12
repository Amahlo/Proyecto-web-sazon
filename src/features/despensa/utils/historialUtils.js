export const MAX_HISTORIAL_DESPENSA = 6

/**
 * Extrae los nombres limpios de una lista de ingredientes de despensa.
 * @param {Array<object|string>} ingredientes
 * @returns {string[]}
 */
export function extraerNombresIngredientes(ingredientes = []) {
  if (!Array.isArray(ingredientes)) return []

  return ingredientes
    .map((item) =>
      typeof item === 'string'
        ? item.trim()
        : String(item?.nombreItem ?? item?.nombre ?? item?.name ?? '').trim(),
    )
    .filter(Boolean)
}

/**
 * Genera una clave determinística e insensible a mayúsculas/tildes para detectar combinaciones repetidas.
 * @param {string[]} nombres
 * @returns {string}
 */
export function generarFirmaCombinacion(nombres = []) {
  return [...nombres]
    .map((nombre) =>
      nombre
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim(),
    )
    .filter(Boolean)
    .sort()
    .join('|')
}

/**
 * Inserta una nueva entrada al inicio del historial evitando duplicados y recortando al máximo permitido.
 * @param {Array<object>} historialActual
 * @param {string[]} nombresIngredientes
 * @returns {Array<object>}
 */
export function agregarEntradaHistorial(historialActual = [], nombresIngredientes = []) {
  const nombresLimpios = extraerNombresIngredientes(nombresIngredientes)
  if (nombresLimpios.length === 0) return historialActual

  const firma = generarFirmaCombinacion(nombresLimpios)
  const sinDuplicado = historialActual.filter((entry) => entry.firma !== firma)

  const nuevaEntrada = {
    id: `hist-${Date.now()}`,
    firma,
    ingredientes: nombresLimpios,
    etiqueta: nombresLimpios.join(', '),
    fechaISO: new Date().toISOString(),
  }

  return [nuevaEntrada, ...sinDuplicado].slice(0, MAX_HISTORIAL_DESPENSA)
}