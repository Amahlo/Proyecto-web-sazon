import { obtenerPuntosUsuario } from '@/features/mercadeo/fidelizacion/services/fidelizacionService'
import { configuracionNutricionalService } from '@/features/nutricion/services/configuracionNutricionalService'
import { perfilAlimentarioService } from '@/features/nutricion/services/perfilAlimentarioService'
import { menus } from '@/features/planificacion/data/menus'
import {
  CLAVE_FAVORITOS_COMUNIDAD,
  CLAVE_GUARDADAS_COMUNIDAD,
} from '@/features/recetario/services/favoritosRecetaService'

function idsGuardados(clave) {
  try {
    const lista = JSON.parse(localStorage.getItem(clave) ?? '[]')
    if (!Array.isArray(lista)) return []
    return lista
      .map((item) => String(typeof item === 'object' ? (item?.recetaId ?? item?.id ?? '') : item))
      .filter(Boolean)
  } catch {
    return []
  }
}

function valorOPorDefecto(resultado, porDefecto) {
  return resultado.status === 'fulfilled' ? resultado.value : porDefecto
}

export const resumenPerfilService = {
  async obtenerResumen() {
    const plan = menus[0]
    const favoritas = idsGuardados(CLAVE_FAVORITOS_COMUNIDAD)
    const guardadas = idsGuardados(CLAVE_GUARDADAS_COMUNIDAD)
    const [puntos, configuracion, preferencias] = await Promise.allSettled([
      obtenerPuntosUsuario(),
      configuracionNutricionalService.obtenerConfiguracion(),
      perfilAlimentarioService.obtenerPerfilAlimentario(),
    ])

    return {
      puntos: valorOPorDefecto(puntos, null),
      metaDiaria: valorOPorDefecto(configuracion, null)?.caloriasObjetivo ?? null,
      preferencias: valorOPorDefecto(preferencias, [])
        .filter(({ activa }) => activa)
        .map(({ nombre }) => nombre),
      recetasGuardadas: guardadas.length,
      recetasFavoritas: favoritas.length,
      recetasEnColeccion: new Set([...favoritas, ...guardadas]).size,
      plan: { nombre: plan.nombre, comidas: plan.asignaciones.length },
    }
  },
}
