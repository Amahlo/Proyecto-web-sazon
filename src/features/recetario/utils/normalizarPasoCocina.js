import { recetas as recetasBase } from '@/features/recetario/services/recetas'

function limpiarTexto(valor) {
  return typeof valor === 'string' ? valor.trim() : ''
}

function detectarSegundosDesdeTexto(texto) {
  const textoLimpio = limpiarTexto(texto).toLowerCase()
  if (!textoLimpio) return 0

  const matchMinutos = textoLimpio.match(/(\d+)\s*(?:minuto|minutos|min)\b/)
  if (matchMinutos) {
    const minutos = Number(matchMinutos[1])
    if (Number.isFinite(minutos) && minutos > 0 && minutos <= 180) {
      return minutos * 60
    }
  }

  const matchSegundos = textoLimpio.match(/(\d+)\s*(?:segundo|segundos|seg)\b/)
  if (matchSegundos) {
    const segundos = Number(matchSegundos[1])
    if (Number.isFinite(segundos) && segundos > 0 && segundos <= 3600) {
      return segundos
    }
  }

  return 0
}

function generarSubpasosDesdeDescripcion(descripcion) {
  const texto = limpiarTexto(descripcion)
  if (!texto) return []

  const oraciones = texto
    .split(/(?:\.\s+|;\s+)/)
    .map((parte) => parte.replace(/\.$/, '').trim())
    .filter((parte) => parte.length >= 8)

  if (oraciones.length >= 2) {
    return oraciones.slice(0, 4)
  }

  return [
    'Reúne los utensilios e ingredientes necesarios para este paso.',
    texto.replace(/\.$/, ''),
    'Verifica el resultado antes de pasar al siguiente paso.',
  ]
}

function buscarPasoBase(recetaId, numeroPaso) {
  const recetaBase = recetasBase.find(
    (item) => String(item.id) === String(recetaId),
  )
  if (!recetaBase || !Array.isArray(recetaBase.pasos)) return null

  return (
    recetaBase.pasos.find(
      (paso) => Number(paso.numeroPaso) === Number(numeroPaso),
    ) ??
    recetaBase.pasos[numeroPaso - 1] ??
    null
  )
}

function formatearIngrediente(ingrediente) {
  if (typeof ingrediente === 'string') return ingrediente.trim()
  if (!ingrediente || typeof ingrediente !== 'object') return ''

  const nombre =
    ingrediente.nombreIngrediente ??
    ingrediente.nombre ??
    ingrediente.ingrediente ??
    ''
  const cantidad = ingrediente.cantidad ?? ingrediente.quantity ?? ''
  const unidad = ingrediente.unidad ?? ingrediente.unidadMedida ?? ingrediente.unit ?? ''

  const cantidadTexto = [cantidad, unidad]
    .filter((v) => v !== '' && v != null)
    .join(' ')
    .trim()

  if (cantidadTexto && nombre) return `${cantidadTexto} de ${nombre}`
  return String(nombre || cantidadTexto).trim()
}

function normalizarListaTexto(lista) {
  if (!Array.isArray(lista)) return []
  return lista
    .map((item) => {
      if (typeof item === 'string') return item.trim()
      if (item && typeof item === 'object') {
        return limpiarTexto(
          item.texto ?? item.descripcion ?? item.titulo ?? item.nombre,
        )
      }
      return ''
    })
    .filter(Boolean)
}

/**
 * Normaliza los pasos de una receta para el Modo Cocina guiado.
 * Enriquecerá pasos simples o cacheados en localStorage sin sobrescribir
 * pasos personalizados del usuario o del backend.
 *
 * @param {Record<string, unknown> | null | undefined} receta
 * @returns {Array<{
 *   numeroPaso: number,
 *   titulo: string,
 *   descripcion: string,
 *   subpasos: string[],
 *   tipChef: string,
 *   ingredientesPaso: string[],
 *   temporizadorSegundos: number
 * }>}
 */
export function normalizarPasosCocina(receta) {
  const pasosCrudos =
    receta?.pasos ?? receta?.pasosPreparacion ?? receta?.instrucciones

  if (!Array.isArray(pasosCrudos)) return []

  const ingredientesGenerales = Array.isArray(receta?.ingredientes)
    ? receta.ingredientes.map(formatearIngrediente).filter(Boolean)
    : []

  return pasosCrudos
    .map((paso, indice) => {
      const esObjeto = paso !== null && typeof paso === 'object'
      const numeroPaso =
        Number(
          esObjeto
            ? (paso.numeroPaso ?? paso.orden ?? paso.numero ?? indice + 1)
            : indice + 1,
        ) || indice + 1

      const descripcionOriginal = limpiarTexto(
        typeof paso === 'string'
          ? paso
          : (paso?.descripcion ?? paso?.instruccion ?? paso?.texto ?? ''),
      )

      if (!descripcionOriginal) return null

      const tieneEstructuraRica =
        esObjeto &&
        (Boolean(paso.titulo) ||
          Array.isArray(paso.subpasos) ||
          Boolean(paso.tipChef))

      const pasoBase = !tieneEstructuraRica
        ? buscarPasoBase(receta?.id, numeroPaso)
        : null

      const titulo =
        limpiarTexto(esObjeto ? paso.titulo : '') ||
        limpiarTexto(pasoBase?.titulo) ||
        `Paso ${numeroPaso}`

      const descripcion =
        tieneEstructuraRica
          ? descripcionOriginal
          : limpiarTexto(pasoBase?.descripcion) || descripcionOriginal

      const subpasosPropios = esObjeto ? normalizarListaTexto(paso.subpasos) : []
      const subpasosBase = normalizarListaTexto(pasoBase?.subpasos)
      const subpasos =
        subpasosPropios.length > 0
          ? subpasosPropios
          : subpasosBase.length > 0
            ? subpasosBase
            : generarSubpasosDesdeDescripcion(descripcion)

      const tipChef =
        limpiarTexto(esObjeto ? (paso.tipChef ?? paso.consejo) : '') ||
        limpiarTexto(pasoBase?.tipChef) ||
        'Mantén tu espacio limpio y revisa la temperatura antes de continuar para lograr un resultado parejo y delicioso.'

      const ingredientesPropios = esObjeto
        ? (Array.isArray(paso.ingredientesPaso)
            ? paso.ingredientesPaso
            : Array.isArray(paso.ingredientes)
              ? paso.ingredientes
              : []
          )
            .map(formatearIngrediente)
            .filter(Boolean)
        : []
      const ingredientesBase = normalizarListaTexto(pasoBase?.ingredientesPaso)
      const ingredientesPaso =
        ingredientesPropios.length > 0
          ? ingredientesPropios
          : ingredientesBase.length > 0
            ? ingredientesBase
            : indice === 0
              ? ingredientesGenerales
              : []

      const segundosPropios = esObjeto
        ? Number(paso.temporizadorSegundos ?? paso.tiempoSegundos ?? 0)
        : 0
      const segundosBase = Number(pasoBase?.temporizadorSegundos ?? 0)
      const temporizadorSegundos =
        segundosPropios > 0
          ? segundosPropios
          : segundosBase > 0
            ? segundosBase
            : detectarSegundosDesdeTexto(descripcion)

      return {
        numeroPaso,
        titulo,
        descripcion,
        subpasos,
        tipChef,
        ingredientesPaso,
        temporizadorSegundos,
      }
    })
    .filter(Boolean)
    .sort((a, b) => a.numeroPaso - b.numeroPaso)
}
