import { describe, expect, it } from 'vitest'
import { buscarCategoria, rutaCategoria } from '@/features/catalogo/utils/categoriasCatalogo'
import { altoFiguraChef, anchoFiguraChef, giroHaciaProducto } from '../utils/medidasChef'
import { escalaEmpaque, normalizarPuntero, posicionEmpaque, PRODUCTOS_PORTADA } from '../utils/objetosPortada'

describe('objetosPortada', () => {
  it('cada producto apunta a una categoría que existe en el catálogo', () => {
    PRODUCTOS_PORTADA.forEach((producto) => {
      expect(buscarCategoria(producto.categoria)).not.toBeNull()
    })
  })

  it('arma la ruta del catálogo con la categoría', () => {
    expect(rutaCategoria('carnes-frias')).toBe('/catalogo?categoria=carnes-frias')
  })

  it('normaliza el puntero entre -1 y 1', () => {
    expect(normalizarPuntero(0, 0, 200, 100)).toEqual({ x: -1, y: -1 })
    expect(normalizarPuntero(100, 50, 200, 100)).toEqual({ x: 0, y: 0 })
    expect(normalizarPuntero(500, 500, 200, 100)).toEqual({ x: 1, y: 1 })
    expect(normalizarPuntero(10, 10, 0, 0)).toEqual({ x: 0, y: 0 })
  })

  it('cada empaque 3D tiene foto, grosor y tamaño real', () => {
    PRODUCTOS_PORTADA.forEach((producto) => {
      expect(producto.foto).toBeTruthy()
      expect(producto.grosor).toBeGreaterThan(0)
      expect(producto.altoCm).toBeGreaterThan(0)
    })
  })

  it('ajusta tamaño y posición del empaque según el ancho de pantalla', () => {
    const [producto] = PRODUCTOS_PORTADA
    expect(escalaEmpaque(375)).toBe(0.66)
    expect(escalaEmpaque(1024)).toBe(0.85)
    expect(escalaEmpaque(1440)).toBe(1)
    expect(posicionEmpaque(producto, 375)).toBe(producto.posicionMovil)
    expect(posicionEmpaque(producto, 1440)).toBe(producto.posicion)
  })

  it('ajusta el tamaño del chef a la pantalla con límites', () => {
    expect(anchoFiguraChef(375, 812)).toBe(190)
    expect(anchoFiguraChef(1440, 900)).toBe(360)
    expect(anchoFiguraChef(1440, 600)).toBe(240)
    expect(altoFiguraChef(1440, 900)).toBe(336)
  })

  it('el chef gira la cabeza hacia el lado del producto', () => {
    expect(giroHaciaProducto({ left: 90, top: 50 }).y).toBeGreaterThan(0)
    expect(giroHaciaProducto({ left: 10, top: 50 }).y).toBeLessThan(0)
  })
})
