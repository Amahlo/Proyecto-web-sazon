import { useEffect, useState } from 'react'
import { mercadeoService } from '../services/mercadeoService'
import styles from './CuponActivoCard.module.css'

export default function CuponActivoCard({ cuponExterno, estadoValidacion }) {
  const [cupon, setCupon] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    let activo = true

    async function cargarCuponActivo() {
      try {
        const data = await mercadeoService.obtenerCuponActivo()
        if (activo && data?.codigoCupon) {
          setCupon(data)
        }
      } catch {
        // Si no hay cupón activo o falla la consulta inicial, no mostramos nada
      } finally {
        if (activo) setCargando(false)
      }
    }

    cargarCuponActivo()
    return () => {
      activo = false
    }
  }, [])

  // No mostrar nada mientras carga inicialmente ni cuando no hay cupón aplicado
  if (cargando && !cuponExterno) {
    return null
  }

  const cuponActual = cuponExterno || cupon

  if (!cuponActual || !cuponActual.codigoCupon) {
    return null
  }

  const validacionDelCupon =
    estadoValidacion?.codigoCupon === cuponActual.codigoCupon ? estadoValidacion : null
  const esValido =
    typeof validacionDelCupon?.vigente === 'boolean'
      ? validacionDelCupon.vigente
      : Boolean(cuponActual.vigente)
  const etiquetaEstado =
    validacionDelCupon?.estado || cuponActual.estado || (esValido ? 'Válido' : 'Expirado')

  return (
    <article
      className={`mercadeo-cupon-card ${esValido ? 'mercadeo-cupon-valido' : 'mercadeo-cupon-invalido'}`}
    >
      <div className={styles.header}>
        <span className={styles.etiqueta}>Cupón aplicado:</span>
        <strong className={styles.codigo}>{cuponActual.codigoCupon}</strong>
        <span className={styles.badge}>{etiquetaEstado}</span>
      </div>
      {cuponActual.descripcion && (
        <p className={styles.descripcion}>{cuponActual.descripcion}</p>
      )}
    </article>
  )
}