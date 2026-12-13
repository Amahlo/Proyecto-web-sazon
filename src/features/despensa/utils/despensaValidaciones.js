export function normalizarTexto(texto) {
  return String(texto ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
}

export function generarSiguienteIdIngrediente(ingredientes = []) {
  const maxNumero = ingredientes.reduce((maxActual, item) => {
    const coincidencia = String(item?.idIngrediente ?? '').match(/(\d+)/)
    const numero = coincidencia ? Number(coincidencia[1]) : 0
    return numero > maxActual ? numero : maxActual
  }, 100)

  return `ing-${maxNumero + 1}`
}

export function detectarDuplicado(ingredientes = [], { idIngrediente, nombreItem }) {
  const idBuscado = String(idIngrediente ?? '').trim().toLowerCase()
  const nombreBuscado = normalizarTexto(nombreItem)

  if (idBuscado) {
    const codigoRepetido = ingredientes.some(
      (ingrediente) => 
        String(ingrediente.idIngrediente ?? '').trim().toLowerCase() === idBuscado,
    )
    if (codigoRepetido) return 'codigo'
  }

  const nombreRepetido = ingredientes.some(
    (ingrediente) => normalizarTexto(ingrediente.nombreItem) === nombreBuscado,
  )
  if (nombreRepetido) return 'nombre'

  return null
}