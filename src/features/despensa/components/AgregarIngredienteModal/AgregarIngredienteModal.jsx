import { useState } from 'react'
import VentanaFormulario from '@/features/comunidad/components/VentanaFormulario'
import styles from './AgregarIngredienteModal.module.css'

const FORM_INICIAL = { nombreItem: '', cantidad: '' }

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
    <VentanaFormulario etiqueta="Agregar ingrediente" onCerrar={onClose} compacta>
      <div className={styles.modal}>
        <h2 id="agregar-ingrediente-titulo" className={styles.title}>
          Agregar ingrediente
        </h2>

        <form className={styles.form} onSubmit={handleSubmit}>
          <fieldset className={styles.fieldset} disabled={isSubmitting}>
            <legend className={styles.legend}>Datos del ingrediente</legend>

            <label htmlFor="nombreItem" className={styles.label}>
              Nombre del ingrediente
            </label>
            <input
              id="nombreItem"
              name="nombreItem"
              type="text"
              placeholder="Ej. Pechuga de pollo"
              maxLength={60}
              required
              value={formState.nombreItem}
              onChange={handleChange}
              className={styles.input}
            />

            <label htmlFor="cantidad" className={styles.label}>
              Cantidad (opcional)
            </label>
            <input
              id="cantidad"
              name="cantidad"
              type="text"
              placeholder="Ej. 500 g, 2 und"
              maxLength={30}
              value={formState.cantidad}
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
    </VentanaFormulario>
  )
}

export default AgregarIngredienteModal