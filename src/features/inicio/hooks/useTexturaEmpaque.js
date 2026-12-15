import { useEffect, useState } from 'react'
import { texturaEmpaque } from '../utils/texturasEmpaque'

export function useTexturaEmpaque(producto) {
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    let activo = true
    let creada = null
    texturaEmpaque(producto)
      .then((nueva) => {
        creada = nueva.textura
        if (activo) setResultado(nueva)
        else creada.dispose()
      })
      .catch(() => {})
    return () => {
      activo = false
      creada?.dispose()
    }
  }, [producto])

  return resultado
}
