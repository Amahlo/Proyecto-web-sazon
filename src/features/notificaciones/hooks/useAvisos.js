import { useCallback, useEffect, useMemo, useState } from 'react'
import { avisosService } from '../services/avisosService'

export function useAvisos(autenticado, claveRecarga) {
  const [avisos, setAvisos] = useState([])
  const [leidos, setLeidos] = useState(() => avisosService.leerLeidos())
  const [cargando, setCargando] = useState(false)
  const [listo, setListo] = useState(false)

  const cargarAvisos = useCallback(async () => {
    setCargando(true)
    try {
      const lista = await avisosService.listarAvisos()
      setAvisos(lista)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    if (!autenticado) return undefined

    let vigente = true
    avisosService.listarAvisos().then((lista) => {
      if (vigente) {
        setAvisos(lista)
        setListo(true)
      }
    })
    return () => {
      vigente = false
    }
  }, [autenticado, claveRecarga])

  const avisosConEstado = useMemo(
    () => avisos.map((aviso) => ({ ...aviso, leido: leidos.includes(aviso.id) })),
    [avisos, leidos],
  )

  const noLeidos = autenticado ? avisosConEstado.filter((aviso) => !aviso.leido).length : 0

  function guardar(ids) {
    const vigentes = ids.filter((id) => avisos.some((aviso) => aviso.id === id))
    setLeidos(vigentes)
    avisosService.guardarLeidos(vigentes)
  }

  function marcarLeido(id) {
    if (!leidos.includes(id)) guardar([...leidos, id])
  }

  function marcarTodos() {
    guardar(avisos.map((aviso) => aviso.id))
  }

  return {
    avisos: autenticado ? avisosConEstado : [],
    noLeidos,
    cargando: autenticado && (cargando || !listo),
    cargarAvisos,
    marcarLeido,
    marcarTodos,
  }
}
