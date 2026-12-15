
function Icono({ children, tamano = 18, relleno = 'none', titulo }) {
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill={relleno}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={titulo ? undefined : true}
      role={titulo ? 'img' : undefined}
      aria-label={titulo}
      focusable="false"
    >
      {children}
    </svg>
  )
}

export function IconoCorazon({ lleno = false, ...props }) {
  return (
    <Icono relleno={lleno ? 'currentColor' : 'none'} {...props}>
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
    </Icono>
  )
}

export function IconoEstrella({ lleno = false, ...props }) {
  return (
    <Icono relleno={lleno ? 'currentColor' : 'none'} {...props}>
      <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2 2 9.3l6.9-1z" />
    </Icono>
  )
}

export function IconoBandera(props) {
  return (
    <Icono {...props}>
      <path d="M4 22V4a1 1 0 0 1 1-1h11l-2 4 2 4H5" />
    </Icono>
  )
}

export function IconoCarpeta(props) {
  return (
    <Icono {...props}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M12 11v4M10 13h4" />
    </Icono>
  )
}

export function IconoChat(props) {
  return (
    <Icono {...props}>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    </Icono>
  )
}

export function IconoReloj(props) {
  return (
    <Icono {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Icono>
  )
}

export function IconoPersonas(props) {
  return (
    <Icono {...props}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5" />
    </Icono>
  )
}

export function IconoEscudo(props) {
  return (
    <Icono {...props}>
      <path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </Icono>
  )
}

export function IconoCamara(props) {
  return (
    <Icono {...props}>
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </Icono>
  )
}

export function IconoFlecha(props) {
  return (
    <Icono {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Icono>
  )
}

export function IconoCampana(props) {
  return (
    <Icono {...props}>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </Icono>
  )
}

export function IconoCerrar(props) {
  return (
    <Icono {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icono>
  )
}

export function IconoVerificado(props) {
  return (
    <Icono {...props}>
      <path d="m12 2 2.4 1.8 3-.2.9 2.9 2.4 1.8-1 2.8 1 2.8-2.4 1.8-.9 2.9-3-.2L12 22l-2.4-1.8-3 .2-.9-2.9-2.4-1.8 1-2.8-1-2.8 2.4-1.8.9-2.9 3 .2z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </Icono>
  )
}

export function IconoPapelera(props) {
  return (
    <Icono {...props}>
      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />
    </Icono>
  )
}

export function IconoMenu(props) {
  return (
    <Icono {...props}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </Icono>
  )
}

export function IconoLupa(props) {
  return (
    <Icono {...props}>
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </Icono>
  )
}

export function IconoCasa(props) {
  return (
    <Icono {...props}>
      <path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10" /><path d="M10 20v-6h4v6" />
    </Icono>
  )
}

export function IconoUsuario(props) {
  return (
    <Icono {...props}>
      <circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </Icono>
  )
}

export function IconoBolsa(props) {
  return (
    <Icono {...props}>
      <path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </Icono>
  )
}

export function IconoLibro(props) {
  return (
    <Icono {...props}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /><path d="M8 7h8M8 11h6" />
    </Icono>
  )
}

export function IconoCanasta(props) {
  return (
    <Icono {...props}>
      <path d="M3 10h18l-2 10H5z" /><path d="m8 10 3-6M16 10l-3-6M9 14v3M15 14v3" />
    </Icono>
  )
}

export function IconoHoja(props) {
  return (
    <Icono {...props}>
      <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" /><path d="M5 19c3-4 6-6 10-8" />
    </Icono>
  )
}

export function IconoCalendario(props) {
  return (
    <Icono {...props}>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="m9 15 2 2 4-4" />
    </Icono>
  )
}

export function IconoRegalo(props) {
  return (
    <Icono {...props}>
      <rect x="3.5" y="8" width="17" height="4" rx="1" /><path d="M5 12v8h14v-8M12 8v12" /><path d="M12 8c-2-4-6-4-6-1.5S10 8 12 8c2 0 6-1 6-1.5S14 4 12 8z" />
    </Icono>
  )
}

export function IconoChincheta(props) {
  return (
    <Icono {...props}>
      <path d="M9 3h6l-1 6 4 4H6l4-4z" /><path d="M12 13v8" />
    </Icono>
  )
}

export function IconoSol(props) {
  return (
    <Icono {...props}>
      <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Icono>
  )
}

export function IconoLuna(props) {
  return (
    <Icono {...props}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
    </Icono>
  )
}

export function IconoSalir(props) {
  return (
    <Icono {...props}>
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" /><path d="M10 17l-5-5 5-5M5 12h11" />
    </Icono>
  )
}

export function IconoCandado(props) {
  return (
    <Icono {...props}>
      <rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </Icono>
  )
}

export function IconoChevron(props) {
  return (
    <Icono {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icono>
  )
}

export function IconoPlato(props) {
  return (
    <Icono {...props}>
      <circle cx="13" cy="12" r="8" /><circle cx="13" cy="12" r="4" /><path d="M3 4v6M3 14v6M1.5 4v3.5a1.5 1.5 0 0 0 3 0V4" />
    </Icono>
  )
}

export function IconoTaza(props) {
  return (
    <Icono {...props}>
      <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z" /><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" /><path d="M8 3v3M12 3v3" />
    </Icono>
  )
}
