export function formatearVigencia(fechaIso) {
  if (typeof fechaIso !== 'string') return ''

  const [anio, mes, dia] = fechaIso.slice(0, 10).split('-').map(Number)
  if (!Number.isInteger(anio) || !Number.isInteger(mes) || !Number.isInteger(dia)) return ''

  return `vigente hasta el ${dia}`
}

export function formatearPuntos(puntos) {
  const total = Number(puntos)
  if (!Number.isFinite(total)) return ''

  return `${total} ${total === 1 ? 'punto' : 'puntos'}`
}