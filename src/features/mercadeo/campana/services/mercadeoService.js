import { CAMPANAS_SEMILLA } from '../data/campanas'
import { validarSemillaCampanas } from '../utils/campanaSemillaValidator'

const CAMPANAS_KEY = 'sazon.mercadeo.campanas'
const PARTICIPACIONES_KEY = 'sazon.mercadeo.participaciones'
const LATENCIA_SIMULADA_MS = 400

function leerCampanasGuardadas() {
  const guardadas = localStorage.getItem(CAMPANAS_KEY)
  return guardadas ? JSON.parse(guardadas) : []
}

function completarConSemilla(guardadas) {
  const semillaPorId = new Map(CAMPANAS_SEMILLA.map((campana) => [campana.id, campana]))
  const idsGuardados = new Set(guardadas.map((campana) => campana.id))
  const completas = guardadas.map((campana) => ({
    ...campana,
    imagen: campana.imagen ?? semillaPorId.get(campana.id)?.imagen,
  }))
  const faltantes = CAMPANAS_SEMILLA.filter((campana) => !idsGuardados.has(campana.id))
  return [...completas, ...faltantes]
}

function obtenerCampanas() {
  const campanas = completarConSemilla(leerCampanasGuardadas())

  const { valido, errores } = validarSemillaCampanas(campanas)
  if (!valido) throw new Error(errores.join(' '))

  localStorage.setItem(CAMPANAS_KEY, JSON.stringify(campanas))
  return campanas
}

function leerParticipaciones() {
  const guardadas = localStorage.getItem(PARTICIPACIONES_KEY)
  return guardadas ? JSON.parse(guardadas) : []
}

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const mercadeoService = {
  async listarCampanas() {
    try {
      return obtenerCampanas()
    } catch (error) {
      console.error('Error consultando campañas', error)
      throw error
    }
  },

  async listarParticipaciones() {
    try {
      return leerParticipaciones()
    } catch (error) {
      console.error('Error consultando participaciones', error)
      throw error
    }
  },

  async participarCampana(idCampana) {
    try {
      if (idCampana === undefined || idCampana === null) {
        throw new Error('idCampana es obligatorio para participar')
      }

      const campana = obtenerCampanas().find((item) => item.id === idCampana)
      if (!campana) {
        throw new Error(`La campaña ${idCampana} no existe`)
      }

      await esperar(LATENCIA_SIMULADA_MS)

      const participaciones = leerParticipaciones()
      if (!participaciones.includes(idCampana)) {
        localStorage.setItem(
          PARTICIPACIONES_KEY,
          JSON.stringify([...participaciones, idCampana]),
        )
      }

      return { idCampana, participando: true, puntos: campana.puntos }
    } catch (error) {
      console.error('Error registrando participación', error)
      throw error
    }
  },
}