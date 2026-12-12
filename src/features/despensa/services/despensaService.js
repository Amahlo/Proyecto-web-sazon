import axiosClient from '@/core/api/axiosClient'
import { ordenarRecetasPorMatch } from '@/features/despensa/utils/matchCalculator'
import {
  DESPENSA_ESCENARIOS,
  RECETAS_SUGERIDAS_CATALOGO,
  validarIntegridadDespensaSeed,
} from '@/features/despensa/services/despensaSeed'
import {
  agregarEntradaHistorial,
  extraerNombresIngredientes,
} from '@/features/despensa/utils/historialUtils'

const HISTORIAL_DESPENSA_KEY = 'sazon.despensa.historial'

const normalizarTexto = (valor = '') =>
  String(valor)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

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

  async actualizarItem(id, cambios) {
    if (id === undefined || id === null || id === '') {
      throw new Error('El ID del ingrediente es obligatorio para actualizarlo')
    }

    try {
      const response = await axiosClient.put(`/despensa/${id}`, cambios)
      return response.data
    } catch (error) {
      console.error(`Error actualizando el ingrediente con id ${id}`, error)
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
    if (!Array.isArray(ingredientes) || ingredientes.length === 0) {
      return []
    }

    let catalogoRecetas = RECETAS_SUGERIDAS_CATALOGO

    try {
      const response = await axiosClient.get('/recetario')
      if (Array.isArray(response.data) && response.data.length > 0) {
        catalogoRecetas = response.data
      }
    } catch {
      // Si /recetario aún no existe en MockAPI (404), se usa el catálogo local de recetas.
    }

    const idsDisponibles = new Set(
      ingredientes.map((item) => String(item.idIngrediente ?? '').trim()).filter(Boolean),
    )
    const nombresDisponibles = new Set(
      ingredientes
        .map((item) => normalizarTexto(item.nombreItem ?? item.nombre ?? item.name ?? ''))
        .filter(Boolean),
    )

    const evaluadas = catalogoRecetas
      .map((receta) => {
        const requeridos = Array.isArray(receta.ingredientesRequeridos)
          ? receta.ingredientesRequeridos
          : []

        if (requeridos.length === 0) return null

        const faltantes = []
        let coincidencias = 0

        for (const req of requeridos) {
          const reqId = String(req.idIngrediente ?? '').trim()
          const reqNombre = normalizarTexto(req.nombre ?? req.nombreItem ?? '')

          const tieneIngrediente =
            (reqId && idsDisponibles.has(reqId)) ||
            (reqNombre && nombresDisponibles.has(reqNombre))

          if (tieneIngrediente) {
            coincidencias += 1
          } else {
            faltantes.push(req.nombre ?? req.nombreItem ?? '')
          }
        }

        const matchPorcentaje = Math.round((coincidencias / requeridos.length) * 100)

        return {
          ...receta,
          matchPorcentaje,
          ingredientesFaltantes: faltantes.filter(Boolean),
        }
      })
      .filter((receta) => receta && receta.matchPorcentaje > 0)

    return ordenarRecetasPorMatch(evaluadas)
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