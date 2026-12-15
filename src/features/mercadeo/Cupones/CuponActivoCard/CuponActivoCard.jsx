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
        if (activo) setCupon(null)
      } finally {
        if (activo) setCargando(false)
      }
    }

    cargarCuponActivo()
    return () => {
      activo = false
    }
  }, [])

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

  const descuento = cuponActual.descuento
  const esPorcentaje = !cuponActual.tipo || cuponActual.tipo === 'porcentaje'
  const valorDescuento = descuento ? (esPorcentaje ? `${descuento}%` : `$${descuento}`) : '%'

  return (
    <div className={styles.sombra}>
      <article
        className={`${styles.cupon} ${esValido ? styles.valido : styles.expirado}`}
        aria-label={`Cupón ${cuponActual.codigoCupon}: ${etiquetaEstado}`}
      >
        <div className={styles.talon}>
          <span className={styles.marca}>Sa·zón</span>
          <strong className={styles.valor}>{valorDescuento}</strong>
          <span className={styles.off}>de descuento</span>
        </div>

        <div className={styles.cuerpo}>
          <div className={styles.cabecera}>
            <span className={styles.etiqueta}>Cupón aplicado</span>
            <span className={styles.badge}>{etiquetaEstado}</span>
          </div>
          <strong className={styles.codigo}>{cuponActual.codigoCupon}</strong>
          {cuponActual.descripcion && <p className={styles.descripcion}>{cuponActual.descripcion}</p>}
          <span className={styles.nota}>
            {esValido ? 'Se descuenta en tu próxima compra' : 'Este cupón ya no se puede usar'}
          </span>
        </div>

        {!esValido && (
          <span className={styles.sello} aria-hidden="true">
            Expirado
          </span>
        )}
      </article>
    </div>
  )
}
