import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import coronaLogo from '@/assets/images/corona.svg'
import doriaLogo from '@/assets/images/doriapng.png'
import jetLogo from '@/assets/images/jet.svg'
import noelLogo from '@/assets/images/noel.svg'
import novaventaLogo from '@/assets/images/novaventapng.png'
import nutresaLogo from '@/assets/images/nutresa.png'
import pietranLogo from '@/assets/images/pietran.png'
import tazaIcon from '@/assets/images/taza.jpeg'
import zenuLogo from '@/assets/images/zenu.png'
import { useAuth } from '@/core/context/useAuth'
import { useSearch } from '@/core/context/useSearch'
import {
  IconoBolsa,
  IconoCalendario,
  IconoCandado,
  IconoCanasta,
  IconoCasa,
  IconoCerrar,
  IconoChat,
  IconoChincheta,
  IconoHoja,
  IconoLibro,
  IconoLuna,
  IconoLupa,
  IconoMenu,
  IconoRegalo,
  IconoSol,
  IconoUsuario,
} from '@/features/comunidad/components/Iconos'
import AvisoGlobal from '@/features/comunidad/components/AvisoGlobal'
import CampanaAvisos from '@/features/notificaciones/components/CampanaAvisos'
import AvatarChef from '@/features/profile/components/AvatarChef'
import MenuPerfil from '@/features/profile/components/MenuPerfil'
import { useProfile } from '@/features/profile/hooks/useProfile'
import styles from './AuthLayout.module.css'

const SIDEBAR_PIN_KEY = 'sazon.sidebar.pinned'

const brandLogos = [
  { src: zenuLogo, alt: 'Zenú' },
  { src: pietranLogo, alt: 'Pietrán' },
  { src: nutresaLogo, alt: 'Nutresa' },
  { src: novaventaLogo, alt: 'Novaventa' },
  { src: noelLogo, alt: 'Noel' },
  { src: jetLogo, alt: 'Jet' },
  { src: doriaLogo, alt: 'Doria' },
  { src: coronaLogo, alt: 'Corona' },
]

const navItems = [
  { label: 'Mi Perfil', path: '/perfil', private: true, Icon: IconoUsuario },
  { label: 'Catálogo Nutresa', path: '/catalogo', private: false, Icon: IconoBolsa },
  { label: 'Recetario y Contenido', path: '/recetario', private: false, Icon: IconoLibro },
  { label: 'Despensa Virtual', path: '/despensa', private: true, Icon: IconoCanasta },
  { label: 'Nutrición y Perfiles', path: '/nutricion', private: true, Icon: IconoHoja },
  { label: 'Planificador y Lista', path: '/planificacion', private: true, Icon: IconoCalendario },
  { label: 'Comunidad y Reseñas', path: '/comunidad', private: true, Icon: IconoChat },
  { label: 'Campañas y Puntos', path: '/mercadeo', private: true, Icon: IconoRegalo },
]

const footerColumns = [
  {
    titulo: 'Planea y cocina',
    rutas: ['/catalogo', '/recetario', '/despensa', '/planificacion'],
  },
  {
    titulo: 'Tu cuenta',
    rutas: ['/perfil', '/nutricion', '/comunidad', '/mercadeo'],
  },
].map((columna) => ({
  ...columna,
  enlaces: columna.rutas.map((ruta) => navItems.find((item) => item.path === ruta)),
}))

const breadcrumbMap = {
  perfil: { label: 'Mi Perfil', Icon: IconoUsuario },
  catalogo: { label: 'Catálogo Nutresa', Icon: IconoBolsa },
  recetario: { label: 'Recetario y Contenido', Icon: IconoLibro },
  recetas: { label: 'Recetario y Contenido', Icon: IconoLibro },
  despensa: { label: 'Despensa Virtual', Icon: IconoCanasta },
  nutricion: { label: 'Nutrición y Perfiles', Icon: IconoHoja },
  planificacion: { label: 'Planificador y Lista', Icon: IconoCalendario },
  comunidad: { label: 'Comunidad y Reseñas', Icon: IconoChat },
  mercadeo: { label: 'Campañas y Puntos', Icon: IconoRegalo },
}

function AuthLayout() {
  const { terminoBusqueda, setTerminoBusqueda } = useSearch()
  const { isAuthenticated, user, theme, toggleTheme } = useAuth()
  const { profile } = useProfile()
  const location = useLocation()
  const navigate = useNavigate()
  const [openSidebarPath, setOpenSidebarPath] = useState(null)
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 1024px)').matches)
  const [isPinned, setIsPinned] = useState(() => localStorage.getItem(SIDEBAR_PIN_KEY) === 'true')

  useEffect(() => {
    localStorage.setItem(SIDEBAR_PIN_KEY, String(isPinned))
  }, [isPinned])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const syncDesktop = (event) => {
      setIsDesktop(event.matches)
      if (!event.matches) {
        setIsPinned(false)
        setOpenSidebarPath(null)
      }
    }

    media.addEventListener('change', syncDesktop)
    return () => media.removeEventListener('change', syncDesktop)
  }, [])

  useEffect(() => {
    const handlePopState = () => setOpenSidebarPath(null)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const activeModule = useMemo(() => {
    const segments = location.pathname.split('/').filter(Boolean)
    const first = segments[0]
    return breadcrumbMap[first] || breadcrumbMap.catalogo
  }, [location.pathname])
  const ActiveIcon = activeModule.Icon
  const userName = (user?.name || user?.nombre || '').trim()

  const isSidebarOpen = openSidebarPath === location.pathname
  const isSidebarVisible = isSidebarOpen || (isDesktop && isPinned)
  const showOverlay = isSidebarVisible && !(isDesktop && isPinned)

  const toggleSidebar = () =>
    setOpenSidebarPath((current) => (current === location.pathname ? null : location.pathname))
  const closeSidebar = () => setOpenSidebarPath(null)
  const togglePin = () => {
    const nextPinned = !isPinned
    setIsPinned(nextPinned)
    setOpenSidebarPath(isDesktop && nextPinned ? location.pathname : null)
  }

  return (
    <div className={`${styles.shell} ${isDesktop && isPinned ? styles.shellPinned : ''}`}>
      <header className={styles.topBar}>
        <div className={styles.topLeft}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={toggleSidebar}
            aria-label="Abrir menú de módulos"
            aria-expanded={isSidebarVisible}
          >
            <IconoMenu tamano={18} />
            <span className={styles.menuText}>Menú</span>
          </button>

          <Link to="/catalogo" className={styles.topBrand}>
            <span className={styles.topBadge} aria-hidden>
              <img src={tazaIcon} alt="" className={styles.topBadgeImage} />
            </span>
            <strong className={styles.logo}>Sa·zón</strong>
          </Link>
        </div>

        <label className={styles.searchWrap} htmlFor="buscador-global-sazon">
          <span className={styles.searchIcon} aria-hidden>
            <IconoLupa tamano={16} />
          </span>
          <input
            id="buscador-global-sazon"
            type="search"
            placeholder="Buscar recetas, productos Nutresa, módulos..."
            aria-label="Buscar en Sa·zón"
            className={styles.searchInput}
            value={terminoBusqueda}
            onChange={(e) => setTerminoBusqueda(e.target.value)}
          />
        </label>

        <div className={styles.topRight}>
          <CampanaAvisos autenticado={isAuthenticated} />
          {isAuthenticated ? (
            <MenuPerfil />
          ) : (
            <button type="button" className={styles.loginButton} onClick={() => navigate('/login')}>
              <IconoUsuario tamano={16} />
              <span className={styles.loginMobile}>Entrar</span>
              <span className={styles.loginDesktop}>Iniciar sesión</span>
            </button>
          )}
        </div>
      </header>

      <nav className={styles.breadcrumbBar} aria-label="Ruta de navegación">
        <Link to="/catalogo" className={styles.breadcrumbHome}>
          <IconoCasa tamano={15} />
          <span>Inicio</span>
        </Link>
        <span className={styles.breadcrumbSeparator} aria-hidden>
          /
        </span>
        <span className={styles.breadcrumbCurrent} aria-current="page">
          <ActiveIcon tamano={15} />
          <strong>{activeModule.label}</strong>
        </span>
      </nav>

      <aside
        className={`${styles.sidebar} ${isSidebarVisible ? styles.sidebarOpen : ''}`}
        aria-hidden={!isSidebarVisible}
        inert={!isSidebarVisible}
      >
        <span className={styles.sidebarGlow} aria-hidden />
        <div className={styles.sidebarHeader}>
          <Link to="/catalogo" className={styles.sidebarBrand} onClick={() => !isPinned && closeSidebar()}>
            <span className={styles.brandBadge} aria-hidden>
              <img src={tazaIcon} alt="" />
            </span>
            <strong className={styles.brandText}>Sa·zón</strong>
          </Link>

          <div className={styles.sidebarActions}>
            <button
              type="button"
              className={`${styles.sidebarIconButton} ${isPinned ? styles.sidebarIconButtonActive : ''}`}
              title={isPinned ? 'Soltar barra lateral' : 'Fijar barra lateral'}
              aria-label={isPinned ? 'Soltar barra lateral' : 'Fijar barra lateral'}
              aria-pressed={isPinned}
              onClick={togglePin}
            >
              <IconoChincheta tamano={16} />
            </button>
            <button
              type="button"
              onClick={closeSidebar}
              className={styles.sidebarIconButton}
              aria-label="Cerrar menú"
            >
              <IconoCerrar tamano={16} />
            </button>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Módulos de Sa·zón">
          {navItems.map(({ Icon, ...item }) => {
            const bloqueado = item.private && !isAuthenticated
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''} ${bloqueado ? styles.navLinkLocked : ''}`
                }
                onClick={(event) => {
                  if (bloqueado) {
                    event.preventDefault()
                    navigate('/login', { state: { from: item.path } })
                  }
                  if (!isPinned) closeSidebar()
                }}
              >
                <span aria-hidden className={styles.navIcon}>
                  <Icon tamano={18} />
                </span>
                <span className={styles.navLabel}>{item.label}</span>
                {bloqueado && (
                  <span className={styles.navLock} title="Requiere iniciar sesión">
                    <IconoCandado tamano={14} titulo="Requiere iniciar sesión" />
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          {isAuthenticated ? (
            <Link to="/perfil" className={styles.userCard} onClick={() => !isPinned && closeSidebar()}>
              <span className={`${styles.userAvatar} ${styles.userAvatarChef}`} aria-hidden>
                <AvatarChef genero={profile?.genero} />
              </span>
              <span className={styles.userText}>
                <strong>{userName || 'Mi perfil'}</strong>
                <small>Ver mi perfil</small>
              </span>
            </Link>
          ) : (
            <Link to="/login" className={styles.userCard} onClick={() => !isPinned && closeSidebar()}>
              <span className={styles.userAvatar} aria-hidden>
                <IconoUsuario tamano={18} />
              </span>
              <span className={styles.userText}>
                <strong>Invitado</strong>
                <small>Inicia sesión para ver todo</small>
              </span>
            </Link>
          )}

          <div className={styles.themePill} role="group" aria-label="Selector de tema">
            <button
              type="button"
              className={`${styles.themeOption} ${theme === 'light' ? styles.themeOptionActive : ''}`}
              onClick={() => {
                if (theme !== 'light') toggleTheme()
              }}
              aria-pressed={theme === 'light'}
            >
              <IconoSol tamano={15} /> Día
            </button>
            <button
              type="button"
              className={`${styles.themeOption} ${theme === 'dark' ? styles.themeOptionActive : ''}`}
              onClick={() => {
                if (theme !== 'dark') toggleTheme()
              }}
              aria-pressed={theme === 'dark'}
            >
              <IconoLuna tamano={15} /> Noche
            </button>
          </div>
        </div>
      </aside>

      {showOverlay ? (
        <button className={styles.overlay} onClick={closeSidebar} aria-label="Cerrar menú" />
      ) : null}

      <main className={styles.mainContent}>
        <Outlet />
      </main>

      <AvisoGlobal />

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <span className={styles.footerLogo}>
              <img src={tazaIcon} alt="" />
              <strong>Sa·zón</strong>
            </span>
            <p>Recetas, despensa, planificador y comunidad para cocinar en casa con las marcas de Grupo Nutresa.</p>
          </div>

          {footerColumns.map((columna) => (
            <nav key={columna.titulo} className={styles.footerColumn} aria-label={columna.titulo}>
              <h2 className={styles.footerTitle}>{columna.titulo}</h2>
              <ul>
                {columna.enlaces.map(({ label, path, Icon }) => (
                  <li key={path}>
                    <Link to={path} className={styles.footerLink}>
                      <Icon tamano={14} />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={styles.footerColumn}>
            <h2 className={styles.footerTitle}>Marcas Nutresa</h2>
            <div className={styles.logoRow} aria-label="Marcas Nutresa">
              {brandLogos.map((logo) => (
                <div key={logo.alt} className={styles.logoChip}>
                  <img src={logo.src} alt={logo.alt} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>Equipo de Desarrollo Sa·zón</span>
          <span>Copyright © 2026 Grupo Nutresa · Todos los derechos reservados</span>
        </div>
      </footer>
    </div>
  )
}

export default AuthLayout