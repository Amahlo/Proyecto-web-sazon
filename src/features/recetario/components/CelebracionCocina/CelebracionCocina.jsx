import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  IconoCelebracion,
  IconoEstrella,
} from '@/features/recetario/components/IconosRecetario/IconosRecetario'
import useResenasRecetas from '@/features/recetario/hooks/useResenasRecetas'
import botonesStyles from '@/features/recetario/styles/recetarioBotones.module.css'
import styles from './CelebracionCocina.module.css'

const ESTRELLAS = [1, 2, 3, 4, 5]

/**
 * Vista celebratoria al completar el último paso de la receta.
 *
 * @param {{
 *   recetaId: string,
 *   titulo: string,
 *   imagen?: string,
 *   totalPasos: number,
 *   totalAcciones: number,
 *   onReiniciar: () => void
 * }} props
 */
export default function CelebracionCocina({
  recetaId,
  titulo,
  imagen = '',
  totalPasos = 0,
  totalAcciones = 0,
  onReiniciar,
}) {
  const { registrarCalificacion } = useResenasRecetas()
  const [calificacion, setCalificacion] = useState(0)
  const [mensajeCompartir, setMensajeCompartir] = useState('')
  const [imagenFallida, setImagenFallida] = useState(false)

  function manejarCalificacion(valor) {
    setCalificacion(valor)
    registrarCalificacion(recetaId, valor)
  }

  async function manejarCompartir() {
    const textoCompartir = `¡Acabo de preparar "${titulo}" con el Modo Cocina de Sazón!`
    const urlReceta = `${window.location.origin}/recetas/${encodeURIComponent(recetaId)}`

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: titulo,
          text: textoCompartir,
          url: urlReceta,
        })
        setMensajeCompartir('¡Plato compartido con éxito!')
        return
      } catch {
        // Si el usuario cancela o falla el selector nativo, se usa portapapeles.
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(`${textoCompartir} ${urlReceta}`)
        setMensajeCompartir('¡Enlace y mensaje copiados! Ya puedes compartir tu plato.')
        return
      } catch {
        // Respaldo informativo si el navegador bloquea el portapapeles.
      }
    }

    setMensajeCompartir(`Comparte tu logro: ${textoCompartir}`)
  }

  return (
    <article className={styles.celebracion} role="status" aria-live="polite">
      <div className={styles.encabezado}>
        <span className={styles.insignia}>
          <IconoCelebracion className={styles.iconoInsignia} />
          <span>¡Misión culinaria cumplida!</span>
        </span>
        <h2>¡Tu plato "{titulo}" está listo!</h2>
        <p className={styles.subtitulo}>
          Terminaste los {totalPasos} pasos guiados. ¡Es momento de servir y disfrutar!
        </p>
      </div>

      {imagen && !imagenFallida && (
        <div className={styles.imagenContenedor}>
          <img
            src={imagen}
            alt={`Plato terminado: ${titulo}`}
            className={styles.imagen}
            onError={() => setImagenFallida(true)}
          />
        </div>
      )}

      <div className={styles.resumenLogro}>
        <div className={styles.metrica}>
          <strong>{totalPasos}</strong>
          <span>Pasos completados</span>
        </div>
        <div className={styles.metrica}>
          <strong>{totalAcciones}</strong>
          <span>Acciones verificadas</span>
        </div>
        <div className={styles.metrica}>
          <strong>100%</strong>
          <span>Receta lograda</span>
        </div>
      </div>

      <section className={styles.calificacion} aria-label="Calificar receta">
        <h3>¿Qué tal te quedó esta preparación?</h3>
        <div className={styles.estrellas} role="group" aria-label="Calificación de 1 a 5 estrellas">
          {ESTRELLAS.map((valor) => {
            const activa = valor <= calificacion
            return (
              <button
                key={valor}
                type="button"
                className={`${styles.estrella} ${activa ? styles.estrellaActiva : ''}`}
                onClick={() => manejarCalificacion(valor)}
                aria-pressed={calificacion === valor}
                aria-label={`Calificar con ${valor} ${valor === 1 ? 'estrella' : 'estrellas'}`}
              >
                <IconoEstrella
                  className={styles.iconoEstrella}
                  estado={activa ? 'llena' : 'vacia'}
                />
              </button>
            )
          })}
        </div>
        {calificacion > 0 && (
          <p className={styles.feedback} role="status">
            ¡Gracias! Tu calificación de {calificacion}{' '}
            {calificacion === 1 ? 'estrella' : 'estrellas'} se guardó en reseñas.
          </p>
        )}
      </section>

      <div className={styles.accionesCompartir}>
        <button
          type="button"
          className={`${botonesStyles.boton} ${botonesStyles.botonPrimario}`}
          onClick={manejarCompartir}
        >
          Compartir mi plato
        </button>

        {mensajeCompartir && (
          <p className={styles.feedback} role="status">
            {mensajeCompartir}
          </p>
        )}
      </div>

      <div className={styles.accionesFinales}>
        <button
          type="button"
          className={`${botonesStyles.boton} ${botonesStyles.botonSecundario}`}
          onClick={onReiniciar}
        >
          Cocinar de nuevo
        </button>
        <Link
          className={`${botonesStyles.boton} ${botonesStyles.botonSecundario}`}
          to={`/recetas/${encodeURIComponent(recetaId)}`}
        >
          Ver detalle
        </Link>
        <Link
          className={`${botonesStyles.boton} ${botonesStyles.botonPrimario}`}
          to="/recetario"
        >
          Explorar más recetas
        </Link>
      </div>
    </article>
  )
}
