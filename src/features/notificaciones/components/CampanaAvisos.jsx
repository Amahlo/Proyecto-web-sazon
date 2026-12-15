import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  IconoBandera,
  IconoCampana,
  IconoCarpeta,
  IconoCorazon,
  IconoEstrella,
  IconoReloj,
} from '@/features/comunidad/components/Iconos'
import { useAvisos } from '../hooks/useAvisos'
import styles from './CampanaAvisos.module.css'

const ICONOS_POR_TIPO = {
  campana: IconoBandera,
  puntos: IconoEstrella,
  plan: IconoReloj,
  nutricion: IconoCorazon,
  guardadas: IconoCarpeta,
}

function AvisoItem({ aviso, onAbrir }) {
  const Icono = ICONOS_POR_TIPO[aviso.tipo] ?? IconoCampana

  return (
    <li>
      <button
        type="button"
        className={`${styles.aviso} ${aviso.leido ? styles.leido : ''}`}
        onClick={() => onAbrir(aviso)}
      >
        <span className={`${styles.iconoAviso} ${styles[aviso.tipo] ?? ''}`} aria-hidden>
          <Icono tamano={16} />
        </span>
        <span className={styles.textoAviso}>
          <span className={styles.modulo}>{aviso.modulo}</span>
          <strong>{aviso.titulo}</strong>
          <span className={styles.detalle}>{aviso.detalle}</span>
        </span>
        {!aviso.leido && <span className={styles.punto} aria-label="Sin leer" />}
      </button>
    </li>
  )
}

export default function CampanaAvisos({ autenticado }) {
  const [abierto, setAbierto] = useState(false)
  const contenedorRef = useRef(null)
  const botonRef = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { avisos, noLeidos, cargando, cargarAvisos, marcarLeido, marcarTodos } = useAvisos(
    autenticado,
    pathname,
  )

  useEffect(() => {
    if (!abierto) return undefined

    function alTocarFuera(evento) {
      if (!contenedorRef.current?.contains(evento.target)) setAbierto(false)
    }

    function alPresionarTecla(evento) {
      if (evento.key === 'Escape') {
        setAbierto(false)
        botonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', alTocarFuera)
    document.addEventListener('keydown', alPresionarTecla)
    return () => {
      document.removeEventListener('pointerdown', alTocarFuera)
      document.removeEventListener('keydown', alPresionarTecla)
    }
  }, [abierto])

  function alternarPanel() {
    if (!abierto && autenticado) cargarAvisos()
    setAbierto((valor) => !valor)
  }

  function abrirAviso(aviso) {
    marcarLeido(aviso.id)
    setAbierto(false)
    navigate(aviso.ruta)
  }

  const etiqueta = noLeidos > 0 ? `Avisos, ${noLeidos} sin leer` : 'Avisos'

  return (
    <div className={styles.contenedor} ref={contenedorRef}>
      <button
        ref={botonRef}
        type="button"
        className={`${styles.boton} ${abierto ? styles.botonActivo : ''}`}
        aria-label={etiqueta}
        aria-expanded={abierto}
        aria-controls="panel-avisos-sazon"
        onClick={alternarPanel}
      >
        <IconoCampana tamano={18} />
        {noLeidos > 0 && (
          <span className={styles.contador} aria-hidden>
            {noLeidos > 9 ? '9+' : noLeidos}
          </span>
        )}
      </button>

      {abierto && (
        <section id="panel-avisos-sazon" className={styles.panel} aria-label="Avisos">
          <header className={styles.cabecera}>
            <div>
              <span className={styles.sobretitulo}>Sa·zón</span>
              <h2>Avisos</h2>
            </div>
            {autenticado && noLeidos > 0 && (
              <button type="button" className={styles.marcarTodos} onClick={marcarTodos}>
                Marcar todo como leído
              </button>
            )}
          </header>

          {!autenticado ? (
            <div className={styles.estado}>
              <p>Inicia sesión para ver los avisos de tus campañas, tu plan y tus recetas.</p>
              <Link to="/login" className={styles.enlace} onClick={() => setAbierto(false)}>
                Iniciar sesión
              </Link>
            </div>
          ) : cargando && avisos.length === 0 ? (
            <p className={styles.estado} role="status">
              Buscando novedades…
            </p>
          ) : avisos.length === 0 ? (
            <p className={styles.estado}>No tienes avisos por ahora. ¡Todo al día!</p>
          ) : (
            <ul className={styles.lista}>
              {avisos.map((aviso) => (
                <AvisoItem key={aviso.id} aviso={aviso} onAbrir={abrirAviso} />
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}
