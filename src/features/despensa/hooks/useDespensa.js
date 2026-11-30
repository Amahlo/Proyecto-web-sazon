import { useEffect, useState } from 'react'
import { despensaService } from '@/features/despensa/services/despensaService'

const MENSAJE_ERROR_CARGA = 'No pudimos cargar tu despensa. Intenta de nuevo más tarde.'

export function useDespensa() {
  const [ingredientes, setIngredientes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isActive = true

    const cargarDespensa = async () => {
      try {
        const data = await despensaService.listarDespensa()
        if (isActive) {
          setIngredientes(Array.isArray(data) ? data : [])
        }
      } catch {
        if (isActive) {
          setError(MENSAJE_ERROR_CARGA)
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    cargarDespensa()

    return () => {
      isActive = false
    }
  }, [])

  const agregarIngrediente = async ({ idIngrediente, nombreItem }) => {
    const payload = {
      idIngrediente: Number(idIngrediente),
      nombreItem: nombreItem.trim(),
    }

    try {
      await despensaService.agregarItem(payload)
      return true
    } catch {
      return false
    }
  }

  const empty = !isLoading && !error && ingredientes.length === 0

  return { ingredientes, isLoading, error, empty, agregarIngrediente }
}