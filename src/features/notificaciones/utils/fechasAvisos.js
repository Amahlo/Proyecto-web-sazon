const CLAVES_POR_INDICE = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']
const MS_POR_DIA = 24 * 60 * 60 * 1000

function inicioDelDia(fecha) {
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate())
}

export function leerFechaLocal(texto) {
  const [anio, mes, dia] = String(texto).split('-').map(Number)
  if (!anio || !mes || !dia) return null
  return new Date(anio, mes - 1, dia)
}

export function diasHasta(textoFecha, hoy = new Date()) {
  const fecha = leerFechaLocal(textoFecha)
  if (!fecha) return null
  return Math.round((fecha - inicioDelDia(hoy)) / MS_POR_DIA)
}

export function describirVencimiento(dias) {
  if (dias === 0) return 'vence hoy'
  if (dias === 1) return 'vence mañana'
  return `vence en ${dias} días`
}

export function claveDiaSemana(hoy = new Date()) {
  return CLAVES_POR_INDICE[hoy.getDay()]
}

export function claveFecha(hoy = new Date()) {
  const mes = String(hoy.getMonth() + 1).padStart(2, '0')
  const dia = String(hoy.getDate()).padStart(2, '0')
  return `${hoy.getFullYear()}-${mes}-${dia}`
}
