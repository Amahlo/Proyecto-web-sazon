/**
 * Normaliza un texto solo para COMPARAR: quita espacios sobrantes,
 * pasa a minúsculas y elimina tildes. No se usa para guardar.
 * @param {string} texto
 * @returns {string}
 */
export function normalizarTexto(texto) {
  return String(texto ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
}

/**
 * Revisa si un ingrediente nuevo ya existe en la despensa.
 * @param {Array<{ idIngrediente: number|string, nombreItem: string }>} ingredientes
 * @param {{ idIngrediente: number|string, nombreItem: string }} nuevo
 * @returns {'codigo' | 'nombre' | null} Motivo del duplicado, o null si no hay.
 */
export function detectarDuplicado(ingredientes = [], { idIngrediente, nombreItem }) {
  const idBuscado = Number(idIngrediente)
  const nombreBuscado = normalizarTexto(nombreItem)

  const codigoRepetido = ingredientes.some(
    (ingrediente) => Number(ingrediente.idIngrediente) === idBuscado,
  )
  if (codigoRepetido) return 'codigo'

  const nombreRepetido = ingredientes.some(
    (ingrediente) => normalizarTexto(ingrediente.nombreItem) === nombreBuscado,
  )
  if (nombreRepetido) return 'nombre'

  return null
}