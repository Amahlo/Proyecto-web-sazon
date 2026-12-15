import { useEffect, useRef } from 'react'
import { normalizarPuntero } from '../utils/objetosPortada'

export function usePunteroParallax(activo) {
  const contenedorRef = useRef(null)
  const punteroRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const contenedor = contenedorRef.current
    if (!activo || !contenedor) return undefined

    let cuadro = 0
    const puntero = punteroRef

    const pintar = () => {
      cuadro = 0
      contenedor.style.setProperty('--inicio-px', puntero.current.x.toFixed(3))
      contenedor.style.setProperty('--inicio-py', puntero.current.y.toFixed(3))
    }

    const programar = () => {
      if (!cuadro) cuadro = requestAnimationFrame(pintar)
    }

    const alMover = (evento) => {
      if (evento.pointerType !== 'mouse') return
      const caja = contenedor.getBoundingClientRect()
      puntero.current = normalizarPuntero(evento.clientX - caja.left, evento.clientY - caja.top, caja.width, caja.height)
      programar()
    }

    const alSalir = () => {
      puntero.current = { x: 0, y: 0 }
      programar()
    }

    contenedor.addEventListener('pointermove', alMover)
    contenedor.addEventListener('pointerleave', alSalir)

    return () => {
      contenedor.removeEventListener('pointermove', alMover)
      contenedor.removeEventListener('pointerleave', alSalir)
      cancelAnimationFrame(cuadro)
      puntero.current = { x: 0, y: 0 }
      contenedor.style.removeProperty('--inicio-px')
      contenedor.style.removeProperty('--inicio-py')
    }
  }, [activo])

  return { contenedorRef, punteroRef }
}
