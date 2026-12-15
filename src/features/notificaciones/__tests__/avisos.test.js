// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import { avisosService } from '../services/avisosService'
import { claveDiaSemana, describirVencimiento, diasHasta } from '../utils/fechasAvisos'

const LUNES = new Date(2026, 11, 14, 18, 30)

describe('fechasAvisos', () => {
  it('cuenta los días hasta una fecha sin importar la hora', () => {
    expect(diasHasta('2026-12-15', LUNES)).toBe(1)
    expect(diasHasta('2026-12-14', LUNES)).toBe(0)
    expect(diasHasta('2026-12-10', LUNES)).toBe(-4)
    expect(diasHasta('fecha-invalida', LUNES)).toBeNull()
  })

  it('describe el vencimiento en palabras', () => {
    expect(describirVencimiento(0)).toBe('vence hoy')
    expect(describirVencimiento(1)).toBe('vence mañana')
    expect(describirVencimiento(5)).toBe('vence en 5 días')
  })

  it('reconoce el día de la semana', () => {
    expect(claveDiaSemana(LUNES)).toBe('lunes')
  })
})

describe('avisosService', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('arma avisos de campañas próximas a vencer y del plan de hoy', async () => {
    const avisos = await avisosService.listarAvisos(LUNES)
    const campana = avisos.find((aviso) => aviso.tipo === 'campana')
    const plan = avisos.find((aviso) => aviso.tipo === 'plan')

    expect(campana.titulo).toBe('«Mes del chocolate» vence mañana')
    expect(avisos.filter((aviso) => aviso.tipo === 'campana')).toHaveLength(1)
    expect(plan.titulo).toBe('Hoy almuerzas: Pasta')
    expect(avisos.some((aviso) => aviso.tipo === 'puntos')).toBe(true)
  }, 5000)

  it('omite las campañas en las que ya participas', async () => {
    localStorage.setItem('sazon.mercadeo.participaciones', JSON.stringify([2]))
    const avisos = await avisosService.listarAvisos(LUNES)

    expect(avisos.some((aviso) => aviso.tipo === 'campana')).toBe(false)
  }, 5000)

  it('avisa las recetas guardadas y recuerda los avisos leídos', async () => {
    localStorage.setItem('sazon.comunidad.recetasGuardadas', JSON.stringify(['1', '2']))
    const avisos = await avisosService.listarAvisos(LUNES)
    const guardadas = avisos.find((aviso) => aviso.tipo === 'guardadas')

    expect(guardadas.titulo).toBe('Tienes 2 recetas guardadas para cocinar')

    avisosService.guardarLeidos([guardadas.id])
    expect(avisosService.leerLeidos()).toEqual([guardadas.id])
  }, 5000)
})
