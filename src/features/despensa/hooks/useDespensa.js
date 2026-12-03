import { useCallback, useEffect, useState } from "react";
import { despensaService } from "@/features/despensa/services/despensaService"
import { detectarDuplicado } from "@/features/despensa/utils/despensaValidaciones"

const MENSAJE_ERROR_CARGA = 'No pudimos cargar tu despensa. Intenta de nuevo más tarde.'
const MENSAJE_ERROR_GUARDAR = 'No pudimos guardar el ingrediente. Intenta de nuevo.'
const MENSAJE_NOMBRE_VACIO = 'Escribe el nombre del ingrediente.'
const MENSAJE_CODIGO_REPETIDO = 'Ya existe un ingrediente con ese código en tu despensa.'

export function useDespensa() {
    const [ingredientes, setIngredientes] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)
    const [eliminandoId, setEliminandoId] = useState(null)

    useEffect(() => {
        let isActive = true

        const cargarDespensa = async () => {
            try {
                setIsLoading(true)
                setError(null)
                const data = await despensaService.getDespensa()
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

    const agregarIngrediente = useCallback(
      async ({ idIngrediente, nombreItem, cantidad }) => {
        const payload = {
          idIngrediente: typeof idIngrediente === "string" ? idIngrediente : Number(idIngrediente),
          nombreItem: nombreItem.trim(),
          ...(cantidad?.trim() ? { cantidad : cantidad.trim() } : {}),
      }

      if (!payload.nombreItem) {
        setError(MENSAJE_NOMBRE_VACIO)
        return false
      }

      const motivoDuplicado = detectarDuplicado(ingredientes, payload)
      if (motivoDuplicado) {
        setError(
          motivoDuplicado === "codigo"
            ? MENSAJE_CODIGO_REPETIDO
            : `"${payload.nombreItem} ya está en tu despensa."`
        )
        return false
      }
    
      try {
        const ingredienteCreado = await despensaService.agregarItem(payload)
        setIngredientes((listaActual) => [
          ...listaActual,
          ingredienteCreado ?? { ...payload, id: String(Date.now()) },
        ])
        setError(null)
        return true
      } catch {
        setError(MENSAJE_ERROR_GUARDAR)
        return false
      }
    }, 
    [ingredientes],
  )

    const eliminarIngrediente = useCallback(async (id) => {
        try {
            setError(null)
            setEliminandoId(id)
            await despensaService.eliminarItem(id)
            setIngredientes((prev) => prev.filter((item) => item.id !== id))
        } catch {
            setError("No se pudo eliminar el ingrediente. Intenta de nuevo.")
        } finally {
            setEliminandoId(null)
        }   
    }, [])

    const limpiarError = useCallback(() => setError(null), [])

    const empty = !isLoading && !error && ingredientes.length === 0

    return {
        ingredientes,
        isLoading,
        error,
        empty,
        eliminandoId,
        agregarIngrediente,
        eliminarIngrediente,
        limpiarError
    }
}