import { useState } from 'react'
import { mercadeoService } from '../services/mercadeoService'
import styles from './CuponValidador.module.css'

export default function CuponValidador({ onResultadoValidacion }) {
  const [codigo, setCodigo] = useState('')
  const [validando, setValidando] = useState(false)
  const [resultado, setResultado] = useState(null)
  const [error, setError] = useState('')

  const handleValidar = async (event) => {
    event.preventDefault()
    const codigoLimpio = codigo.trim().toUpperCase()

    if (!codigoLimpio) {
      setResultado(null)
      setError('Ingresa un código antes de consultar su vigencia.')
      return
    }

    setValidando(true)
    setError('')
    setResultado(null)

    try {
      const data = await mercadeoService.validarCodigo(codigoLimpio)
      setResultado(data)
      onResultadoValidacion?.(data)
    } catch (validationError) {
      setError(validationError?.message || 'Error al validar el estado del cupón.')
    } finally {
      setValidando(false)
    }
  }

  const claseEstado = resultado
    ? resultado.vigente
      ? 'mercadeo-cupon-valido'
      : 'mercadeo-cupon-invalido'
    : ''

  return (
    <section className={styles.contenedor} aria-label="Validación de vigencia de cupón">
      <form onSubmit={handleValidar} className={styles.form} noValidate>
        <label htmlFor="validar-codigo-cupon" className={styles.label}>
          Consultar vigencia
        </label>
        <div className={styles.controles}>
          <input
            id="validar-codigo-cupon"
            name="codigoCupon"
            type="text"
            required
            placeholder="Ej. SAZON15 o VIEJO10"
            value={codigo}
            onChange={(event) => setCodigo(event.target.value)}
            className={styles.input}
            disabled={validando}
          />
          <button type="submit" className={styles.boton} disabled={validando}>
            {validando ? 'Validando…' : 'Validar'}
          </button>
        </div>
      </form>

      {error && (
        <p role="alert" className="mercadeo-cupon-card mercadeo-cupon-invalido">
          {error}
        </p>
      )}

      {resultado && !error && (
        <div className={`mercadeo-cupon-card ${claseEstado}`} role="status">
          <strong>{resultado.codigoCupon}</strong> —{' '}
          <span>{resultado.vigente ? 'Válido' : 'Expirado'}</span>
          {resultado.mensaje && <p className={styles.mensaje}>{resultado.mensaje}</p>}
        </div>
      )}
    </section>
  )
}