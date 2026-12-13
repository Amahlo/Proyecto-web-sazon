import { useEffect, useState } from 'react'
import { PERFIL_ACTUALIZADO } from '../eventos/perfilEventos'
import { perfilAlimentarioService } from '../services/perfilAlimentarioService'
import { recetasFiltroService } from '../services/recetasFiltroService'

export function useRecetasFiltradas() {
  const [recetas, setRecetas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let vigente = true

    async function cargarRecetas() {
      try {
        const perfil = await perfilAlimentarioService.obtenerPerfilAlimentario()
        const activas = perfil.filter((item) => item.activa).map((item) => item.nombre)
        const resultado = await recetasFiltroService.obtenerRecetasPorRestricciones(activas)
        if (vigente) {
          setRecetas(resultado)
          setError('')
        }
      } catch {
        if (vigente) setError('No se pudieron cargar las recetas.')
      } finally {
        if (vigente) setCargando(false)
      }
    }

    cargarRecetas()
    window.addEventListener(PERFIL_ACTUALIZADO, cargarRecetas)
    return () => {
      vigente = false
      window.removeEventListener(PERFIL_ACTUALIZADO, cargarRecetas)
    }
  }, [])

  return { recetas, cargando, error }
}
