import { normalizarBusquedaNFD } from './normalizarTexto'

const normalizarTexto = (texto = '') => normalizarBusquedaNFD(texto).toLowerCase()

export const CATEGORIAS_CATALOGO = [
  { slug: 'galletas', nombre: 'Galletas' },
  { slug: 'chocolates', nombre: 'Chocolates' },
  { slug: 'cafe', nombre: 'Café' },
  { slug: 'carnes-frias', nombre: 'Cárnicos' },
  { slug: 'pastas', nombre: 'Pastas' },
]

export const buscarCategoria = (slug) =>
  CATEGORIAS_CATALOGO.find((categoria) => categoria.slug === slug) ?? null

export const rutaCategoria = (slug) => `/catalogo?categoria=${encodeURIComponent(slug)}`

export const categoriaDelMaestro = (slug, categorias = []) => {
  const buscada = buscarCategoria(slug)
  if (!buscada) return null
  const nombre = normalizarTexto(buscada.nombre)
  return categorias.find((categoria) => normalizarTexto(categoria.nombreCategoria) === nombre) ?? null
}
