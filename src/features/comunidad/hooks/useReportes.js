import { useCallback, useEffect, useMemo, useState } from 'react'
import { useMontado } from '@/features/comunidad/hooks/useMontado'
import { RESENAS_COMUNIDAD, buscarReceta } from '@/features/comunidad/services/comunidad'
import { comunidadService, nombreDeUsuario } from '@/features/comunidad/services/comunidadService'
import { mostrarAviso } from '@/features/comunidad/utils/avisos'

const comentarioReportado = (reporte) => {
  if (reporte.tipo !== 'comentario') return null
  const resena = RESENAS_COMUNIDAD.find((item) => item.id === Number(reporte.idContenido))
  return resena ? { texto: resena.comentario, autor: nombreDeUsuario(resena.idUsuario) } : null
}

const enriquecer = (reporte) => {
  const receta = buscarReceta(reporte.idReceta)
  return {
    ...reporte,
    nombreReceta: receta?.nombre ?? '—',
    imagenReceta: receta?.imagen ?? '',
    nombreUsuario: nombreDeUsuario(reporte.idUsuario),
    comentario: comentarioReportado(reporte),
  }
}

const MENSAJES_ESTADO = {
  aprobado: (id) => `Reporte #${id} aprobado: el contenido se mantiene.`,
  bloqueado: (id) => `Reporte #${id} bloqueado: el contenido se ocultó.`,
}

export function useReportes() {
  const [reportes, setReportes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [actualizando, setActualizando] = useState(null)

  useEffect(() => {
    let activo = true

    comunidadService
      .listarReportes()
      .then((lista) => {
        if (activo) setReportes(lista)
      })
      .catch(() => {
        if (activo) setError('No pudimos cargar los reportes.')
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [])

  const cambiarEstado = useCallback(async (idReporte, estado) => {
    setActualizando(idReporte)
    try {
      const actualizado = await comunidadService.actualizarEstadoReporte(idReporte, estado)
      setReportes((actuales) => actuales.map((reporte) => (reporte.id === actualizado.id ? actualizado : reporte)))
      mostrarAviso(MENSAJES_ESTADO[estado]?.(idReporte) ?? `Reporte #${idReporte} actualizado.`)
    } catch {
      setError('No pudimos actualizar el reporte.')
    } finally {
      setActualizando(null)
    }
  }, [])

  const ordenados = useMemo(
    () => [...reportes].sort((a, b) => String(b.fecha).localeCompare(String(a.fecha))).map(enriquecer),
    [reportes],
  )

  const contar = useCallback((estado) => reportes.filter((reporte) => reporte.estado === estado).length, [reportes])

  return {
    reportes: ordenados,
    cargando,
    error,
    vacio: !cargando && !error && reportes.length === 0,
    actualizando,
    cambiarEstado,
    contar,
  }
}

export function useEnviarReporte() {
  const montado = useMontado()
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')

  const enviar = useCallback(
    async (datos) => {
      setEnviando(true)
      setError('')
      try {
        return await comunidadService.enviarReporte(datos)
      } catch (err) {
        if (montado.current) setError(err?.message || 'No pudimos enviar el reporte. Intenta de nuevo.')
        return null
      } finally {
        if (montado.current) setEnviando(false)
      }
    },
    [montado],
  )

  return { enviar, enviando, error }
}
