import { useEffect, useState } from 'react'
import { configuracionNutricionalService } from '../services/configuracionNutricionalService'

export function useConfiguracionNutricional() {
  const [configuracion, setConfiguracion] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    let vigente = true

    async function cargarConfiguracion() {
      try {
        const guardada = await configuracionNutricionalService.obtenerConfiguracion()
        if (vigente) setConfiguracion(guardada)
      } catch {
        if (vigente) setMensaje('No se pudo cargar la configuración guardada.')
      } finally {
        if (vigente) setCargando(false)
      }
    }

    cargarConfiguracion()
    return () => {
      vigente = false
    }
  }, [])

  async function guardarConfiguracion(nuevaConfiguracion) {
    if (guardando) return

    setGuardando(true)
    setMensaje('')
    try {
      await configuracionNutricionalService.guardarConfiguracion(nuevaConfiguracion)
      setConfiguracion(nuevaConfiguracion)
      setMensaje('Configuración nutricional guardada.')
    } catch {
      setMensaje('No se pudo guardar la configuración. Inténtalo de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  return { configuracion, cargando, guardando, mensaje, guardarConfiguracion }
}
