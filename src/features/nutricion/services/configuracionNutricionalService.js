const CLAVE_CONFIGURACION = 'sazon.nutricion.configuracion'

export const configuracionNutricionalService = {
  async obtenerConfiguracion() {
    const guardada = sessionStorage.getItem(CLAVE_CONFIGURACION)
    return guardada === null ? null : JSON.parse(guardada)
  },

  async guardarConfiguracion(configuracion) {
    sessionStorage.setItem(CLAVE_CONFIGURACION, JSON.stringify(configuracion))
  },
}
