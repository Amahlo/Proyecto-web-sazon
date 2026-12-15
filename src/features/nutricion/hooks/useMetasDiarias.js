import { useEffect, useState } from 'react'
import { CONFIGURACION_ACTUALIZADA } from '../eventos/configuracionEventos'
import { CONFIGURACION_POR_DEFECTO } from '../services/configuracionNutricionalService'
import { nutricionService } from '../services/nutricionService'

const METAS_POR_DEFECTO = {
  dailyGoal: CONFIGURACION_POR_DEFECTO.caloriasObjetivo,
  consumed: 0,
}

function normalizarMetas(data) {
  const dailyGoal = Number(data?.metaDiaria)
  const consumed = Number(data?.consumidoHoy)

  return {
    dailyGoal: Number.isFinite(dailyGoal) && dailyGoal > 0 ? dailyGoal : METAS_POR_DEFECTO.dailyGoal,
    consumed: Number.isFinite(consumed) && consumed >= 0 ? consumed : METAS_POR_DEFECTO.consumed,
  }
}

export function useMetasDiarias() {
  const [metas, setMetas] = useState(METAS_POR_DEFECTO)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let vigente = true

    async function cargarMetas() {
      try {
        const data = await nutricionService.getMetasDiarias()
        if (vigente) {
          setMetas(normalizarMetas(data))
          setError('')
        }
      } catch {
        if (vigente) setError('No se pudo actualizar la meta diaria. Se muestran datos de referencia.')
      } finally {
        if (vigente) setIsLoading(false)
      }
    }

    cargarMetas()
    window.addEventListener(CONFIGURACION_ACTUALIZADA, cargarMetas)
    return () => {
      vigente = false
      window.removeEventListener(CONFIGURACION_ACTUALIZADA, cargarMetas)
    }
  }, [])

  const progress = Math.min((metas.consumed / metas.dailyGoal) * 100, 100)
  const remaining = Math.max(metas.dailyGoal - metas.consumed, 0)

  return { ...metas, progress, remaining, isLoading, error }
}
