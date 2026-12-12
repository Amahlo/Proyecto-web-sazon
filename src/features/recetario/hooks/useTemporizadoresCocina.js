import { useCallback, useEffect, useMemo, useState } from 'react'

export function formatearTiempoCocina(segundosTotales) {
  const seguro = Math.max(0, Math.floor(Number(segundosTotales) || 0))
  const minutos = Math.floor(seguro / 60)
  const segundos = seguro % 60
  return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`
}

/**
 * Gestiona temporizadores persistentes por paso dentro de una sesión de Modo Cocina,
 * permitiendo cambiar libremente de paso sin perder la cuenta atrás.
 */
export function useTemporizadoresCocina(recetaId) {
  const [estado, setEstado] = useState({ id: recetaId, mapa: {} })

  const mapaActual = useMemo(
    () => (estado.id === recetaId ? estado.mapa : {}),
    [estado.id, estado.mapa, recetaId],
  )
  const hayActivos = Object.values(mapaActual).some(
    (item) => item?.activo && item.segundosRestantes > 0,
  )

  useEffect(() => {
    if (!hayActivos) return undefined

    const intervalo = window.setInterval(() => {
      setEstado((prev) => {
        if (prev.id !== recetaId) return prev
        let cambio = false
        const siguienteMapa = { ...prev.mapa }

        for (const [clave, item] of Object.entries(prev.mapa)) {
          if (!item?.activo) continue
          if (item.segundosRestantes <= 1) {
            siguienteMapa[clave] = {
              ...item,
              segundosRestantes: 0,
              activo: false,
              completado: true,
            }
            cambio = true
          } else {
            siguienteMapa[clave] = {
              ...item,
              segundosRestantes: item.segundosRestantes - 1,
            }
            cambio = true
          }
        }

        return cambio ? { id: prev.id, mapa: siguienteMapa } : prev
      })
    }, 1000)

    return () => window.clearInterval(intervalo)
  }, [hayActivos, recetaId])

  const obtenerEstadoPaso = useCallback(
    (indicePaso, segundosIniciales = 0) => {
      const clave = String(indicePaso)
      const existente = mapaActual[clave]
      if (existente && existente.segundosIniciales === segundosIniciales) {
        return existente
      }
      return {
        indicePaso,
        segundosIniciales,
        segundosRestantes: segundosIniciales,
        activo: false,
        completado: false,
        iniciado: false,
        tituloPaso: '',
      }
    },
    [mapaActual],
  )

  const alternarPaso = useCallback(
    (indicePaso, segundosIniciales, tituloPaso = '') => {
      if (!segundosIniciales || segundosIniciales <= 0) return
      const clave = String(indicePaso)

      setEstado((prev) => {
        const baseMapa = prev.id === recetaId ? prev.mapa : {}
        const actual = baseMapa[clave]
        const yaTermino = actual && actual.segundosRestantes === 0

        if (!actual || actual.segundosIniciales !== segundosIniciales || yaTermino) {
          return {
            id: recetaId,
            mapa: {
              ...baseMapa,
              [clave]: {
                indicePaso,
                segundosIniciales,
                segundosRestantes: segundosIniciales,
                activo: true,
                completado: false,
                iniciado: true,
                tituloPaso,
              },
            },
          }
        }

        return {
          id: recetaId,
          mapa: {
            ...baseMapa,
            [clave]: {
              ...actual,
              activo: !actual.activo,
              iniciado: true,
              tituloPaso: tituloPaso || actual.tituloPaso,
            },
          },
        }
      })
    },
    [recetaId],
  )

  const reiniciarPaso = useCallback(
    (indicePaso) => {
      const clave = String(indicePaso)
      setEstado((prev) => {
        const baseMapa = prev.id === recetaId ? prev.mapa : {}
        const siguienteMapa = { ...baseMapa }
        delete siguienteMapa[clave]
        return {
          id: recetaId,
          mapa: siguienteMapa,
        }
      })
    },
    [recetaId],
  )

  const reiniciarTodos = useCallback(() => {
    setEstado({ id: recetaId, mapa: {} })
  }, [recetaId])

  const obtenerFlotantes = useCallback(
    (pasoActual) => {
      return Object.values(mapaActual)
        .filter(
          (item) =>
            item &&
            item.indicePaso !== pasoActual &&
            (item.activo ||
              item.completado ||
              (item.iniciado && item.segundosRestantes < item.segundosIniciales)),
        )
        .sort((a, b) => a.indicePaso - b.indicePaso)
    },
    [mapaActual],
  )

  return {
    obtenerEstadoPaso,
    alternarPaso,
    reiniciarPaso,
    reiniciarTodos,
    obtenerFlotantes,
  }
}

export default useTemporizadoresCocina
