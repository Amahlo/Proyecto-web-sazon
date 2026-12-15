import { normalizarBusquedaNFD } from '@/features/catalogo/utils/normalizarTexto'

const normalizar = (texto) => normalizarBusquedaNFD(texto ?? '')

const palabrasClave = (texto) =>
  new Set(
    normalizar(texto)
      .split(/[^a-z0-9]+/)
      .filter((palabra) => palabra.length >= 3 && !/^\d/.test(palabra)),
  )

export const nombresCoinciden = (nombreProducto, nombreReferencia) => {
  const delProducto = palabrasClave(nombreProducto)
  const deReferencia = [...palabrasClave(nombreReferencia)]
  const compartidas = deReferencia.filter((palabra) => delProducto.has(palabra))
  return compartidas.length >= 2
}

export const productoTienePresentacion = (producto, presentaciones, textoPresentacion, leerTexto) => {
  const buscada = normalizar(textoPresentacion)
  return (Array.isArray(presentaciones) ? presentaciones : []).some(
    (item) =>
      normalizar(leerTexto(item)) === buscada &&
      nombresCoinciden(producto?.nombre, item?.producto ?? item?.nombreProducto),
  )
}
