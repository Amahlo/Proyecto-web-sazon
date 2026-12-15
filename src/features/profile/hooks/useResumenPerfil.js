import { useEffect, useState } from 'react'
import { resumenPerfilService } from '../services/resumenPerfilService'

export function useResumenPerfil() {
  const [resumen, setResumen] = useState(null)

  useEffect(() => {
    let vigente = true
    resumenPerfilService.obtenerResumen().then((datos) => {
      if (vigente) setResumen(datos)
    })
    return () => {
      vigente = false
    }
  }, [])

  return resumen
}
