const PIEL = '#f3c7a2'
const PIEL_SOMBRA = '#e0a983'
const CABELLO = { femenino: '#4a2c1d', masculino: '#3b2a20' }

function Gorro() {
  return (
    <g>
      <circle cx="44" cy="27" r="12" fill="#ffffff" />
      <circle cx="60" cy="20" r="14" fill="#ffffff" />
      <circle cx="76" cy="27" r="12" fill="#ffffff" />
      <rect x="40" y="24" width="40" height="16" fill="#ffffff" />
      <rect x="38" y="35" width="44" height="12" rx="3" fill="#ffffff" stroke="#dfe6dc" strokeWidth="1.2" />
      <path d="M50 37v8M60 37v8M70 37v8" stroke="#dfe6dc" strokeWidth="1.2" />
    </g>
  )
}

function Uniforme() {
  return (
    <g>
      <rect x="52" y="76" width="16" height="14" rx="4" fill={PIEL_SOMBRA} />
      <path d="M16 122c2-22 20-34 44-34s42 12 44 34z" fill="#ffffff" />
      <path d="M60 88v34" stroke="#e3e9e1" strokeWidth="1.5" />
      <path d="M45 87l15 11 15-11-4-5-11 7-11-7z" fill="var(--color-accent, #9bd33a)" />
      <circle cx="51" cy="106" r="2.2" fill="#c9d3c6" />
      <circle cx="51" cy="115" r="2.2" fill="#c9d3c6" />
      <circle cx="69" cy="106" r="2.2" fill="#c9d3c6" />
      <circle cx="69" cy="115" r="2.2" fill="#c9d3c6" />
    </g>
  )
}

function Rostro({ femenino }) {
  const cabello = femenino ? CABELLO.femenino : CABELLO.masculino

  return (
    <g>
      <circle cx="40" cy="62" r="5" fill={PIEL_SOMBRA} />
      <circle cx="80" cy="62" r="5" fill={PIEL_SOMBRA} />
      <ellipse cx="60" cy="61" rx="20" ry="23" fill={PIEL} />

      {femenino ? (
        <path d="M40 54c4-12 36-12 40 0-8-5-22-4-31 4-3-2-6-3-9-4z" fill={cabello} />
      ) : (
        <path d="M40 56c1-11 39-11 40 0v4c-5-6-12-8-20-8s-15 2-20 8z" fill={cabello} />
      )}

      <path
        d={femenino ? 'M48 54q4-2 8 0M64 54q4-2 8 0' : 'M47 54q5-3 10 0M63 54q5-3 10 0'}
        stroke={cabello}
        strokeWidth={femenino ? 1.6 : 2.4}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="52" cy="61" r="2.7" fill="#2b1d14" />
      <circle cx="68" cy="61" r="2.7" fill="#2b1d14" />
      <circle cx="53" cy="60" r="0.8" fill="#ffffff" />
      <circle cx="69" cy="60" r="0.8" fill="#ffffff" />

      {femenino && (
        <path d="M48 59l-2-2M72 59l2-2" stroke="#2b1d14" strokeWidth="1.3" strokeLinecap="round" />
      )}

      <circle cx="46.5" cy="69" r="4" fill="#f29a8e" opacity="0.45" />
      <circle cx="73.5" cy="69" r="4" fill="#f29a8e" opacity="0.45" />
      <path d="M58 63q2 4 4 0" stroke={PIEL_SOMBRA} strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {femenino ? (
        <path d="M53 72q7 7 14 0" stroke="#c2566a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      ) : (
        <>
          <path d="M52 74q8 6 16 0" stroke="#8a4632" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M50 70c4-4 8-2 10-1 2-1 6-3 10 1-4 2-7 2-10 1-3 1-6 1-10-1z" fill={cabello} />
        </>
      )}

      {femenino && (
        <>
          <circle cx="40" cy="70" r="2" fill="var(--color-accent, #9bd33a)" />
          <circle cx="80" cy="70" r="2" fill="var(--color-accent, #9bd33a)" />
        </>
      )}
    </g>
  )
}

export default function AvatarChef({ genero = 'femenino', titulo }) {
  const femenino = genero !== 'masculino'
  const etiqueta = titulo ?? (femenino ? 'Ilustración de una chef' : 'Ilustración de un chef')

  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" role="img" aria-label={etiqueta}>
      {femenino && (
        <path d="M33 60c-3-22 57-22 54 0l4 34c-12 8-50 8-62 0z" fill={CABELLO.femenino} />
      )}
      <Uniforme />
      <Rostro femenino={femenino} />
      <Gorro />
    </svg>
  )
}
