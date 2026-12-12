import {
  IconoCorazon,
  IconoMarcador,
} from '@/features/recetario/components/IconosRecetario/IconosRecetario'
import styles from './BotonFavoritoReceta.module.css'

const TEXTOS_POR_TIPO = {
  favorito: {
    activar: (titulo) => `Marcar ${titulo} como favorita`,
    desactivar: (titulo) => `Quitar ${titulo} de favoritas`,
    tituloActivo: 'En tus favoritas',
    tituloInactivo: 'Marcar como favorita',
    textoActivo: 'Favorita',
    textoInactivo: 'Favorito',
  },
  guardar: {
    activar: (titulo) => `Guardar ${titulo} en tu colección`,
    desactivar: (titulo) => `Quitar ${titulo} de guardadas`,
    tituloActivo: 'Guardada en tu colección',
    tituloInactivo: 'Guardar receta',
    textoActivo: 'Guardada',
    textoInactivo: 'Guardar',
  },
}

function BotonFavoritoReceta({
  receta,
  activo,
  esFavorita = false,
  tipo = 'favorito',
  onAlternar,
  variante = 'flotante',
  className = '',
}) {
  const estaActivo = typeof activo === 'boolean' ? activo : esFavorita
  const textos = TEXTOS_POR_TIPO[tipo] ?? TEXTOS_POR_TIPO.favorito
  const titulo =
    receta?.nombreReceta ?? receta?.titulo ?? receta?.nombre ?? 'esta receta'
  const etiquetaAccesible = estaActivo
    ? textos.desactivar(titulo)
    : textos.activar(titulo)

  function manejarClick(event) {
    event.preventDefault()
    event.stopPropagation()
    onAlternar?.(receta)
  }

  const claseVariante =
    variante === 'pildora' ? styles.pildora : styles.flotante
  const claseTipo = tipo === 'guardar' ? styles.guardar : styles.favorito

  return (
    <button
      type="button"
      className={`${styles.boton} ${claseVariante} ${claseTipo} ${estaActivo ? styles.activo : ''} ${className}`.trim()}
      onClick={manejarClick}
      aria-pressed={estaActivo}
      aria-label={etiquetaAccesible}
      title={estaActivo ? textos.tituloActivo : textos.tituloInactivo}
    >
      {tipo === 'guardar' ? (
        <IconoMarcador className={styles.icono} relleno={estaActivo} />
      ) : (
        <IconoCorazon className={styles.icono} relleno={estaActivo} />
      )}
      {variante === 'pildora' && (
        <span>{estaActivo ? textos.textoActivo : textos.textoInactivo}</span>
      )}
    </button>
  )
}

export default BotonFavoritoReceta
