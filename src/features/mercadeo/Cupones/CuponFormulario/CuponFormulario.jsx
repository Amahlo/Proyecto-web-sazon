import { useState } from 'react'
import { mercadeoService } from '../services/mercadeoService'
import styles from './CuponFormulario.module.css'

export default function CuponFormulario({ onCuponAplicado }) {
  const [codigoCupon, setCodigoCupon] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [alerta, setAlerta] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const codigoLimpio = codigoCupon.trim().toUpperCase()

    if (!codigoLimpio) {
      setAlerta({
        tipo: 'error',
        mensaje: 'Ingresa un código de cupón antes de continuar.',
      })
      return
    }

    setEnviando(true)
    setAlerta(null)

    try {
      const cupon = await mercadeoService.aplicarCupon({ codigoCupon: codigoLimpio })
      setAlerta({
        tipo: 'exito',
        mensaje: `Cupón ${cupon.codigoCupon} aplicado correctamente.`,
      })
      setCodigoCupon('')
      onCuponAplicado?.(cupon)
    } catch (error) {
      setAlerta({
        tipo: 'error',
        mensaje: error?.message || 'No fue posible aplicar el código de cupón.',
      })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.caja}>
        <span className={styles.titulo}>Aplicar código promocional</span>
        <div className={styles.fila}>
          <label htmlFor="codigoCupon" className={styles.label}>
            Código de cupón
          </label>
          <input
            id="codigoCupon"
            name="codigoCupon"
            type="text"
            required
            placeholder="Ej. SAZON15"
            value={codigoCupon}
            onChange={(event) => setCodigoCupon(event.target.value)}
            className={styles.input}
            disabled={enviando}
          />
          <button type="submit" className={styles.boton} disabled={enviando}>
            {enviando ? 'Aplicando…' : 'Aplicar cupón'}
          </button>
        </div>
      </div>

      {alerta && (
        <div
          role={alerta.tipo === 'error' ? 'alert' : 'status'}
          className={alerta.tipo === 'exito' ? styles.alertaExito : styles.alertaError}
        >
          {alerta.mensaje}
        </div>
      )}
    </form>
  )
}