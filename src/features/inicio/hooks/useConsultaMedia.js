import { useCallback, useSyncExternalStore } from 'react'

export function useConsultaMedia(consulta) {
  const suscribir = useCallback(
    (avisar) => {
      const media = window.matchMedia(consulta)
      media.addEventListener('change', avisar)
      return () => media.removeEventListener('change', avisar)
    },
    [consulta],
  )

  const leer = () => window.matchMedia(consulta).matches

  return useSyncExternalStore(suscribir, leer, () => false)
}

export const usePrefiereMenosMovimiento = () => useConsultaMedia('(prefers-reduced-motion: reduce)')

export const useTienePunteroFino = () => useConsultaMedia('(hover: hover) and (pointer: fine)')
