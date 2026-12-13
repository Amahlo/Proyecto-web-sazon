import axiosClient from '@/core/api/axiosClient'
import { obtenerCategoriaReceta } from '@/features/recetario/utils/obtenerCategoriaReceta'

const HAY_API = Boolean(import.meta.env.VITE_API_URL)

/**
 * Contrato desacoplado compartido entre los módulos de Recetario y Comunidad.
 * Permite que Comunidad lea y escuche tanto recetas favoritas (corazón) como
 * recetas guardadas (marcador) sin importar archivos internos de `recetario`.
 */
export const CLAVE_FAVORITOS_COMUNIDAD = 'sazon.comunidad.recetasFavoritas'
export const CLAVE_GUARDADAS_COMUNIDAD = 'sazon.comunidad.recetasGuardadas'
export const EVENTO_FAVORITOS_ACTUALIZADOS = 'sazon:recetas-favoritas-actualizadas'
export const EVENTO_GUARDADAS_ACTUALIZADAS = 'sazon:recetas-guardadas-actualizadas'

const COLECCIONES = {
  favoritas: {
    claveStorage: CLAVE_FAVORITOS_COMUNIDAD,
    evento: EVENTO_FAVORITOS_ACTUALIZADOS,
    endpoint: '/comunidad/favoritos',
    campoLista: 'favoritas',
  },
  guardadas: {
    claveStorage: CLAVE_GUARDADAS_COMUNIDAD,
    evento: EVENTO_GUARDADAS_ACTUALIZADAS,
    endpoint: '/comunidad/guardadas',
    campoLista: 'guardadas',
  },
}

function obtenerTiempoTotal(receta) {
  const prep = Number(receta?.tiempoPreparacion ?? receta?.tiempo ?? 0) || 0
  const coccion = Number(receta?.tiempoCoccion ?? 0) || 0
  return prep + coccion
}

function normalizarEntrada(receta, usuario = null) {
  const recetaId = String(receta?.recetaId ?? receta?.id ?? '').trim()
  if (!recetaId) return null

  return {
    recetaId,
    nombreReceta:
      receta?.nombreReceta ?? receta?.titulo ?? receta?.nombre ?? 'Receta sin título',
    imagenUrl:
      receta?.imagenUrl ??
      receta?.imagenPrincipal ??
      receta?.imagen ??
      receta?.urlImagen ??
      '',
    categoria: obtenerCategoriaReceta(receta),
    dificultad: receta?.dificultad ?? '',
    tiempoTotal:
      typeof receta?.tiempoTotal === 'number'
        ? receta.tiempoTotal
        : obtenerTiempoTotal(receta),
    porciones: receta?.porciones ?? null,
    actualizadaEn:
      receta?.actualizadaEn ?? receta?.guardadaEn ?? new Date().toISOString(),
    usuario: usuario
      ? {
          id: usuario.id ?? usuario.email ?? 'demo',
          nombre: usuario.name ?? usuario.nombre ?? 'Usuario Sazón',
        }
      : receta?.usuario ?? null,
    origen: 'recetario',
  }
}

function crearControladorColeccion(tipo) {
  const config = COLECCIONES[tipo]

  function leerLocales() {
    if (typeof window === 'undefined') return []

    try {
      const crudo = window.localStorage.getItem(config.claveStorage)
      if (!crudo) return []
      const parsed = JSON.parse(crudo)
      if (!Array.isArray(parsed)) return []

      return parsed
        .map((item) => {
          if (typeof item === 'string' || typeof item === 'number') {
            return { recetaId: String(item), origen: 'recetario' }
          }
          return normalizarEntrada(item)
        })
        .filter(Boolean)
    } catch {
      return []
    }
  }

  function escribirLocales(lista, detalle = {}) {
    if (typeof window === 'undefined') return

    try {
      window.localStorage.setItem(config.claveStorage, JSON.stringify(lista))
    } catch {
      // Si localStorage está bloqueado o lleno, mantenemos el estado en memoria.
    }

    window.dispatchEvent(
      new CustomEvent(config.evento, {
        detail: {
          tipo,
          lista,
          [config.campoLista]: lista,
          ...detalle,
        },
      }),
    )
  }

  function fusionar(remotas = [], locales = []) {
    const mapa = new Map()
    for (const item of locales) {
      const normalizado = normalizarEntrada(item)
      if (normalizado) mapa.set(normalizado.recetaId, normalizado)
    }
    for (const item of remotas) {
      const normalizado = normalizarEntrada(item)
      if (normalizado) mapa.set(normalizado.recetaId, normalizado)
    }
    return Array.from(mapa.values())
  }

  return {
    leerLocales,

    async listar({ sincronizarApi = false } = {}) {
      const locales = leerLocales()
      if (!HAY_API || !sincronizarApi) return locales

      try {
        const response = await axiosClient.get(config.endpoint)
        const datos = Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data?.[config.campoLista])
            ? response.data[config.campoLista]
            : null

        if (!datos) return locales
        const combinadas = fusionar(datos, locales)
        escribirLocales(combinadas, { origen: 'api' })
        return combinadas
      } catch {
        return locales
      }
    },

    async agregar(receta, { usuario = null, sincronizarApi = false } = {}) {
      const entrada = normalizarEntrada(receta, usuario)
      if (!entrada) return { activa: false, lista: leerLocales() }

      const actuales = leerLocales().filter(
        (item) => item.recetaId !== entrada.recetaId,
      )
      const siguientes = [entrada, ...actuales]
      escribirLocales(siguientes, {
        recetaId: entrada.recetaId,
        activa: true,
      })

      if (HAY_API && sincronizarApi) {
        try {
          await axiosClient.post(config.endpoint, entrada)
        } catch {
          // Fallback silencioso: ya persistió localmente y notificó a Comunidad.
        }
      }

      return { activa: true, lista: siguientes }
    },

    async quitar(recetaId, { sincronizarApi = false } = {}) {
      const idNormalizado = String(recetaId ?? '').trim()
      const siguientes = leerLocales().filter(
        (item) => item.recetaId !== idNormalizado,
      )
      escribirLocales(siguientes, {
        recetaId: idNormalizado,
        activa: false,
      })

      if (HAY_API && sincronizarApi && idNormalizado) {
        try {
          await axiosClient.delete(
            `${config.endpoint}/${encodeURIComponent(idNormalizado)}`,
          )
        } catch {
          // Fallback silencioso: el estado local y los oyentes ya fueron actualizados.
        }
      }

      return { activa: false, lista: siguientes }
    },

    async alternar(receta, opciones = {}) {
      const recetaId = String(receta?.recetaId ?? receta?.id ?? '').trim()
      if (!recetaId) {
        return { activa: false, lista: leerLocales() }
      }

      const existe = leerLocales().some((item) => item.recetaId === recetaId)
      return existe
        ? this.quitar(recetaId, opciones)
        : this.agregar(receta, opciones)
    },

    suscribirCambios(callback) {
      if (typeof window === 'undefined') return () => {}

      const manejarEventoPersonalizado = (event) => {
        const lista = Array.isArray(event?.detail?.lista)
          ? event.detail.lista
          : leerLocales()
        callback(lista)
      }

      const manejarStorage = (event) => {
        if (event.key === config.claveStorage) {
          callback(leerLocales())
        }
      }

      window.addEventListener(config.evento, manejarEventoPersonalizado)
      window.addEventListener('storage', manejarStorage)

      return () => {
        window.removeEventListener(config.evento, manejarEventoPersonalizado)
        window.removeEventListener('storage', manejarStorage)
      }
    },
  }
}

const controladorFavoritas = crearControladorColeccion('favoritas')
const controladorGuardadas = crearControladorColeccion('guardadas')

export const favoritosRecetaService = {
  favoritas: controladorFavoritas,
  guardadas: controladorGuardadas,
}
