import { useEffect, useState } from 'react'
import { mercadeoService } from '../services/mercadeoService'

export function useCampanas() {
  const [campanas, setCampanas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true

    async function cargarCampanas() {
      try {
        const datos = await mercadeoService.listarCampanas()
        if (activo) setCampanas(datos)
      } catch {
        if (activo) setError('No pudimos cargar las campañas. Intenta de nuevo más tarde.')
      } finally {
        if (activo) setCargando(false)
      }
    }

    cargarCampanas()

    return () => {
      activo = false
    }
  }, [])

  return { campanas, cargando, error }
}