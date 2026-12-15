import { notificarConfiguracionActualizada } from '../eventos/configuracionEventos'

const CLAVE_CONFIGURACION = 'sazon.nutricion.configuracion'

export const CONFIGURACION_POR_DEFECTO = {
  caloriasObjetivo: 2000,
  restriccionesDetalladas: '',
}

function leerGuardada() {
  const guardada =
    localStorage.getItem(CLAVE_CONFIGURACION) ?? sessionStorage.getItem(CLAVE_CONFIGURACION)
  return guardada === null ? {} : JSON.parse(guardada)
}

export const configuracionNutricionalService = {
  async obtenerConfiguracion() {
    return { ...CONFIGURACION_POR_DEFECTO, ...leerGuardada() }
  },

  async guardarConfiguracion(configuracion) {
    localStorage.setItem(CLAVE_CONFIGURACION, JSON.stringify(configuracion))
    sessionStorage.removeItem(CLAVE_CONFIGURACION)
    notificarConfiguracionActualizada()
  },
}
