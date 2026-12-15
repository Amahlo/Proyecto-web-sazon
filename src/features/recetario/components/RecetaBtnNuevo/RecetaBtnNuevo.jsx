import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import botonesStyles from '@/features/recetario/styles/recetarioBotones.module.css'
import styles from './RecetaBtnNuevo.module.css'

function RecetaBtnNuevo({ onAbrir }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  function handleClick() {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location.pathname } })
      return
    }

    if (onAbrir) {
      onAbrir()
      return
    }

    navigate('/recetas/nueva')
  }

  return (
    <button
      className={`${botonesStyles.boton} ${botonesStyles.botonPrimario} ${styles['receta-btn-nuevo']}`}
      onClick={handleClick}
      type="button"
      aria-haspopup={onAbrir ? 'dialog' : undefined}
    >
      <span aria-hidden="true">+</span>
      Nueva receta
    </button>
  )
}

export default RecetaBtnNuevo
