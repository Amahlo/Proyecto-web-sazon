import axiosClient from '@/core/api/axiosClient'
import { productos as productosLocales } from '@/features/recetario/services/productos'

const RECURSO = '/productos'
const HAY_API = Boolean(import.meta.env.VITE_API_URL)

function validarDatosJson(data) {
  let datos = data

  if (typeof datos === 'string') {
    try {
      datos = JSON.parse(datos)
    } catch {
      return null
    }
  }

  if (datos === null || typeof datos !== 'object') {
    return null
  }

  return datos
}

function buscarProductoLocal(id) {
  return productosLocales.find((producto) => String(producto.id) === String(id)) ?? null
}

export const productoServicio = {
  async obtenerProductos() {
    if (!HAY_API) return productosLocales

    try {
      const response = await axiosClient.get(RECURSO)
      const datos = validarDatosJson(response.data)
      if (Array.isArray(datos)) return datos
      return Array.isArray(datos?.productos) ? datos.productos : productosLocales
    } catch {
      return productosLocales
    }
  },

  async buscarProductoPorId(id) {
    if (!HAY_API) return buscarProductoLocal(id)

    try {
      const response = await axiosClient.get(`${RECURSO}/${encodeURIComponent(id)}`)
      const datos = validarDatosJson(response.data)
      return datos?.producto ?? datos ?? buscarProductoLocal(id)
    } catch {
      return buscarProductoLocal(id)
    }
  },
}

export default productoServicio