import { IconoCorazon } from '@/features/comunidad/components/Iconos'
import styles from './BotonFavorito.module.css'

function BotonFavorito({ esFavorito = false, onToggle, deshabilitado = false, compacto = false, nombre }) {
  const clases = [
    styles['comunidad-btn-favorito'],
    esFavorito && styles['comunidad-btn-favorito--activo'],
    compacto && styles.compacto,
  ]
    .filter(Boolean)
    .join(' ')
  const accion = esFavorito ? 'Quitar de favoritos' : 'Guardar en favoritos'
  const etiqueta = compacto && nombre ? `${accion}: ${nombre}` : accion

  return (
    <button
      type="button"
      className={clases}
      aria-pressed={esFavorito}
      aria-label={etiqueta}
      onClick={onToggle}
      disabled={deshabilitado}
    >
      <IconoCorazon lleno={esFavorito} tamano={compacto ? 18 : 20} />
      {!compacto && <span>{esFavorito ? 'Guardada' : 'Guardar'}</span>}
    </button>
  )
}

export default BotonFavorito
