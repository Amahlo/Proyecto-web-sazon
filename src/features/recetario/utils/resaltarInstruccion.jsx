const REGEX_DESTACADOS =
  /(\b\d+(?:[.,/]\d+)?(?:\s*(?:a|o|-)\s*\d+(?:[.,/]\d+)?)?\s*(?:minutos?|min\.?|segundos?|seg\.?|horas?|hrs?)\b|\b\d+(?:\s+\d+\/\d+|\/\d+|[.,]\d+)?(?:\s*(?:o|a|-)\s*\d+(?:\/\d+|[.,]\d+)?)?\s*(?:litros?|ml|kg|g\b|gr\.?|tazas?|cucharadas?|cdas?\.?|cucharaditas?|cdtas?\.?|cm|mm|unidades?|pizcas?|manojos?|tallos?|dientes?|pechugas?|mazorcas?|plátanos?|tomates?)\b|\bmedio\s+centímetro\b)/gi

const REGEX_TIEMPO =
  /\b(?:minutos?|min\.?|segundos?|seg\.?|horas?|hrs?)\b/i

/**
 * Resalta automáticamente tiempos (ámbar) y cantidades/medidas (verde) dentro de un texto
 * culinario sin usar HTML sin sanitizar.
 *
 * @param {string} texto
 * @param {{ claseTiempo?: string, claseCantidad?: string }} clases
 */
export function resaltarTextoCocina(
  texto,
  { claseTiempo = '', claseCantidad = '' } = {},
) {
  if (typeof texto !== 'string' || !texto) return texto

  const partes = texto.split(REGEX_DESTACADOS)
  if (partes.length === 1) return texto

  return partes.map((fragmento, indice) => {
    if (!fragmento) return null
    if (indice % 2 === 1) {
      const esTiempo = REGEX_TIEMPO.test(fragmento)
      return (
        <strong
          key={`destacado-${indice}-${fragmento}`}
          className={esTiempo ? claseTiempo : claseCantidad}
        >
          {fragmento}
        </strong>
      )
    }
    return fragmento
  })
}
