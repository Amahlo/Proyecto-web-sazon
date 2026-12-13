export function tiempoRelativo(fechaISO, ahora = Date.now()) {
  const fecha = new Date(fechaISO).getTime()
  if (!Number.isFinite(fecha)) return ''

  const segundos = Math.max(0, Math.round((ahora - fecha) / 1000))
  if (segundos < 60) return 'hace un momento'

  const minutos = Math.round(segundos / 60)
  if (minutos < 60) return `hace ${minutos} min`

  const horas = Math.round(minutos / 60)
  if (horas < 24) return `hace ${horas} h`

  const dias = Math.round(horas / 24)
  return dias === 1 ? 'ayer' : `hace ${dias} días`
}
