import { useState } from 'react'
import styles from './AgregarIngredienteModal.module.css'

const FORM_INICIAL = { idIngrediente: '', nombreItem: '' }

/**
 * Modal con formulario controlado para agregar un ingrediente a la despensa.
 * @param {{
 *   onSubmit: (datos: { idIngrediente: string, nombreItem: string }) => Promise<boolean>,
 *   onClose: () => void,
 *   error?: string | null
 * }} props
 */
function AgregarIngredienteModal({ onSubmit, onClose, error = null }) {
  const [formState, setFormState] = useState(FORM_INICIAL)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((estadoActual) => ({ ...estadoActual, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    const guardado = await onSubmit(formState)
    setIsSubmitting(false)

    if (guardado) {
      setFormState(FORM_INICIAL)
      onClose()
    }
  }

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="agregar-ingrediente-titulo"
      >
        <h2 id="agregar-ingrediente-titulo" className={styles.title}>
          Agregar ingrediente
        </h2>

        <form className={styles.form} onSubmit={handleSubmit}>
          <fieldset className={styles.fieldset} disabled={isSubmitting}>
            <legend className={styles.legend}>Datos del ingrediente</legend>

            <label htmlFor="idIngrediente" className={styles.label}>
              Código del ingrediente
            </label>
            <input
              id="idIngrediente"
              name="idIngrediente"
              type="number"
              min="1"
              required
              value={formState.idIngrediente}
              onChange={handleChange}
              className={styles.input}
            />

            <label htmlFor="nombreItem" className={styles.label}>
              Nombre del ingrediente
            </label>
            <input
              id="nombreItem"
              name="nombreItem"
              type="text"
              maxLength={60}
              required
              value={formState.nombreItem}
              onChange={handleChange}
              className={styles.input}
            />
          </fieldset>

          {error && (
            <p className={styles.alert} role="alert">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.buttonSecondary}
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancelar
            </button>
            <button type="submit" className={styles.buttonPrimary} disabled={isSubmitting}>
              {isSubmitting ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AgregarIngredienteModal