import axiosClient from '@/core/api/axiosClient'

const HAY_API = Boolean(import.meta.env.VITE_API_URL)

/**
 * Contrato desacoplado compartido entre el módulo de Comunidad y Reseñas y Recetario.
 * Permite leer calificaciones de reseñas sin importar archivos internos de `comunidad`.
 */
export const CLAVE_RESENAS_COMUNIDAD = 'sazon.comunidad.resenas'
export const EVENTO_RESENAS_ACTUALIZADAS = 'sazon:resenas-actualizadas'

/**
 * Reseñas comunitarias iniciales de demostración para las recetas base del recetario
 * mientras no hay backend conectado.
 */
const RESENAS_SEMILLA = [
  { id: 'rev-101', recetaId: '1', puntuacion: 5, autor: 'Camila R.', fecha: '2026-11-12T15:00:00Z' },
  { id: 'rev-102', recetaId: '1', puntuacion: 5, autor: 'Andrés M.', fecha: '2026-11-15T18:20:00Z' },
  { id: 'rev-103', recetaId: '1', puntuacion: 4, autor: 'Laura P.', fecha: '2026-11-18T11:40:00Z' },
  { id: 'rev-104', recetaId: '1', puntuacion: 5, autor: 'Mateo G.', fecha: '2026-11-21T09:15:00Z' },
  { id: 'rev-105', recetaId: '1', puntuacion: 5, autor: 'Sofía V.', fecha: '2026-11-24T13:10:00Z' },

  { id: 'rev-201', recetaId: '2', puntuacion: 5, autor: 'Juliana C.', fecha: '2026-11-10T14:00:00Z' },
  { id: 'rev-202', recetaId: '2', puntuacion: 5, autor: 'Felipe T.', fecha: '2026-11-14T16:30:00Z' },
  { id: 'rev-203', recetaId: '2', puntuacion: 5, autor: 'Diana L.', fecha: '2026-11-19T12:45:00Z' },
  { id: 'rev-204', recetaId: '2', puntuacion: 5, autor: 'Carlos H.', fecha: '2026-11-23T19:00:00Z' },
  { id: 'rev-205', recetaId: '2', puntuacion: 4, autor: 'Valeria O.', fecha: '2026-11-27T17:25:00Z' },
  { id: 'rev-206', recetaId: '2', puntuacion: 5, autor: 'Nicolás B.', fecha: '2026-12-01T13:05:00Z' },

  { id: 'rev-301', recetaId: '3', puntuacion: 5, autor: 'Paula D.', fecha: '2026-11-11T17:00:00Z' },
  { id: 'rev-302', recetaId: '3', puntuacion: 4, autor: 'Sebastián K.', fecha: '2026-11-16T20:15:00Z' },
  { id: 'rev-303', recetaId: '3', puntuacion: 5, autor: 'Mariana E.', fecha: '2026-11-22T18:30:00Z' },
  { id: 'rev-304', recetaId: '3', puntuacion: 4, autor: 'Juan S.', fecha: '2026-11-29T16:50:00Z' },

  { id: 'rev-401', recetaId: '4', puntuacion: 5, autor: 'Daniela Z.', fecha: '2026-11-13T12:20:00Z' },
  { id: 'rev-402', recetaId: '4', puntuacion: 5, autor: 'Esteban F.', fecha: '2026-11-17T14:10:00Z' },
  { id: 'rev-403', recetaId: '4', puntuacion: 4, autor: 'Natalia A.', fecha: '2026-11-25T15:40:00Z' },
  { id: 'rev-404', recetaId: '4', puntuacion: 5, autor: 'Gabriel N.', fecha: '2026-12-02T11:30:00Z' },

  { id: 'rev-501', recetaId: '5', puntuacion: 5, autor: 'Isabela Q.', fecha: '2026-11-12T18:45:00Z' },
  { id: 'rev-502', recetaId: '5', puntuacion: 5, autor: 'Tomás J.', fecha: '2026-11-20T19:30:00Z' },
  { id: 'rev-503', recetaId: '5', puntuacion: 4, autor: 'Lucía W.', fecha: '2026-11-26T16:15:00Z' },
  { id: 'rev-504', recetaId: '5', puntuacion: 5, autor: 'David P.', fecha: '2026-12-03T17:45:00Z' },
  { id: 'rev-505', recetaId: '5', puntuacion: 5, autor: 'Sara M.', fecha: '2026-12-05T14:20:00Z' },
]

function normalizarResena(item) {
  if (!item || typeof item !== 'object') return null

  const recetaId = String(
    item.recetaId ?? item.recipeId ?? item.idReceta ?? item.receta?.id ?? '',
  ).trim()
  const puntuacionCruda = Number(
    item.puntuacion ?? item.calificacion ?? item.rating ?? item.estrellas ?? item.score,
  )

  if (!recetaId || !Number.isFinite(puntuacionCruda)) return null
  const puntuacion = Math.min(5, Math.max(1, puntuacionCruda))

  return {
    id: String(item.id ?? `rev-${recetaId}-${Date.now()}`),
    recetaId,
    puntuacion,
    autor: String(item.autor ?? item.usuario?.nombre ?? item.usuario?.name ?? 'Usuario Sazón'),
    comentario: typeof item.comentario === 'string' ? item.comentario.trim() : '',
    fecha: item.fecha ?? item.createdAt ?? new Date().toISOString(),
  }
}

function extraerListaApi(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.resenas)) return data.resenas
  if (Array.isArray(data?.reviews)) return data.reviews
  if (Array.isArray(data?.content)) return data.content
  if (Array.isArray(data?.data)) return data.data
  return null
}

function leerResenasLocales() {
  if (typeof window === 'undefined') return RESENAS_SEMILLA

  try {
    const crudo = window.localStorage.getItem(CLAVE_RESENAS_COMUNIDAD)
    if (!crudo) {
      window.localStorage.setItem(
        CLAVE_RESENAS_COMUNIDAD,
        JSON.stringify(RESENAS_SEMILLA),
      )
      return RESENAS_SEMILLA
    }
    const parsed = JSON.parse(crudo)
    if (!Array.isArray(parsed)) return RESENAS_SEMILLA
    return parsed.map(normalizarResena).filter(Boolean)
  } catch {
    return RESENAS_SEMILLA
  }
}

function escribirResenasLocales(lista, detalle = {}) {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(CLAVE_RESENAS_COMUNIDAD, JSON.stringify(lista))
  } catch {
    // Si localStorage no está disponible, se conserva el estado en memoria.
  }

  window.dispatchEvent(
    new CustomEvent(EVENTO_RESENAS_ACTUALIZADAS, {
      detail: {
        resenas: lista,
        ...detalle,
      },
    }),
  )
}

function fusionarResenas(remotas = [], locales = []) {
  const mapa = new Map()
  for (const item of locales) {
    const normalizada = normalizarResena(item)
    if (normalizada) mapa.set(normalizada.id, normalizada)
  }
  for (const item of remotas) {
    const normalizada = normalizarResena(item)
    if (normalizada) mapa.set(normalizada.id, normalizada)
  }
  return Array.from(mapa.values())
}

/**
 * Calcula promedio y total de reseñas por receta combinando reseñas del módulo
 * de Comunidad/Reseñas con posibles campos agregados que envíe el backend en la receta.
 *
 * @param {Array<{ recetaId: string, puntuacion: number }>} resenas
 * @param {Record<string, unknown> | null | undefined} receta
 * @returns {{ promedio: number, total: number }}
 */
export function calcularResumenCalificacion(resenas = [], receta = null) {
  const recetaId = String(receta?.id ?? '').trim()
  const delModulo = recetaId
    ? resenas.filter((item) => String(item.recetaId) === recetaId)
    : []

  if (delModulo.length > 0) {
    const suma = delModulo.reduce((acc, item) => acc + Number(item.puntuacion || 0), 0)
    const promedio = Math.round((suma / delModulo.length) * 10) / 10
    return { promedio, total: delModulo.length }
  }

  const promedioDto = Number(
    receta?.calificacionPromedio ??
      receta?.promedioCalificacion ??
      receta?.rating ??
      receta?.estrellas,
  )
  const totalDto = Number(
    receta?.totalResenas ?? receta?.cantidadResenas ?? receta?.reviewsCount ?? 0,
  )

  if (Number.isFinite(promedioDto) && promedioDto > 0) {
    return {
      promedio: Math.round(Math.min(5, promedioDto) * 10) / 10,
      total: Number.isFinite(totalDto) && totalDto > 0 ? Math.round(totalDto) : 1,
    }
  }

  return { promedio: 0, total: 0 }
}

export const resenasRecetaService = {
  leerLocales() {
    return leerResenasLocales()
  },

  async listar() {
    const locales = leerResenasLocales()
    if (!HAY_API) return locales

    try {
      const response = await axiosClient.get('/comunidad/resenas')
      const remotas = extraerListaApi(response.data)
      if (!remotas) return locales
      const combinadas = fusionarResenas(remotas, locales)
      escribirResenasLocales(combinadas, { origen: 'api' })
      return combinadas
    } catch {
      return locales
    }
  },

  async registrarCalificacion({
    recetaId,
    puntuacion,
    comentario = '',
    usuario = null,
    sincronizarApi = false,
  }) {
    const idReceta = String(recetaId ?? '').trim()
    const valor = Math.min(5, Math.max(1, Number(puntuacion) || 0))
    if (!idReceta || valor < 1) {
      return leerResenasLocales()
    }

    const autorId = String(usuario?.id ?? usuario?.email ?? 'local').trim()
    const idUnicoUsuario = `usr-${autorId}-receta-${idReceta}`

    const nueva = normalizarResena({
      id: idUnicoUsuario,
      recetaId: idReceta,
      puntuacion: valor,
      autor: usuario?.name ?? usuario?.nombre ?? 'Usuario Sazón',
      comentario,
      fecha: new Date().toISOString(),
    })

    const actuales = leerResenasLocales().filter((item) => item.id !== idUnicoUsuario)
    const siguientes = [nueva, ...actuales]
    escribirResenasLocales(siguientes, { recetaId: idReceta, puntuacion: valor })

    if (HAY_API && sincronizarApi) {
      try {
        await axiosClient.post('/comunidad/resenas', nueva)
      } catch {
        // Fallback silencioso: ya quedó guardada en el contrato local compartido.
      }
    }

    return siguientes
  },

  suscribirCambios(callback) {
    if (typeof window === 'undefined') return () => {}

    const manejarEvento = (event) => {
      const lista = Array.isArray(event?.detail?.resenas)
        ? event.detail.resenas
        : leerResenasLocales()
      callback(lista)
    }

    const manejarStorage = (event) => {
      if (event.key === CLAVE_RESENAS_COMUNIDAD) {
        callback(leerResenasLocales())
      }
    }

    window.addEventListener(EVENTO_RESENAS_ACTUALIZADAS, manejarEvento)
    window.addEventListener('storage', manejarStorage)

    return () => {
      window.removeEventListener(EVENTO_RESENAS_ACTUALIZADAS, manejarEvento)
      window.removeEventListener('storage', manejarStorage)
    }
  },
}
