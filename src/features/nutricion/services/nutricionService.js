import axiosClient from '@/core/api/axiosClient'
import { configuracionNutricionalService } from './configuracionNutricionalService'

const CONSUMO_DE_REFERENCIA = 1120

async function consultarConsumoDelDia() {
  try {
    const response = await axiosClient.get('/nutricion/metas')
    const consumido = Number(response.data?.consumidoHoy ?? response.data?.consumed)
    return Number.isFinite(consumido) ? consumido : CONSUMO_DE_REFERENCIA
  } catch {
    return CONSUMO_DE_REFERENCIA
  }
}

export const nutricionService = {
  async getPerfilNutricional() {
    try {
      const response = await axiosClient.get('/nutricion/perfil')
      return response.data
    } catch (error) {
      console.error('Error consultando perfil nutricional', error)
      throw error
    }
  },

  async getMetasDiarias() {
    const [configuracion, consumidoHoy] = await Promise.all([
      configuracionNutricionalService.obtenerConfiguracion(),
      consultarConsumoDelDia(),
    ])

    return {
      metaDiaria: configuracion.caloriasObjetivo,
      consumidoHoy,
    }
  },
}
