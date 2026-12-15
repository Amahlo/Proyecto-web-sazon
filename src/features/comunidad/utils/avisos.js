export const EVENTO_AVISO = 'sazon:aviso'

export function mostrarAviso(texto) {
  if (typeof window === 'undefined' || !texto) return
  window.dispatchEvent(new CustomEvent(EVENTO_AVISO, { detail: { texto } }))
}
