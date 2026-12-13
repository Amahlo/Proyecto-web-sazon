import { useState } from 'react'
import styles from './IngredienteChip.module.css'

const tieneCantidad = (cantidad) => cantidad !== '' && cantidad !== null && cantidad !== undefined

function IngredienteChip({
  id,
  nombre = '',
  cantidad = '',
  isEliminando = false,
  isEditando = false,
  onEliminar = () => {},
  onEditarCantidad,
}) {
  const [editando, setEditando] = useState(false)
  const [borrador, setBorrador] = useState('')
  const ocupado = isEliminando || isEditando
  const etiqueta = nombre || 'ingrediente'

  const handleEliminarClick = () => {
    if (!ocupado && id !== undefined && id !== null) {
      onEliminar(id)
    }
  }

  const abrirEdicion = () => {
    setBorrador(tieneCantidad(cantidad) ? String(cantidad) : '')
    setEditando(true)
  }

  const cancelarEdicion = () => setEditando(false)

  const guardarEdicion = async (evento) => {
    evento.preventDefault()
    if (borrador.trim() === String(cantidad ?? '').trim()) {
      setEditando(false)
      return
    }
    const guardado = await onEditarCantidad?.(id, borrador)
    if (guardado) setEditando(false)
  }

  const manejarTecla = (evento) => {
    if (evento.key === 'Escape') {
      evento.stopPropagation()
      cancelarEdicion()
    }
  }

  return (
    <div
      role="listitem"
      className={`${styles.chip} ${ocupado ? styles.chipOcupado : ''}`}
      aria-busy={ocupado}
    >
      <span className={styles.nombre}>{nombre}</span>

      {editando ? (
        <form className={styles.edicion} onSubmit={guardarEdicion}>
          <label htmlFor={`cantidad-${id}`} className={styles.oculto}>
            Nueva cantidad de {etiqueta}
          </label>
          <input
            id={`cantidad-${id}`}
            className={styles.campoCantidad}
            value={borrador}
            maxLength={30}
            placeholder="Ej. 500 g"
            onChange={(evento) => setBorrador(evento.target.value)}
            onKeyDown={manejarTecla}
            disabled={isEditando}
            autoFocus
          />
          <button type="submit" className={styles.botonGuardar} disabled={isEditando} aria-label={`Guardar cantidad de ${etiqueta}`}>
            {isEditando ? '…' : '✓'}
          </button>
          <button type="button" className={styles.botonIcono} onClick={cancelarEdicion} disabled={isEditando} aria-label="Cancelar edición">
            ×
          </button>
        </form>
      ) : (
        <>
          {onEditarCantidad ? (
            <button
              type="button"
              className={styles.cantidad}
              onClick={abrirEdicion}
              disabled={ocupado}
              aria-label={`Editar cantidad de ${etiqueta}${tieneCantidad(cantidad) ? `, ahora ${cantidad}` : ''}`}
              title="Editar cantidad"
            >
              {tieneCantidad(cantidad) ? cantidad : '+ cantidad'}
              <span className={styles.lapiz} aria-hidden="true">✎</span>
            </button>
          ) : (
            tieneCantidad(cantidad) && <span className={styles.cantidad}>{cantidad}</span>
          )}

          <button
            type="button"
            className={styles.botonEliminar}
            onClick={handleEliminarClick}
            disabled={ocupado}
            aria-label={`Eliminar ${etiqueta} de la despensa`}
            title={`Eliminar ${etiqueta}`}
          >
            {isEliminando ? <span className={styles.spinner} aria-hidden="true" /> : '×'}
          </button>
        </>
      )}
    </div>
  )
}

export default IngredienteChip
