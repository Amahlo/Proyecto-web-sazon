import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import {
  IconoChevron,
  IconoCorazon,
  IconoLuna,
  IconoRegalo,
  IconoSalir,
  IconoSol,
  IconoUsuario,
} from '@/features/comunidad/components/Iconos'
import AvatarChef from '@/features/profile/components/AvatarChef'
import { useProfile } from '@/features/profile/hooks/useProfile'
import styles from './MenuPerfil.module.css'

const ENLACES = [
  { ruta: '/perfil', texto: 'Mi perfil', Icono: IconoUsuario },
  { ruta: '/mercadeo', texto: 'Mis puntos y recompensas', Icono: IconoRegalo },
  { ruta: '/nutricion', texto: 'Configuración nutricional', Icono: IconoCorazon },
]

export default function MenuPerfil() {
  const { user, theme, toggleTheme, logout } = useAuth()
  const { profile } = useProfile()
  const navigate = useNavigate()
  const [abierto, setAbierto] = useState(false)
  const contenedorRef = useRef(null)
  const botonRef = useRef(null)

  const nombre = (user?.name || user?.nombre || profile?.fullName || 'Mi perfil').trim()
  const primerNombre = nombre.split(/\s+/)[0]
  const oscuro = theme === 'dark'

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

  function cerrarSesion() {
    setAbierto(false)
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className={styles.contenedor} ref={contenedorRef}>
      <button
        ref={botonRef}
        type="button"
        className={`${styles.boton} ${abierto ? styles.botonActivo : ''}`}
        aria-expanded={abierto}
        aria-controls="menu-perfil-sazon"
        aria-label={`Menú de ${primerNombre}`}
        onClick={() => setAbierto((valor) => !valor)}
      >
        <span className={styles.avatarMini} aria-hidden>
          <AvatarChef genero={profile?.genero} />
        </span>
        <span className={styles.nombreBoton}>{primerNombre}</span>
        <IconoChevron tamano={14} />
      </button>

      {abierto && (
        <div id="menu-perfil-sazon" className={styles.panel}>
          <div className={styles.cabecera}>
            <span className={styles.avatar} aria-hidden>
              <AvatarChef genero={profile?.genero} />
            </span>
            <div className={styles.identidad}>
              <strong>{nombre}</strong>
              <span>{profile?.role ?? 'Cuenta Sa·zón'}</span>
            </div>
          </div>

          <nav className={styles.enlaces} aria-label="Opciones de la cuenta">
            {ENLACES.map(({ ruta, texto, Icono }) => (
              <Link key={ruta} to={ruta} className={styles.enlace} onClick={() => setAbierto(false)}>
                <span className={styles.iconoEnlace} aria-hidden>
                  <Icono tamano={16} />
                </span>
                {texto}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            role="switch"
            aria-checked={oscuro}
            className={styles.tema}
            onClick={toggleTheme}
          >
            <span className={styles.iconoEnlace} aria-hidden>
              {oscuro ? <IconoLuna tamano={16} /> : <IconoSol tamano={16} />}
            </span>
            Modo oscuro
            <span className={`${styles.interruptor} ${oscuro ? styles.interruptorActivo : ''}`} aria-hidden />
          </button>

          <button type="button" className={styles.salir} onClick={cerrarSesion}>
            <span className={styles.iconoEnlace} aria-hidden>
              <IconoSalir tamano={16} />
            </span>
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  )
}
