export const CONFIGURACION_ACTUALIZADA = 'nutricion:configuracion-actualizada'

export function notificarConfiguracionActualizada() {
  window.dispatchEvent(new CustomEvent(CONFIGURACION_ACTUALIZADA))
}
