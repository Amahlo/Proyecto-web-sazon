import axiosClient from '@/core/api/axiosClient'
import {
  DESPENSA_ESCENARIOS,
  validarIntegridadDespensaSeed,
} from '@/features/despensa/services/despensaSeed'
import {
  agregarEntradaHistorial,
  extraerNombresIngredientes,
} from '@/features/despensa/utils/historialUtils'

const HISTORIAL_DESPENSA_KEY = 'sazon.despensa.historial'

export const despensaService = {
  async getDespensa() {
    try {
      const response = await axiosClient.get('/despensa')
      return response.data
    } catch (error) {
      console.error('Error consultando despensa', error)
      throw error
    }
  },

  async listarDespensa() {
    return this.getDespensa()
  },

  async agregarItem(payload) {
    try {
      const response = await axiosClient.post('/despensa', payload)
      return response.data
    } catch (error) {
      console.error('Error agregando el ingrediente a la despensa', error)
      throw error
    }
  },

  async eliminarItem(id) {
    if (id === undefined || id === null || id === '') {
      throw new Error('El ID del ingrediente es obligatorio para eliminarlo')
    }

    try {
      const response = await axiosClient.delete(`/despensa/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error eliminado el ingrediente con id ${id}`, error)
      throw error
    }
  },

async obtenerSugerenciasRecetas(ingredientes = []) {
    try {
      const ids = ingredientes
        .map((item) => item.idIngrediente ?? item.id)
        .filter(Boolean)

      const response = await axiosClient.get('/despensa/sugerencias', {
        params: {
          ingredientes: ids.join(','),
        },
      })

      const listaCruda = Array.isArray(response.data) ? response.data : []

      return listaCruda
        .map((receta, index) => ({
          ...receta,
          id: receta.id ?? `receta-${index + 1}`,
          titulo: receta.titulo ?? receta.nombre ?? 'Receta sugerida',
          matchPorcentaje: Math.round(
            Number(
              receta.matchPorcentaje ??
                receta.porcentajeCoincidencia ??
                receta.matchPercentage ??
                0,
            ),
          ),
        }))
        .sort((a, b) => b.matchPorcentaje - a.matchPorcentaje)
    } catch (error) {
      console.error('Error consultando sugerencias de recetas', error)
      throw error
    }
  },

  obtenerHistorialBusquedas() {
    try {
      const raw = localStorage.getItem(HISTORIAL_DESPENSA_KEY)
      if (!raw) return []
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  },

  registrarBusquedaHistorial(ingredientes = []) {
    const nombres = extraerNombresIngredientes(ingredientes)
    if (nombres.length === 0) {
      return this.obtenerHistorialBusquedas()
    }

    const actual = this.obtenerHistorialBusquedas()
    const actualizado = agregarEntradaHistorial(actual, nombres)
    localStorage.setItem(HISTORIAL_DESPENSA_KEY, JSON.stringify(actualizado))
    return actualizado
  },

  limpiarHistorialBusquedas() {
    localStorage.removeItem(HISTORIAL_DESPENSA_KEY)
    return []
  },

  async sembrarDespensa(escenario = 'completa') {
    const registros = DESPENSA_ESCENARIOS[escenario] ?? DESPENSA_ESCENARIOS.completa

    if (registros.length > 0) {
      const { referenciasInvalidas } = validarIntegridadDespensaSeed(registros)
      if (referenciasInvalidas.length > 0) {
        throw new Error(
          `Semilla inválida: referencias no encontradas (${referenciasInvalidas.length})`,
        )
      }
    }

    try {
      const creados = []
      for (const item of registros) {
        const response = await axiosClient.post('/despensa', item)
        creados.push(response.data)
      }
      return creados
    } catch (error) {
      console.error('Error sembrando datos iniciales en despensa', error)
      throw error
    }
  },
}