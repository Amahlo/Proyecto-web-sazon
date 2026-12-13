import axiosClient from '@/core/api/axiosClient'
import { validarEstado } from '@/features/recetario/utils/validarEstado'
import { recetas as recetasIniciales } from '@/features/recetario/services/recetas'

const HAY_API = Boolean(import.meta.env.VITE_API_URL)
const CLAVE_RECETAS = 'sazon.recetas'

function validarDatosJson(data) {
  if (typeof data === 'string') {
    try {
      return JSON.parse(data)
    } catch {
      return null
    }
  }

  if (data === null || typeof data !== 'object') return null
  return data
}

function obtenerLista(data, propiedad = 'recetas') {
  const datos = validarDatosJson(data)
  if (Array.isArray(datos)) return datos
  if (Array.isArray(datos?.[propiedad])) return datos[propiedad]
  return null
}

function guardarRecetasLocales(lista) {
  localStorage.setItem(CLAVE_RECETAS, JSON.stringify(lista))
}

function completarConSemilla(receta) {
  if (Array.isArray(receta?.ingredientes) && receta.ingredientes.length > 0) return receta
  const semilla = recetasIniciales.find((item) => String(item.id) === String(receta?.id))
  return semilla?.ingredientes ? { ...receta, ingredientes: semilla.ingredientes } : receta
}

function leerRecetasLocales() {
  try {
    const guardadas = JSON.parse(localStorage.getItem(CLAVE_RECETAS))
    if (Array.isArray(guardadas)) return guardadas.map(completarConSemilla)
  } catch {
    localStorage.removeItem(CLAVE_RECETAS)
  }

  guardarRecetasLocales(recetasIniciales)
  return recetasIniciales
}

function buscarRecetaLocal(id) {
  return leerRecetasLocales().find((receta) => String(receta.id) === String(id)) ?? null
}

function esObjetoRecetaValido(receta) {
  return (
    receta !== null &&
    typeof receta === 'object' &&
    !Array.isArray(receta) &&
    ('id' in receta || 'nombreReceta' in receta || 'titulo' in receta)
  )
}

async function buscarRecetaPorId(id) {
  if (!HAY_API) return buscarRecetaLocal(id)

  try {
    const response = await axiosClient.get(
      `/recetas/${encodeURIComponent(id)}`,
    )
    const receta = validarDatosJson(response.data)
    if (esObjetoRecetaValido(receta)) return receta
  } catch {
    return buscarRecetaLocal(id)
  }

  return buscarRecetaLocal(id)
}

export const recetaServicio = {
  async listarTodas(params = {}) {
    if (!HAY_API) return leerRecetasLocales()

    try {
      const response = await axiosClient.get('/recetas', { params })
      return obtenerLista(response.data) ?? leerRecetasLocales()
    } catch {
      return leerRecetasLocales()
    }
  },

  async buscarPorTexto(termino = '', params = {}) {
    if (!HAY_API) return leerRecetasLocales()

    const consulta = String(termino).trim()
    const queryParams = {
      ...params,
      ...(consulta
        ? { busqueda: consulta, q: consulta, search: consulta }
        : {}),
    }

    try {
      const response = await axiosClient.get('/recetas', { params: queryParams })
      return obtenerLista(response.data) ?? leerRecetasLocales()
    } catch {
      return leerRecetasLocales()
    }
  },

  async obtenerRecetas(params = {}) {
    if (!HAY_API) return leerRecetasLocales()

    try {
      const response = await axiosClient.get('/recetas', { params })
      return obtenerLista(response.data) ?? leerRecetasLocales()
    } catch {
      return leerRecetasLocales()
    }
  },

  async buscarPorId(id) {
    return buscarRecetaPorId(id)
  },

  async obtenerReceta(id) {
    return buscarRecetaPorId(id)
  },

  async crearReceta(receta) {
    if (!validarEstado(receta.estado)) {
      throw new Error('El estado de la receta no es válido.')
    }

    if (HAY_API) {
      const response = await axiosClient.post('/recetas', receta)
      return response.data
    }

    const lista = leerRecetasLocales()
    const siguienteId =
      lista.reduce((mayor, item) => Math.max(mayor, Number(item.id) || 0), 0) + 1
    const nuevaReceta = { ...receta, id: siguienteId }
    guardarRecetasLocales([...lista, nuevaReceta])
    return nuevaReceta
  },

  async actualizarReceta(id, receta) {
    if (!validarEstado(receta.estado)) {
      throw new Error('El estado de la receta no es válido.')
    }

    if (HAY_API) {
      const response = await axiosClient.put(
        `/recetas/${encodeURIComponent(id)}`,
        receta,
      )
      return response.data
    }

    const lista = leerRecetasLocales()
    const existente = lista.find((item) => String(item.id) === String(id))
    const recetaActualizada = { ...existente, ...receta, id: existente?.id ?? id }
    const nuevaLista = existente
      ? lista.map((item) => (String(item.id) === String(id) ? recetaActualizada : item))
      : [...lista, recetaActualizada]
    guardarRecetasLocales(nuevaLista)
    return recetaActualizada
  },

  async obtenerIngredientesPorReceta(id) {
    if (HAY_API) {
      try {
        const response = await axiosClient.get(
          `/recetas/${encodeURIComponent(id)}/ingredientes`,
        )
        const ingredientes = obtenerLista(response.data, 'ingredientes')
        if (ingredientes) return ingredientes
      } catch {
        // Si falla el endpoint dedicado, se consulta la receta local o remota.
      }
    }

    const receta = await buscarRecetaPorId(id)
    return Array.isArray(receta?.ingredientes) ? receta.ingredientes : []
  },

  async obtenerPasosPorReceta(id) {
    if (HAY_API) {
      try {
        const response = await axiosClient.get(
          `/recetas/${encodeURIComponent(id)}/pasos`,
        )
        const pasos = obtenerLista(response.data, 'pasos')
        if (pasos) return pasos
      } catch {
        // Si falla el endpoint dedicado, se consulta la receta local o remota.
      }
    }

    const receta = await buscarRecetaPorId(id)
    const pasos =
      receta?.pasosPreparacion ?? receta?.pasos ?? receta?.instrucciones
    return Array.isArray(pasos) ? pasos : []
  },
}

export default recetaServicio