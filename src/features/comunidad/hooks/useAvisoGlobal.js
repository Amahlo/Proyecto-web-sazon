import { useCallback, useEffect, useState } from 'react'
import { EVENTO_AVISO } from '@/features/comunidad/utils/avisos'

const DURACION_AVISO_MS = 3500

export function useAvisoGlobal() {
  const [aviso, setAviso] = useState(null)

  useEffect(() => {
    const alRecibir = (evento) => {
      setAviso({ texto: evento.detail?.texto ?? '', id: Date.now() })
    }
    window.addEventListener(EVENTO_AVISO, alRecibir)
    return () => window.removeEventListener(EVENTO_AVISO, alRecibir)
  }, [])

  useEffect(() => {
    if (!aviso) return undefined
    const temporizador = setTimeout(() => setAviso(null), DURACION_AVISO_MS)
    return () => clearTimeout(temporizador)
  }, [aviso])

  const cerrar = useCallback(() => setAviso(null), [])

  return { aviso, cerrar }
}
